// Per-genus data enrichment helpers used by `intake-bootstrap.ts`.
// Encapsulates all PBDB, Wikipedia, and Wikidata fetching plus the
// schema-shape conversion to `GenusData`.
//
// The functions in this module share the registries in an enrichment
// context (schema.yml, institutions.yaml, regions.yaml, tree.yml),
// loaded on first use rather than at import, and a parent-chain cache.
//
// To produce a stub YAML for a single genus from external sources:
//
//   1. const taxon = await fetchPbdbTaxon(name);
//   2. const chain = taxon?.parent_no ? await walkParentChain(taxon.parent_no) : [];
//   3. const enriched = await enrichGenus(name, chain, taxon);
//   4. const yaml = convertToGenusYaml(enriched, enriched.reference ?? null, describingKey);

import * as path from "node:path";
import * as url from "node:url";

import type { GenusData, Reference, Schema, StageInfo, TreeNode } from "./types.ts";
import {
    collectAllKeys,
    escapeRegExp,
    foldLetters,
    httpUserAgent,
    listInstitutionLabels,
    loadInstitutionRegistry,
    loadRegionRegistry,
    loadSchema,
    parseYaml,
    sleep,
} from "./utilities.ts";

const scriptPath = url.fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const root = path.join(scriptDir, "..");

const pbdbApiBase = "https://paleobiodb.org/data1.2";
const wikidataApiBase = "https://www.wikidata.org";
const wikipediaApiBase = "https://en.wikipedia.org/w/api.php";

/**
 * Folds a registry label for lookup: diacritics stripped, lower-cased, and
 * everything but letters and digits removed. Lets "Aragón" match the registry's
 * "Aragon" and "C.M.N." match "CMN" without curating spelling variants.
 *
 * @param label - The raw label from an external source or a registry.
 * @returns The folded comparison key.
 */
function foldLabel(label: string): string
{
    return foldLetters(label).replace(/[^a-z0-9]/g, "");
}

/**
 * The registries the enrichment resolves external values against. Built on
 * first use by `loadEnrichmentContext`, so importing this module reads no files.
 */
type EnrichmentContext = {
    /** schema.yml: the diet, period, stage and country vocabularies. */
    schema: Schema;

    /**
     * Folded institution label (code, registry name, or alias) to the canonical
     * registry code. `location.institution` holds the CODE, so an external
     * source that hands us a spelled-out name has to be resolved back to it
     * (#2070 §1.5).
     */
    institutionCodes: Map<string, string>;

    /**
     * Folded subdivision name to the ISO 3166-2 codes carrying it.
     * `location.region` holds the CODE, but PBDB and Wikipedia both report a
     * plain name, and a bare name is ambiguous across countries ("Georgia"), so
     * the resolver takes the country as a discriminator (#2070 §1.5).
     */
    regionCodesByName: Map<string, Array<string>>;

    /**
     * Every clade name that exists as a node in `tree.yml`. A genus `parent`
     * must name one of these, and PBDB's classification chain routinely passes
     * through ranks the tree does not carry (#2070 §1.5).
     */
    treeCladeNames: Set<string>;
};

/**
 * Loads the registries the enrichment needs from a data root.
 *
 * @param dataRoot - Repository root holding schema.yml, institutions.yaml,
 *     regions.yaml and tree.yml.
 * @returns The loaded context.
 */
export function createEnrichmentContext(dataRoot: string): EnrichmentContext
{
    const institutionCodes = new Map<string, string>();

    for (const { label, code, kind } of listInstitutionLabels(loadInstitutionRegistry(path.join(dataRoot, "institutions.yaml"))))
    {
        if (kind === "code" || kind === "name" || kind === "alias")
        {
            institutionCodes.set(foldLabel(label), code);
        }
    }

    const regionCodesByName = new Map<string, Array<string>>();

    for (const [code, name] of Object.entries(loadRegionRegistry(path.join(dataRoot, "regions.yaml"))))
    {
        const folded = foldLabel(name);
        regionCodesByName.set(folded, [...regionCodesByName.get(folded) ?? [], code]);
    }

    return {
        schema: loadSchema(dataRoot),
        institutionCodes,
        regionCodesByName,
        treeCladeNames: new Set(collectAllKeys(parseYaml<TreeNode>(path.join(dataRoot, "tree.yml")))),
    };
}

let loadedContext: EnrichmentContext | null = null;

/**
 * Returns this repository's enrichment context, loading it on the first call.
 *
 * @returns The context for the repository this script belongs to.
 */
function loadEnrichmentContext(): EnrichmentContext
{
    loadedContext ??= createEnrichmentContext(root);

    return loadedContext;
}

/**
 * Resolves a subdivision name to its ISO 3166-2 code.
 *
 * @param name - The subdivision name as an external source reported it.
 * @param countryCode - The ISO 3166-1 alpha-2 country code, when known.
 * @returns The region code, or null when it is unknown or ambiguous.
 */
export function resolveRegionCode(
    name: string,
    countryCode: string | undefined,
): string | null
{
    const candidates = loadEnrichmentContext().regionCodesByName.get(foldLabel(name)) ?? [];

    if (countryCode)
    {
        const scoped = candidates.filter((code) => code.startsWith(`${countryCode}-`));

        return scoped.length === 1 ? scoped[0] : null;
    }

    return candidates.length === 1 ? candidates[0] : null;
}

/**
 * Resolves an institution code, name, or alias to its canonical registry code.
 *
 * @param label - The institution label as an external source reported it.
 * @returns The registry code, or null when the registry does not carry it.
 */
export function resolveInstitutionCode(label: string): string | null
{
    return loadEnrichmentContext().institutionCodes.get(foldLabel(label)) ?? null;
}

/**
 * Cache of taxon_no → ancestor chain (leaf-first), populated as
 * `walkParentChain` traverses the PBDB classification tree. Avoids
 * redundant fetches when the same intermediate ancestor is reached
 * from multiple starting taxa within one process lifetime.
 */
const parentChainCache = new Map<number, Array<string>>();

/**
 * Subset of a PBDB taxa/single record relevant to genus enrichment.
 */
export type PbdbTaxon = {
    /**
     * PBDB taxon number.
     */
    taxon_no?: number;

    /**
     * Name as PBDB records it.
     */
    taxon_name?: string;

    /**
     * Authority string, e.g. "Osborn 1905" or "(Haughton 1928)".
     */
    taxon_attr?: string;

    /**
     * Taxon number of the PBDB parent.
     */
    parent_no?: number;

    /**
     * PBDB diet label.
     */
    diet?: string;

    /**
     * Oldest interval PBDB gives for the taxon.
     */
    early_interval?: string;

    /**
     * Youngest interval PBDB gives for the taxon.
     */
    late_interval?: string;

    /**
     * Maximum age of the first appearance, in Ma.
     */
    firstapp_max_ma?: number;

    /**
     * Minimum age of the first appearance, in Ma.
     */
    firstapp_min_ma?: number;

    /**
     * Maximum age of the last appearance, in Ma.
     */
    lastapp_max_ma?: number;

    /**
     * Minimum age of the last appearance, in Ma.
     */
    lastapp_min_ma?: number;

    /**
     * PBDB reference number of the taxon's authority.
     */
    reference_no?: number;

    /**
     * Name of the taxon's type taxon: for a genus, its type species. PBDB
     * leaves it empty for many genera.
     */
    type_taxon?: string;

    /**
     * Museum and catalog number of a species' type specimen, as free text:
     * "AMNH 6515", "NMC 9380 =AMNH 973", "USNM 4834 (formerly YPM 1930)".
     */
    type_specimen?: string;

    /**
     * Number of the PBDB collection that is a species' type locality.
     */
    type_locality?: string;
};

/**
 * Subset of a PBDB colls/single record relevant to a species' type locality.
 */
export type PbdbCollection = {
    /**
     * PBDB collection number.
     */
    collection_no?: string;

    /**
     * Formation the collection is from.
     */
    formation?: string;

    /**
     * ISO 3166-1 alpha-2 country code.
     */
    cc?: string;

    /**
     * State or province, as a plain name.
     */
    state?: string;

    /**
     * Latitude in decimal degrees.
     */
    lat?: number;

    /**
     * Longitude in decimal degrees.
     */
    lng?: number;

    /**
     * Oldest interval the collection is dated to.
     */
    early_interval?: string;

    /**
     * Youngest interval the collection is dated to, when it differs from the
     * oldest.
     */
    late_interval?: string;
};

/**
 * Type specimen data extracted from PBDB or wikitext.
 */
export type PbdbHolotype = {
    /**
     * Type specimen catalog number.
     */
    specimenId?: string;

    /**
     * Holding institution, as a registry code.
     */
    institution?: string;

    /**
     * Kind of type, from the schema's `specimen_types`. Holotype when unset.
     */
    specimenType?: string;
};

/**
 * What PBDB records about a species' type: its type specimen, the collection
 * that is its type locality, and the stages that collection is dated to.
 */
export type PbdbTypeSeed = {
    /**
     * The type specimen, when PBDB records one.
     */
    holotype?: PbdbHolotype;

    /**
     * The type-locality collection, when PBDB records one.
     */
    collection?: PbdbCollection;

    /**
     * Stages the type collection is dated to, oldest first. Empty when there
     * is no type collection or its interval is not a stage.
     */
    stages: Array<string>;

    /**
     * Fields left unseeded and values that need checking, with why.
     */
    warnings: Array<string>;
};

/**
 * Subset of a parsed Wikipedia article relevant to genus enrichment.
 */
export type WikitextData = {
    /**
     * Type species binomial from the taxobox.
     */
    typeSpecies?: string;

    /**
     * The taxobox's fossil range text.
     */
    temporalRange?: string;

    /**
     * Genus authority from the taxobox.
     */
    authority?: string;

    /**
     * Formation named in the article.
     */
    formation?: string;

    /**
     * Country named in the article.
     */
    country?: string;

    /**
     * The article's first paragraph, without markup.
     */
    summary?: string;

    /**
     * Etymology section text.
     */
    etymology?: string;

    /**
     * IPA pronunciation from the article's lead.
     */
    ipa?: string;

    /**
     * Holotype catalog number from the article.
     */
    holotypeSpecimenId?: string;

    /**
     * Holotype institution from the article.
     */
    holotypeInstitution?: string;
};

/**
 * Subset of Wikidata properties relevant to genus enrichment.
 */
export type WikidataData = {
    /**
     * Wikidata item id.
     */
    qid?: string;

    /**
     * Label of the parent taxon (P171).
     */
    parentTaxon?: string | null;

    /**
     * Label of the type species (P427).
     */
    typeSpecies?: string | null;

    /**
     * Diet label (P1034).
     */
    diet?: string | null;

    /**
     * Mass in kg, as text (P2067).
     */
    mass?: string | null;

    /**
     * Length in m, as text (P2043).
     */
    length?: string | null;

    /**
     * Hip height in m, as text (P2048).
     */
    hipHeight?: string | null;

    /**
     * GBIF taxon id (P846).
     */
    gbifId?: string | null;

    /**
     * Encyclopedia of Life id (P830).
     */
    eolId?: string | null;

    /**
     * ZooBank id (P1746).
     */
    zoobankId?: string | null;
};

type WikidataClaim = {
    /**
     * The claim's main value.
     */
    mainsnak?: {
        /**
         * "value" when the claim carries a value.
         */
        snaktype?: string;

        /**
         * The value and its type.
         */
        datavalue?: {
            /**
             * Wikidata value type, e.g. "quantity" or "wikibase-entityid".
             */
            type?: string;

            /**
             * The value itself, shaped by its type.
             */
            value?: Record<string, unknown>;
        };
    };
};

type WikidataClaims = Record<string, Array<WikidataClaim>>;

/**
 * Result of `enrichGenus()`.
 */
export type EnrichedGenus = {
    /**
     * Genus name.
     */
    name: string;

    /**
     * PBDB taxon number, 0 when PBDB has no record.
     */
    pbdbId: number;

    /**
     * PBDB ancestors, nearest first.
     */
    parentChain: Array<string>;

    /**
     * Nearest ancestor that is a node in tree.yml.
     */
    parentClade?: string;

    /**
     * Authority authors from PBDB.
     */
    authors?: string;

    /**
     * Authority year from PBDB.
     */
    year?: number;

    /**
     * Diet, from the schema vocabulary.
     */
    diet?: string;

    /**
     * Locomotion inferred from the Wikipedia summary.
     */
    locomotion?: string;

    /**
     * Integument inferred from the Wikipedia summary.
     */
    integument?: string;

    /**
     * Period, from the schema vocabulary.
     */
    period?: string;

    /**
     * Stages, from the schema vocabulary, oldest first.
     */
    stages?: Array<string>;

    /**
     * Country name.
     */
    country?: string;

    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;

    /**
     * ISO 3166-2 region code, when the name resolved to one.
     */
    region?: string;

    /**
     * Formation of the type locality.
     */
    formation?: string;

    /**
     * Latitude of the type locality.
     */
    latitude?: number;

    /**
     * Longitude of the type locality.
     */
    longitude?: number;

    /**
     * Type species binomial.
     */
    typeSpecies?: string;

    /**
     * Etymology text from Wikipedia.
     */
    etymology?: string;

    /**
     * Wikipedia's first paragraph.
     */
    description?: string;

    /**
     * IPA pronunciation from Wikipedia.
     */
    ipa?: string;

    /**
     * Type specimen number, institution and kind.
     */
    holotype?: PbdbHolotype;

    /**
     * Mass in kg from Wikidata, as text.
     */
    mass?: string;

    /**
     * Length in m from Wikidata, as text.
     */
    bodyLength?: string;

    /**
     * Hip height in m from Wikidata, as text.
     */
    hipHeight?: string;

    /**
     * Wikidata item id.
     */
    wikidataQid?: string;

    /**
     * GBIF taxon id.
     */
    gbifId?: string;

    /**
     * Encyclopedia of Life id.
     */
    eolId?: string;

    /**
     * ZooBank id.
     */
    zoobankId?: string;

    /**
     * DOI of the authority reference PBDB links.
     */
    referenceDoi?: string;

    /**
     * Citation metadata resolved from that DOI.
     */
    reference?: Record<string, string> | null;

    /**
     * Seed fields left unseeded, and requests that failed, with why.
     */
    warnings: Array<string>;

    /**
     * How many of the tracked fields were filled.
     */
    fieldsPopulated: number;

    /**
     * How many fields are tracked.
     */
    fieldsTotal: number;
};

/**
 * Requests that failed outright: a network error, or a rate limit or server
 * error that outlasted the retries. The fetch helpers return null for these
 * just as they do for "no record", so the bootstraps drain this list with
 * `takeFetchFailures` and report it; otherwise an outage reads as missing data.
 */
const fetchFailures = new Array<string>();

/**
 * Returns the requests that have failed since the last call, and clears the
 * list.
 *
 * @returns One line per failed request, naming the URL and the failure.
 */
export function takeFetchFailures(): Array<string>
{
    return fetchFailures.splice(0, fetchFailures.length);
}

/**
 * Fetches JSON from a URL with basic error handling and retries. A request
 * that fails outright is recorded for `takeFetchFailures`.
 *
 * @param fetchUrl - The URL to fetch.
 * @param options - Optional fetch options.
 * @returns The parsed JSON response, or null on failure.
 */
async function fetchJson(fetchUrl: string, options?: RequestInit): Promise<unknown>
{
    let lastFailure = "";

    for (let attempt = 0; attempt < 3; attempt++)
    {
        try
        {
            const response = await fetch(fetchUrl, {
                ...options,
                headers: { "User-Agent": httpUserAgent, ...options?.headers },
            });

            if (!response.ok)
            {
                if (response.status === 429 || response.status >= 500)
                {
                    lastFailure = `HTTP ${response.status}`;
                    await sleep(2000 * (attempt + 1));
                    continue;
                }

                return null;
            }

            return await response.json();
        }
        catch (error)
        {
            lastFailure = error instanceof Error ? error.message : String(error);

            if (attempt < 2)
            {
                await sleep(2000 * (attempt + 1));
            }
        }
    }

    fetchFailures.push(`${fetchUrl} failed after 3 attempts (${lastFailure})`);

    return null;
}

/**
 * Walks the PBDB parent_no chain from a taxon up to its nearest ancestor
 * that is a tree.yml node, which is as far as intake reads it, returning
 * the clade names on the way. Uses a cache to avoid redundant API calls
 * for shared ancestors.
 *
 * @param parentNo - The parent_no of the starting taxon.
 * @returns An array of clade names from immediate parent to the nearest
 * tree.yml node, or to PBDB's root when no ancestor is one.
 */
export async function walkParentChain(parentNo: number): Promise<Array<string>>
{
    const chain = new Array<string>();
    const taxonNos = new Array<number>();
    let currentParentNo = parentNo;

    while (currentParentNo)
    {
        if (parentChainCache.has(currentParentNo))
        {
            chain.push(...parentChainCache.get(currentParentNo)!);
            break;
        }

        const params = new URLSearchParams({
            id: `txn:${currentParentNo}`,
            show: "parent",
            vocab: "pbdb",
        });

        const data = await fetchJson(`${pbdbApiBase}/taxa/single.json?${params}`) as {
            records?: Array<{ taxon_name?: string; taxon_no?: number; parent_no?: number }>;
        } | null;

        const record = data?.records?.[0];

        if (!record?.taxon_name)
        {
            break;
        }

        chain.push(record.taxon_name);
        taxonNos.push(currentParentNo);

        if (loadEnrichmentContext().treeCladeNames.has(record.taxon_name))
        {
            break;
        }

        currentParentNo = record.parent_no ?? 0;
    }

    for (let index = 0; index < taxonNos.length; index++)
    {
        parentChainCache.set(taxonNos[index], chain.slice(index));
    }

    return chain;
}

/**
 * Fetches taxon data from PBDB for a single genus or species by name,
 * returning the primary taxon record with classification and ecological data,
 * the type taxon of a genus, and the type specimen and type locality of a
 * species.
 *
 * @param name - The genus name or species binomial to search for.
 * @returns The PBDB taxon record, or null.
 */
export async function fetchPbdbTaxon(name: string): Promise<PbdbTaxon | null>
{
    const params = new URLSearchParams({
        name: name,
        show: "attr,app,class,ecospace,type,locality",
        vocab: "pbdb",
    });

    const data = await fetchJson(`${pbdbApiBase}/taxa/single.json?${params}`) as {
        records?: Array<PbdbTaxon>;
    } | null;

    return data?.records?.[0] ?? null;
}

/**
 * Lists the species PBDB files under a genus and accepts under a name in that
 * genus. These are candidates for the type species when PBDB names no type
 * taxon; nothing in the list marks which one is the type.
 *
 * @param name - The genus name.
 * @returns The accepted binomials in the genus, in PBDB's order.
 */
export async function fetchPbdbSpeciesCandidates(name: string): Promise<Array<string>>
{
    const params = new URLSearchParams({
        name: name,
        rel: "children",
        vocab: "pbdb",
    });

    const data = await fetchJson(`${pbdbApiBase}/taxa/list.json?${params}`) as {
        records?: Array<{ taxon_name?: string; taxon_rank?: string; difference?: string }>;
    } | null;

    return (data?.records ?? [])
        .filter((record) => record.taxon_rank === "species" && !record.difference)
        .map((record) => record.taxon_name ?? "")
        .filter((taxonName) => taxonName.split(/\s+/)[0] === name);
}

/**
 * Fetches a PBDB collection by its number.
 *
 * @param collectionNo - The PBDB collection number.
 * @returns The collection record, or null.
 */
export async function fetchPbdbCollection(collectionNo: string): Promise<PbdbCollection | null>
{
    const params = new URLSearchParams({
        id: `col:${collectionNo}`,
        show: "loc,strat",
        vocab: "pbdb",
    });

    const data = await fetchJson(`${pbdbApiBase}/colls/single.json?${params}`) as {
        records?: Array<PbdbCollection>;
    } | null;

    const collection = data?.records?.[0] ?? null;

    // PBDB files the United Kingdom under "UK"; ISO 3166-1, which the country
    // and region vocabularies follow, has "GB".
    if (collection?.cc === "UK")
    {
        collection.cc = "GB";
    }

    return collection;
}

/**
 * Parses PBDB's free-text type specimen into a catalog number, an institution
 * and a kind of type. The text runs from a bare number ("AMNH 6515") to a
 * number with a second number or a remark after it ("NMC 9380 =AMNH 973",
 * "USNM 4834 (formerly YPM 1930)", "OUMNH J.13505 (lectotype)"). Only what
 * precedes the first "=", "(", ";" or "," is taken as the catalog number, and
 * only when it holds a digit: "Fox collection (lost)" and "LPB (FGGUB) R.2070"
 * yield no specimen.
 *
 * @param text - PBDB's `type_specimen` value.
 * @returns The parsed specimen, or null when no catalog number leads the
 *     text, and whatever text followed the catalog number.
 */
export function parsePbdbTypeSpecimen(text: string): { holotype: PbdbHolotype | null; remainder: string }
{
    // PBDB returns some punctuation as a numeric character reference, whose
    // semicolon would otherwise end the catalog number: "MDS&#8722;RVII" is
    // "MDS-RVII" written with a minus sign.
    const trimmed = text
        .replace(/&#(\d+);/g, (_, codePoint: string) => String.fromCodePoint(Number(codePoint)))
        .replace(/\u2212/g, "-")
        .trim();
    const specimenId = trimmed.split(/[=(;,]/)[0].trim();
    const remainder = trimmed.slice(specimenId.length).trim();

    if (!/\d/.test(specimenId))
    {
        return { holotype: null, remainder: trimmed };
    }

    const holotype: PbdbHolotype = { specimenId };
    const institution = resolveMuseumAbbreviation(specimenId);

    if (institution)
    {
        holotype.institution = institution;
    }

    const lowerRemainder = remainder.toLowerCase();
    const specimenType = (loadEnrichmentContext().schema.specimen_types ?? [])
        .find((kind) => kind !== "unknown" && lowerRemainder.includes(kind));

    if (specimenType)
    {
        holotype.specimenType = specimenType;
    }

    return { holotype, remainder };
}

/**
 * Fetches what PBDB records about a species' type: the type specimen entered
 * on the species, the collection entered as its type locality, and the stages
 * that collection is dated to. The values are leads to check against the
 * paper.
 *
 * Asking for the species' own type is what keeps the seed on the right
 * specimen and locality. A specimen search under the genus returned nothing
 * for many genera, and the first occurrence under a genus can be any referred
 * specimen: for Velociraptor it is "Velociraptor sp." from Alberta (#2385).
 *
 * @param binomial - The species binomial.
 * @param knownTaxon - The species' PBDB record when the caller has already
 *     fetched it (null when PBDB has none); omit to fetch it here.
 * @returns The type seed. Every field it could not fill is named in
 *     `warnings`.
 */
export async function fetchPbdbTypeSeed(
    binomial: string,
    knownTaxon?: PbdbTaxon | null,
): Promise<PbdbTypeSeed>
{
    const seed: PbdbTypeSeed = { stages: new Array<string>(), warnings: new Array<string>() };
    const taxon = knownTaxon === undefined ? await fetchPbdbTaxon(binomial) : knownTaxon;

    if (!taxon)
    {
        seed.warnings.push(
            `type specimen, location, period.stage: PBDB has no record of ${binomial}; `
            + "nothing seeded from it",
        );

        return seed;
    }
    else if (taxon.taxon_name !== binomial)
    {
        seed.warnings.push(
            `type specimen, location, period.stage: PBDB answered ${binomial} with `
            + `"${taxon.taxon_name ?? ""}"; nothing seeded from it`,
        );

        return seed;
    }

    if (taxon.type_specimen)
    {
        const { holotype, remainder } = parsePbdbTypeSpecimen(taxon.type_specimen);

        if (holotype)
        {
            seed.holotype = holotype;
        }

        if (!holotype)
        {
            seed.warnings.push(
                `type specimen: PBDB reads "${taxon.type_specimen}", which no catalog number leads; `
                + "left unseeded",
            );
        }
        else if (remainder)
        {
            seed.warnings.push(
                `type specimen: PBDB reads "${taxon.type_specimen}"; seeded "${holotype.specimenId}" `
                + `as ${holotype.specimenType ?? "holotype"}, the rest is for the paper to settle`,
            );
        }

        if (holotype && !holotype.institution)
        {
            seed.warnings.push(
                `type specimen institution: no institutions.yaml code leads "${holotype.specimenId}"; `
                + "left unseeded",
            );
        }
    }
    else
    {
        seed.warnings.push(`type specimen: PBDB records none for ${binomial}`);
    }

    const collection = taxon.type_locality ? await fetchPbdbCollection(taxon.type_locality) : null;

    if (collection)
    {
        seed.collection = collection;

        const stages = collection.early_interval
            ? matchStageRange(collection.early_interval, collection.late_interval)
            : null;

        if (stages)
        {
            seed.stages = stages;
        }
        else
        {
            seed.warnings.push(
                `period.stage: PBDB dates the type collection (${taxon.type_locality}) to `
                + `"${[collection.early_interval, collection.late_interval].filter(Boolean).join(" to ")}", `
                + "which is not a stage name; left unseeded",
            );
        }
    }
    else
    {
        // The taxon's own interval is not a substitute: it spans every
        // occurrence referred to the name, which for Velociraptor mongoliensis
        // runs Coniacian to Maastrichtian.
        const span = [taxon.early_interval, taxon.late_interval].filter(Boolean).join(" to ");

        seed.warnings.push(
            "location, period.stage: "
            + (taxon.type_locality
                ? `PBDB's type collection ${taxon.type_locality} could not be fetched`
                : `PBDB records no type collection for ${binomial}`)
            + "; nothing seeded from it"
            + (span ? `. Every occurrence PBDB refers to the name falls in ${span}, a lead only` : ""),
        );
    }

    return seed;
}

/**
 * Fetches the DOI for a PBDB reference by its reference number.
 *
 * @param referenceNo - The PBDB reference number.
 * @returns The DOI string, or null.
 */
export async function fetchPbdbReferenceDoi(referenceNo: number): Promise<string | null>
{
    const params = new URLSearchParams({
        id: `ref:${referenceNo}`,
        vocab: "pbdb",
    });

    const data = await fetchJson(`${pbdbApiBase}/refs/single.json?${params}`) as {
        records?: Array<{ doi?: string }>;
    } | null;

    return data?.records?.[0]?.doi ?? null;
}

/**
 * Fetches reference metadata from the doi.org content negotiation API.
 *
 * @param doi - The DOI string.
 * @returns A reference object with parsed citation data, or null.
 */
export async function fetchDoiReference(doi: string): Promise<Record<string, string> | null>
{
    try
    {
        const response = await fetch(
            `https://doi.org/${encodeURIComponent(doi)}`,
            {
                headers: {
                    "Accept": "application/citeproc+json",
                    "User-Agent": httpUserAgent,
                },
                redirect: "follow",
            },
        );

        if (!response.ok)
        {
            if (response.status === 429 || response.status >= 500)
            {
                fetchFailures.push(`DOI ${doi} failed (HTTP ${response.status})`);
            }

            return null;
        }

        const data = await response.json() as Record<string, unknown>;
        const reference: Record<string, string> = {};

        if (Array.isArray(data.author))
        {
            reference.authors = data.author
                .map((author: Record<string, string>) =>
                    [author.family, author.given].filter(Boolean).join(", "),
                )
                .join("; ");
        }

        const issued = data.issued as { "date-parts"?: Array<Array<number>> } | undefined;

        if (issued?.["date-parts"]?.[0])
        {
            reference.year = String(issued["date-parts"][0][0]);
        }

        if (data.title)
        {
            reference.title = Array.isArray(data.title) ? data.title[0] : String(data.title);
        }

        const containerTitle = data["container-title"];

        if (containerTitle)
        {
            reference.journal = Array.isArray(containerTitle) ? containerTitle[0] : String(containerTitle);
        }

        if (data.volume)
        {
            reference.volume = String(data.volume);
        }

        if (data.issue)
        {
            reference.issue = String(data.issue);
        }

        if (data.page)
        {
            const page = String(data.page);
            const doiString = String(data.DOI ?? "");

            if (!doiString.includes(page))
            {
                reference.pages = page;
            }
        }

        if (data.DOI)
        {
            reference.doi = String(data.DOI);
        }

        if (data.publisher)
        {
            reference.publisher = String(data.publisher);
        }

        return reference;
    }
    catch (error)
    {
        fetchFailures.push(`DOI ${doi} failed (${error instanceof Error ? error.message : String(error)})`);

        return null;
    }
}

/**
 * Words Wikipedia puts in brackets after a fossil genus's title when another
 * article has the bare name, tried in order when the bare title has no
 * taxobox.
 */
const wikipediaQualifiers = [ "dinosaur", "pterosaur", "reptile", "archosaur", "genus" ];

/**
 * Checks whether a Wikipedia page is a disambiguation page and, if so,
 * attempts to find the fossil genus's article by searching the wikitext
 * for links beside words such as "genus", "dinosaur" or "extinct".
 *
 * @param wikitext - The raw wikitext of the page.
 * @param extract - The plain-text extract from the Wikipedia API.
 * @returns The target page title if such a link is found, or null.
 */
function findDisambiguationTarget(wikitext: string, extract: string): string | null
{
    const isDisambiguation = /\{\{disambig/i.test(wikitext)
        || /\{\{disambiguation/i.test(wikitext)
        || /may refer to:/i.test(extract);

    if (!isDisambiguation)
    {
        return null;
    }

    const linkPattern = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\].*?(?:dinosaur|genus|theropod|sauropod|ornithopod|ceratops|ankylosaur|hadrosaur|pterosaur|archosaur|reptile|fossil|extinct)/gi;
    const match = wikitext.match(linkPattern);

    if (match)
    {
        const targetMatch = match[0].match(/\[\[([^\]|]+)/);

        if (targetMatch)
        {
            return targetMatch[1].trim();
        }
    }

    const reverseLinkPattern = /(?:dinosaur|genus|theropod|sauropod|ornithopod|ceratops|ankylosaur|hadrosaur|pterosaur|archosaur|reptile|fossil|extinct).*?\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/gi;
    const reverseMatch = wikitext.match(reverseLinkPattern);

    if (reverseMatch)
    {
        const targetMatch = reverseMatch[0].match(/\[\[([^\]|]+)/);

        if (targetMatch)
        {
            return targetMatch[1].trim();
        }
    }

    return null;
}

/**
 * Fetches and parses the Wikipedia page for a genus, extracting the
 * taxobox, page summary, and etymology section.
 *
 * @param title - The Wikipedia page title to fetch.
 * @param genus - The target genus name, carried through redirects and
 *     disambiguation hops so the holotype scrape can reject a specimen the
 *     article attributes to another taxon. Defaults to the title.
 * @returns Parsed wikitext data, or null.
 */
export async function parseWikitext(
    title: string,
    genus: string = title,
): Promise<WikitextData | null>
{
    const parseParams = new URLSearchParams({
        action: "parse",
        page: title,
        prop: "wikitext|sections|text",
        format: "json",
        origin: "*",
    });

    const extractParams = new URLSearchParams({
        action: "query",
        titles: title,
        prop: "extracts",
        exintro: "true",
        explaintext: "true",
        format: "json",
        origin: "*",
    });

    const [parseData, extractData] = await Promise.all([
        fetchJson(`${wikipediaApiBase}?${parseParams}`) as Promise<{
            error?: unknown;
            parse?: {
                wikitext?: { "*"?: string };
                sections?: Array<{ line?: string; level?: string }>;
                text?: { "*"?: string };
            };
        } | null>,
        fetchJson(`${wikipediaApiBase}?${extractParams}`) as Promise<{
            query?: { pages?: Record<string, { extract?: string }> };
        } | null>,
    ]);

    if (!parseData || parseData.error)
    {
        return null;
    }

    const rawWikitext = parseData.parse?.wikitext?.["*"] ?? "";
    const rawExtract = extractData?.query?.pages
        ? Object.values(extractData.query.pages)[0]?.extract ?? ""
        : "";

    const disambiguationTarget = findDisambiguationTarget(rawWikitext, rawExtract);

    if (disambiguationTarget)
    {
        return parseWikitext(disambiguationTarget, genus);
    }

    const wikitext = rawWikitext;
    const taxobox = extractTaxobox(wikitext);

    if (!taxobox && !title.includes("("))
    {
        for (const qualifier of wikipediaQualifiers)
        {
            const qualifiedPage = await parseWikitext(`${title} (${qualifier})`, genus);

            if (qualifiedPage)
            {
                return qualifiedPage;
            }
        }
    }

    const result: WikitextData = {};

    if (taxobox)
    {
        result.typeSpecies = cleanWikitext(taxobox["type_species"] ?? taxobox["type"] ?? "");

        if (!result.typeSpecies && taxobox["genus"] && taxobox["species"])
        {
            result.typeSpecies = cleanWikitext(taxobox["genus"]) + " " + cleanWikitext(taxobox["species"]);
        }

        result.temporalRange = cleanWikitext(
            taxobox["temporal_range"] ?? taxobox["fossil_range"] ?? taxobox["range"] ?? "",
        );
        result.authority = cleanWikitext(taxobox["authority"] ?? taxobox["parent_authority"] ?? "");
        result.formation = cleanWikitext(taxobox["formation"] ?? "");
        result.country = cleanWikitext(
            taxobox["country"] ?? taxobox["location"] ?? taxobox["fossil_site"] ?? "",
        );
    }

    if (extractData?.query?.pages)
    {
        const pages = extractData.query.pages;
        const pageId = Object.keys(pages)[0];
        const extract = pages[pageId]?.extract ?? "";
        const firstParagraph = extract.split("\n")[0] ?? "";

        result.summary = firstParagraph.replace(/\s{2,}/g, " ").trim();
    }

    if (!result.summary)
    {
        result.summary = extractSummary(wikitext);
    }

    result.etymology = extractEtymology(wikitext, parseData.parse?.sections ?? [], result.summary ?? "");

    result.ipa = extractIpa(parseData.parse?.text?.["*"] ?? "");

    if (!result.ipa)
    {
        result.ipa = extractWikitextIpa(wikitext);
    }

    const holotype = extractHolotype(wikitext, genus);

    if (holotype.specimenId)
    {
        result.holotypeSpecimenId = holotype.specimenId;
    }

    if (holotype.institution)
    {
        result.holotypeInstitution = holotype.institution;
    }

    return result;
}

/**
 * Parses a taxobox/speciesbox template from raw wikitext.
 *
 * @param wikitext - The raw wikitext string.
 * @returns An object of taxobox parameters, or null.
 */
function extractTaxobox(wikitext: string): Record<string, string> | null
{
    const patterns = [
        /\{\{Speciesbox/i,
        /\{\{Taxobox/i,
        /\{\{Automatic[_ ]taxobox/i,
    ];

    let startIndex = -1;

    for (const pattern of patterns)
    {
        const match = wikitext.match(pattern);

        if (match?.index !== undefined)
        {
            startIndex = match.index;
            break;
        }
    }

    if (startIndex < 0)
    {
        return null;
    }

    let depth = 0;
    let endIndex = startIndex;

    for (let index = startIndex; index < wikitext.length; index++)
    {
        if (wikitext[index] === "{" && wikitext[index + 1] === "{")
        {
            depth++;
            index++;
        }
        else if (wikitext[index] === "}" && wikitext[index + 1] === "}")
        {
            depth--;
            index++;

            if (depth === 0)
            {
                endIndex = index + 1;
                break;
            }
        }
    }

    const boxText = wikitext.slice(startIndex, endIndex);
    const params: Record<string, string> = {};
    const paramRegex = /\|\s*([a-z_]+)\s*=\s*([^|{}]*(?:\{\{[^}]*\}\}[^|{}]*)*)/gi;
    let paramMatch;

    while ((paramMatch = paramRegex.exec(boxText)) !== null)
    {
        const key = paramMatch[1].trim().toLowerCase();
        const value = paramMatch[2].trim();

        if (value)
        {
            params[key] = value;
        }
    }

    return Object.keys(params).length > 0 ? params : null;
}

/**
 * Extracts the first paragraph of article body text as a summary.
 *
 * @param wikitext - The raw wikitext string.
 * @returns The cleaned summary text.
 */
function extractSummary(wikitext: string): string
{
    const lines = wikitext.split("\n");
    let inTemplate = 0;
    let summary = "";

    for (const line of lines)
    {
        const trimmed = line.trim();

        if (trimmed.startsWith("{{"))
        {
            inTemplate++;
        }

        if (inTemplate > 0)
        {
            if (trimmed.includes("}}"))
            {
                inTemplate--;
            }

            continue;
        }

        if (trimmed.startsWith("|") || trimmed.startsWith("{") || trimmed.startsWith("}") ||
            trimmed.startsWith("=") || trimmed.startsWith("[[File:") ||
            trimmed.startsWith("[[Image:") || trimmed === "")
        {
            if (summary)
            {
                break;
            }

            continue;
        }

        if (trimmed.startsWith("'") || /^[A-Z]/.test(trimmed))
        {
            summary += (summary ? " " : "") + cleanWikitext(trimmed);
        }
        else if (summary)
        {
            break;
        }
    }

    return summary;
}

/**
 * Extracts the etymology section content from wikitext. Falls back to
 * parsing the intro parenthetical or a "means" sentence if no dedicated
 * Etymology section exists.
 *
 * @param wikitext - The raw wikitext string.
 * @param sections - The parsed sections array from the API response.
 * @param summary - The cleaned plaintext summary for sentence-level fallback.
 * @returns The cleaned etymology text, or an empty string.
 */
function extractEtymology(
    wikitext: string,
    sections: Array<{ line?: string; level?: string }>,
    summary: string,
): string
{
    const etymologySection = sections.find(
        (section) => section.line && section.line.toLowerCase().includes("etymolog"),
    );

    if (etymologySection)
    {
        const level = etymologySection.level;
        const headerPattern = new RegExp(
            `={${level}}\\s*${escapeRegExp(etymologySection.line ?? "")}\\s*={${level}}`,
        );
        const headerMatch = wikitext.match(headerPattern);

        if (headerMatch?.index)
        {
            const startPosition = headerMatch.index + headerMatch[0].length;
            const nextHeader = wikitext.slice(startPosition).match(/\n={1,4}[^=]/);
            const endPosition = nextHeader?.index
                ? startPosition + nextHeader.index
                : wikitext.length;
            const sectionText = wikitext.slice(startPosition, endPosition).trim();
            const cleaned = cleanWikitext(sectionText).slice(0, 500);

            if (cleaned)
            {
                return cleaned;
            }
        }
    }

    const introEtymology = extractIntroEtymology(wikitext, summary);

    if (introEtymology)
    {
        return introEtymology;
    }

    return "";
}

/**
 * Extracts etymology from the intro parenthetical in wikitext or from
 * a "means" sentence in the plaintext summary. Handles patterns like:
 *   (meaning "Lake Nyasa lizard")
 *   ("dawn lizard", {{IPAc-en|...}})
 *   ({{IPAc-en|...}}; meaning "thick-headed lizard", from Greek ...)
 *   The name "X" means "different lizard"
 *
 * @param wikitext - The raw wikitext string.
 * @param summary - The cleaned plaintext summary.
 * @returns The extracted etymology, or an empty string.
 */
function extractIntroEtymology(wikitext: string, summary: string): string
{
    const firstLine = getFirstBodyLine(wikitext);

    if (firstLine)
    {
        const parenMatch = firstLine.match(/'{2,5}[^']+'{2,5}\s*\(([^)]*(?:\{\{[^}]*\}\}[^)]*)*)\)/);

        if (parenMatch)
        {
            const parenContent = parenMatch[1];

            const meaningMatch = parenContent.match(/meaning\s+[""“]([^""”]+)[""”]/i);

            if (meaningMatch)
            {
                return cleanWikitext(meaningMatch[1]);
            }

            const quotedMatch = parenContent.match(/^[""“]([^""”]+)[""”]/);

            if (quotedMatch)
            {
                return cleanWikitext(quotedMatch[1]);
            }

            const afterSemicolon = parenContent.replace(/\{\{[^}]*\}\}/g, "").replace(/<[^>]*>/g, "");
            const semiMeaningMatch = afterSemicolon.match(/;\s*meaning\s+[""“]([^""”]+)[""”]/i);

            if (semiMeaningMatch)
            {
                return cleanWikitext(semiMeaningMatch[1]);
            }
        }
    }

    const meansMatch = summary.match(
        /(?:the (?:generic )?name|the genus name)[^.]*?means?\s+[""“]([^""”]+)[""”]/i,
    );

    if (meansMatch)
    {
        return meansMatch[1];
    }

    return "";
}

/**
 * Finds the first body-text line of wikitext, skipping templates,
 * tables, and other non-paragraph content.
 *
 * @param wikitext - The raw wikitext string.
 * @returns The first body line, or an empty string.
 */
function getFirstBodyLine(wikitext: string): string
{
    const lines = wikitext.split("\n");
    let inTemplate = 0;

    for (const line of lines)
    {
        const trimmed = line.trim();

        if (trimmed.startsWith("{{"))
        {
            inTemplate++;
        }

        if (inTemplate > 0)
        {
            if (trimmed.includes("}}"))
            {
                inTemplate--;
            }

            continue;
        }

        if (trimmed.startsWith("|") || trimmed.startsWith("{") || trimmed.startsWith("}") ||
            trimmed.startsWith("=") || trimmed.startsWith("[[File:") ||
            trimmed.startsWith("[[Image:") || trimmed === "")
        {
            continue;
        }

        if (trimmed.startsWith("'") || /^[A-Z]/.test(trimmed))
        {
            return trimmed;
        }
    }

    return "";
}

/**
 * Extracts an informal phonetic respelling (e.g. "yoo-NAN-oh-SOR-əs")
 * from the first parenthetical after the genus name in a plain-text
 * summary.
 *
 * @param summary - The plain-text summary from the Wikipedia extract API.
 * @param name - The genus name.
 * @returns The respelling string, or an empty string.
 */
function extractRespelling(summary: string, name: string): string
{
    const pattern = new RegExp(
        "^" + escapeRegExp(name) + "\\s*\\(\\s*([^)]+)\\)",
    );
    const match = summary.match(pattern);

    if (!match)
    {
        return "";
    }

    let parenthetical = match[1].trim();

    if (parenthetical.includes(";"))
    {
        parenthetical = parenthetical.split(";").pop()?.trim() ?? "";
    }

    parenthetical = parenthetical.replace(/^[""]|[""]$/g, "").trim();

    const looksLikeRespelling = /[a-z]+-[A-Z]+/.test(parenthetical)
        || /[ə]/.test(parenthetical);

    // Wikipedia's respelling key writes the schwa as "ə"; the house style
    // writes it "uh".
    return looksLikeRespelling ? parenthetical.replaceAll("ə", "uh") : "";
}

/**
 * Extracts an IPA transcription from a {{IPAc-en|...}} template in
 * wikitext. Used as a fallback when HTML-based extraction fails.
 *
 * @param wikitext - The raw wikitext string.
 * @returns The IPA string with slashes, or an empty string.
 */
function extractWikitextIpa(wikitext: string): string
{
    const firstLine = getFirstBodyLine(wikitext);

    if (!firstLine)
    {
        return "";
    }

    const ipacMatch = firstLine.match(/\{\{IPAc-en\|([^}]+)\}\}/i);

    if (ipacMatch)
    {
        const parts = ipacMatch[1].split("|").filter(
            (part) => !part.includes("=") && part.trim() !== "",
        );

        if (parts.length > 0)
        {
            return "/" + parts.join("") + "/";
        }
    }

    const ipaMatch = firstLine.match(/\{\{IPA-en\|([^|}]+)/i);

    if (ipaMatch)
    {
        return ipaMatch[1].trim();
    }

    const genericIpaMatch = firstLine.match(/\{\{IPA\|([^|}]+)/i);

    if (genericIpaMatch)
    {
        return genericIpaMatch[1].trim();
    }

    return "";
}

/**
 * Reports whether a window of wikitext credits its holotype to a taxon other
 * than the target genus, as in "the holotype of ''Spinosaurus maroccanus''".
 *
 * @param region - The window of text around the word "holotype".
 * @param genus - The target genus name.
 * @returns True when the window names a different taxon as the type's owner.
 */
function isHolotypeAttributedElsewhere(region: string, genus: string): boolean
{
    for (const match of region.matchAll(/holotype\s+of\s+'{0,5}\[{0,2}([A-Z][A-Za-z]+)/g))
    {
        if (match[1] !== genus)
        {
            return true;
        }
    }

    return false;
}

/**
 * Extracts holotype specimen ID and institution from the full wikitext
 * body. Searches for the word "holotype" and extracts a nearby specimen
 * code matching common museum catalog patterns.
 *
 * @param wikitext - The full raw wikitext string.
 * @param genus - The target genus name, used to reject a specimen the article
 *     attributes to some other taxon.
 * @returns An object with specimenId and institution, both optional.
 */
function extractHolotype(
    wikitext: string,
    genus: string,
): { specimenId?: string; institution?: string }
{
    // The taxobox is a nested template, which the flat `{{...}}` strip below
    // cannot remove, and its image caption routinely names a DIFFERENT taxon's
    // holotype — that is how Sigilmassasaurus picked up Spinosaurus
    // maroccanus's CMN 50791 in place of its own CMN 41857 (#2070 §1.7).
    // Template parameter lines go wholesale: body prose never begins with a pipe.
    const cleaned = wikitext
        .split("\n")
        .filter((line) => !line.trim().startsWith("|"))
        .join("\n")
        .replace(/<ref[^>]*\/>/gi, "")
        .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "")
        .replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, "")
        .replace(/\{\{[^}]*\}\}/g, "")
        .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1");

    // The optional tail keeps year–register–number catalogs whole: Munich
    // numbers such as "SNSB-BSPG 2017 I 133" were cut at the first space,
    // seeding "SNSB-BSPG 2017" (#2163).
    const specimenPattern = /\b([A-Z]{2,}(?:[-\s][A-Za-z]{1,4})*[-\s]?[A-Z]?\d[\w./–-]*(?:\s[IVXL]+\s\d[\w./–-]*)?)/g;

    // A window either side of each mention, rather than up to the next period:
    // abbreviated binomials ("of ''S. brevicollis'', CMN 41857") put a period
    // between the word and the catalog number.
    const windows = [...cleaned.matchAll(/holotype/gi)].map(
        (match) => cleaned.slice(
            Math.max(0, match.index - 200),
            match.index + 200,
        ),
    );

    for (const region of windows)
    {
        if (isHolotypeAttributedElsewhere(region, genus))
        {
            continue;
        }

        // Reset before each scan, not after: `lastIndex` persists on a global
        // regex, and a leftover offset from a previous window would skip
        // matches at the start of this one.
        specimenPattern.lastIndex = 0;

        let specimenMatch;

        while ((specimenMatch = specimenPattern.exec(region)) !== null)
        {
            const candidate = specimenMatch[1].trim();

            if (candidate.length < 4 || /^\d/.test(candidate) || /^[A-Z][a-z]/.test(candidate))
            {
                continue;
            }

            return {
                specimenId: candidate,
                institution: resolveMuseumAbbreviation(candidate) ?? undefined,
            };
        }
    }

    return {};
}

/**
 * Attempts to resolve a registry institution code from a specimen ID
 * prefix (e.g., "AMNH 5027" resolves to "AMNH").
 *
 * @param specimenId - The specimen catalog number.
 * @returns The registry code, or null if the registry does not carry it.
 */
function resolveMuseumAbbreviation(specimenId: string): string | null
{
    const prefix = specimenId.match(/^([A-Z]{2,}(?:[-\s][A-Za-z]{1,4})?)/);

    if (!prefix)
    {
        return null;
    }

    return resolveInstitutionCode(prefix[1])
        ?? resolveInstitutionCode(prefix[1].split(/[-\s]+/)[0]);
}

/**
 * Extracts an IPA pronunciation transcription from rendered Wikipedia HTML.
 *
 * @param html - The rendered HTML string.
 * @returns The IPA string, or an empty string.
 */
function extractIpa(html: string): string
{
    const englishIpaMatch = html.match(
        /class="IPA[^"]*"[^>]*lang="en-fonipa"[^>]*>([^]*?)<\/a>/i,
    );

    if (englishIpaMatch)
    {
        return englishIpaMatch[1]
            .replace(/<[^>]+>/g, "")
            .replace(/&[^;]+;/g, "")
            .trim();
    }

    const genericIpaMatch = html.match(
        /class="IPA[^"]*"[^>]*>([^]*?)<\/(?:a|span)>/i,
    );

    if (genericIpaMatch)
    {
        return genericIpaMatch[1]
            .replace(/<[^>]+>/g, "")
            .replace(/&[^;]+;/g, "")
            .trim();
    }

    return "";
}

/**
 * Removes wiki markup from text, leaving plain readable content.
 *
 * @param text - The wikitext string to clean.
 * @returns The cleaned plain text.
 */
function cleanWikitext(text: string): string
{
    return text
        .replace(/<ref[^>]*\/>/gi, "")
        .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "")
        .replace(/\{\{[^}]*\}\}/g, "")
        .replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, "$1")
        .replace(/<[^>]+>/g, "")
        .replace(/'{2,3}/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

/**
 * Searches Wikidata for an entity matching the given name.
 *
 * @param name - The search term.
 * @returns The QID string, or null.
 */
export async function searchWikidata(name: string): Promise<string | null>
{
    const params = new URLSearchParams({
        action: "wbsearchentities",
        search: name,
        language: "en",
        type: "item",
        limit: "1",
        format: "json",
        origin: "*",
    });

    const data = await fetchJson(`${wikidataApiBase}/w/api.php?${params}`) as {
        search?: Array<{ id?: string }>;
    } | null;

    return data?.search?.[0]?.id ?? null;
}

/**
 * Fetches a Wikidata entity by QID and extracts relevant properties.
 *
 * @param qid - The Wikidata entity QID.
 * @returns An object with extracted properties, or null.
 */
export async function fetchWikidataEntity(qid: string): Promise<WikidataData | null>
{
    const data = await fetchJson(`${wikidataApiBase}/entity/${qid}.json?origin=*`) as {
        entities?: Record<string, {
            claims?: Record<string, Array<{
                mainsnak?: {
                    snaktype?: string;
                    datavalue?: {
                        type?: string;
                        value?: Record<string, unknown>;
                    };
                };
            }>>;
        }>;
    } | null;

    const entity = data?.entities?.[qid];

    if (!entity)
    {
        return null;
    }

    const claims = (entity.claims ?? {}) as WikidataClaims;
    const result: WikidataData = { qid };

    result.parentTaxon = await resolveClaimLabel(claims, "P171");
    result.typeSpecies = await resolveClaimLabel(claims, "P427");
    result.diet = await resolveClaimLabel(claims, "P186");
    result.mass = extractQuantity(claims, "P2067", "kg");
    result.length = extractQuantity(claims, "P2043", "m");
    result.hipHeight = extractQuantity(claims, "P2048", "m");
    result.gbifId = extractStringClaim(claims, "P846");
    result.eolId = extractStringClaim(claims, "P830");
    result.zoobankId = extractStringClaim(claims, "P1746");

    return result;
}

/**
 * Resolves the label for the first entity-valued claim of a property.
 *
 * @param claims - The entity claims object.
 * @param property - The Wikidata property ID.
 * @returns The English label string, or null.
 */
async function resolveClaimLabel(
    claims: WikidataClaims,
    property: string,
): Promise<string | null>
{
    const claimList = claims[property];

    if (!claimList?.length)
    {
        return null;
    }

    const mainsnak = claimList[0].mainsnak;

    if (!mainsnak || mainsnak.snaktype !== "value" || mainsnak.datavalue?.type !== "wikibase-entityid")
    {
        return null;
    }

    const targetQid = (mainsnak.datavalue.value as Record<string, string>).id;

    try
    {
        const data = await fetchJson(`${wikidataApiBase}/entity/${targetQid}.json?origin=*`) as {
            entities?: Record<string, { labels?: { en?: { value?: string } } }>;
        } | null;

        return data?.entities?.[targetQid]?.labels?.en?.value ?? null;
    }
    catch
    {
        return null;
    }
}

/**
 * Extracts a quantity value from a Wikidata claim and converts to
 * the target unit (kg or m).
 *
 * @param claims - The entity claims object.
 * @param property - The Wikidata property ID.
 * @param targetUnit - The target unit ("kg" or "m").
 * @returns The converted value as a string, or null.
 */
function extractQuantity(
    claims: WikidataClaims,
    property: string,
    targetUnit: string,
): string | null
{
    const claimList = claims[property];

    if (!claimList?.length)
    {
        return null;
    }

    const mainsnak = claimList[0].mainsnak;

    if (!mainsnak || mainsnak.snaktype !== "value" || !mainsnak.datavalue?.value)
    {
        return null;
    }

    const quantityValue = mainsnak.datavalue.value;
    const amount = quantityValue.amount as string | undefined;
    const unit = String(quantityValue.unit ?? "");

    if (!amount)
    {
        return null;
    }

    let value = parseFloat(amount.replace("+", ""));

    if (targetUnit === "kg")
    {
        // Q11570 kilogram, Q191118 tonne, Q100995 pound, Q41803 gram.
        // Kilogram and tonne used to be transposed here, which read a Wikidata
        // mass in tonnes as kilograms and one in kilograms as tonnes; gram was
        // not handled at all (#2070 §1.5).
        if (unit.includes("Q191118"))
        {
            value = value * 1000;
        }
        else if (unit.includes("Q100995"))
        {
            value = value * 0.453592;
        }
        else if (unit.includes("Q41803"))
        {
            value = value / 1000;
        }

        return String(Math.round(value));
    }

    if (unit.includes("Q174728"))
    {
        value = value / 100;
    }
    else if (unit.includes("Q3710"))
    {
        value = value * 0.3048;
    }

    return String(Math.round(value * 10) / 10);
}

/**
 * Extracts a plain string value from a Wikidata claim property.
 *
 * @param claims - The entity claims object.
 * @param property - The Wikidata property ID.
 * @returns The string value, or null.
 */
function extractStringClaim(
    claims: WikidataClaims,
    property: string,
): string | null
{
    const claimList = claims[property];

    if (!claimList?.length)
    {
        return null;
    }

    const mainsnak = claimList[0].mainsnak;

    if (!mainsnak || mainsnak.snaktype !== "value")
    {
        return null;
    }

    const value = mainsnak.datavalue?.value;

    return typeof value === "string" ? value : null;
}

/**
 * Parses an authority string into separate authors and year. PBDB wraps a
 * recombined species' authority in parentheses, "(Haughton 1928)"; those are
 * dropped.
 *
 * @param authority - The authority string (e.g., "Osborn 1905").
 * @returns An object with authors and year properties.
 */
export function parseAuthority(authority: string): { authors: string; year: string }
{
    const result = { authors: "", year: "" };

    const bare = (authority ?? "").replace(/^\s*\(\s*|\s*\)\s*$/g, "");

    if (!bare)
    {
        return result;
    }

    const yearMatch = bare.match(/\b(1[89]\d{2}|20[0-2]\d)\b/);

    if (yearMatch)
    {
        result.year = yearMatch[1];
        const authorPart = bare.slice(0, yearMatch.index).replace(/[,\s]+$/, "").trim();

        if (authorPart)
        {
            result.authors = authorPart;
        }
    }
    else
    {
        result.authors = bare;
    }

    return result;
}

/**
 * Matches a diet label to a controlled vocabulary value.
 *
 * @param diet - The diet label string.
 * @returns The matching schema diet value, or null.
 */
function matchDiet(diet: string): string | null
{
    const lowerDiet = diet.toLowerCase();
    const dietValues = loadEnrichmentContext().schema.diet ?? [];

    for (const value of dietValues)
    {
        if (lowerDiet.includes(value.toLowerCase()))
        {
            return value;
        }
    }

    const mapping: Record<string, string> = {
        carnivory: "carnivore",
        herbivory: "herbivore",
        omnivory: "omnivore",
        insectivory: "insectivore",
        piscivory: "piscivore",
    };

    return mapping[lowerDiet] ?? null;
}

/**
 * Matches a temporal range string to a known geological period.
 *
 * @param range - The temporal range text.
 * @returns The matching schema period, or null.
 */
function matchPeriod(range: string): string | null
{
    const periods = loadEnrichmentContext().schema.periods ?? [];
    const lowerRange = range.toLowerCase();

    for (const period of periods)
    {
        if (lowerRange.includes(period.toLowerCase()))
        {
            return period;
        }
    }

    return null;
}

/**
 * Matches a temporal range string to a known geological stage.
 *
 * @param range - The temporal range text.
 * @returns The matching schema stage name, or null.
 */
export function matchStage(range: string): string | null
{
    const stages = loadEnrichmentContext().schema.stages ?? {};
    const lowerRange = range.toLowerCase();

    for (const stage of Object.keys(stages))
    {
        if (lowerRange.includes(stage.toLowerCase()))
        {
            return stage;
        }
    }

    return null;
}

/**
 * Matches a pair of PBDB intervals to the schema stages they span. PBDB names
 * a collection's oldest interval and, when it differs, its youngest; either
 * may be a part of a stage ("Late Campanian").
 *
 * @param earlyInterval - The oldest interval.
 * @param lateInterval - The youngest interval, when it differs.
 * @returns Every schema stage from the oldest to the youngest, oldest first,
 *     or null when either interval is not a stage.
 */
export function matchStageRange(earlyInterval: string, lateInterval?: string): Array<string> | null
{
    // schema.yml lists the stages youngest first.
    const stageNames = Object.keys(loadEnrichmentContext().schema.stages ?? {});
    const early = matchStage(earlyInterval);
    const late = lateInterval ? matchStage(lateInterval) : early;

    if (!early || !late)
    {
        return null;
    }

    const indexes = [stageNames.indexOf(early), stageNames.indexOf(late)];

    return stageNames.slice(Math.min(...indexes), Math.max(...indexes) + 1).reverse();
}

/**
 * Gets the period for a given stage name from the schema.
 *
 * @param stageName - The geological stage name.
 * @returns The parent period name, or null.
 */
function getPeriodForStage(stageName: string): string | null
{
    const stages = loadEnrichmentContext().schema.stages ?? {};
    const stageInfo = stages[stageName] as StageInfo | undefined;

    return stageInfo?.period ?? null;
}

/**
 * Infers a diet value from article summary text.
 *
 * @param text - The summary text to scan.
 * @returns A matching schema diet value, or null.
 */
function inferDiet(text: string): string | null
{
    const lowerText = text.toLowerCase();

    const patterns = [
        { keywords: ["herbivorous", "herbivore", "plant-eating", "plant eating"], diet: "herbivore" },
        { keywords: ["carnivorous", "carnivore", "predator", "predatory", "meat-eating", "meat eating"], diet: "carnivore" },
        { keywords: ["omnivorous", "omnivore"], diet: "omnivore" },
        { keywords: ["piscivorous", "piscivore", "fish-eating", "fish eating"], diet: "piscivore" },
        { keywords: ["insectivorous", "insectivore", "insect-eating", "insect eating"], diet: "insectivore" },
    ];

    for (const pattern of patterns)
    {
        for (const keyword of pattern.keywords)
        {
            if (lowerText.includes(keyword))
            {
                return pattern.diet;
            }
        }
    }

    return null;
}

/**
 * Infers a locomotion value from article summary text.
 *
 * @param text - The summary text to scan.
 * @returns A matching schema locomotion value, or null.
 */
function inferLocomotion(text: string): string | null
{
    const lowerText = text.toLowerCase();

    if (lowerText.includes("facultative") || lowerText.includes("facultatively"))
    {
        return "facultative";
    }
    else if (lowerText.includes("bipedal") || lowerText.includes("two-legged"))
    {
        return "bipedal";
    }
    else if (lowerText.includes("quadrupedal") || lowerText.includes("four-legged"))
    {
        return "quadrupedal";
    }

    return null;
}

/**
 * Infers an integument type from article summary text.
 *
 * @param text - The summary text to scan.
 * @returns A matching schema integument value, or null.
 */
function inferIntegument(text: string): string | null
{
    const lowerText = text.toLowerCase();

    const patterns = [
        { keywords: ["feathered", "feathers", "plumage", "pennaceous", "downy"], integument: "feathered" },
        { keywords: ["armored", "armoured", "osteoderms", "scutes", "bony plates", "body armor", "body armour"], integument: "armored" },
        { keywords: ["scaled", "scales"], integument: "scaled" },
    ];

    for (const pattern of patterns)
    {
        for (const keyword of pattern.keywords)
        {
            if (lowerText.includes(keyword))
            {
                return pattern.integument;
            }
        }
    }

    return null;
}

/**
 * Enriches a single genus by fetching data from PBDB, Wikipedia,
 * and Wikidata in parallel, then merging results. Callers in batch
 * mode may set `enriched.issueNumber` after the call returns.
 *
 * @param name - The genus name.
 * @param parentChain - The clade chain from the parent walk.
 * @param taxon - The PBDB taxon record (or null when unavailable).
 * @returns An enriched genus data object.
 */
export async function enrichGenus(
    name: string,
    parentChain: Array<string>,
    taxon: PbdbTaxon | null,
): Promise<EnrichedGenus>
{
    const enriched: EnrichedGenus = {
        name,
        pbdbId: 0,
        parentChain,
        warnings: new Array<string>(),
        fieldsPopulated: 0,
        fieldsTotal: 14,
    };

    // `parent` must name a tree.yml node, and PBDB's chain runs through ranks
    // the tree does not carry (Troodontini, and every Linnaean family the tree
    // skips), so fall to the nearest ancestor that IS a node (#2070 §1.5).
    enriched.parentClade = parentChain.find((clade) => loadEnrichmentContext().treeCladeNames.has(clade));

    if (parentChain.length > 0 && enriched.parentClade !== parentChain[0])
    {
        enriched.warnings.push(
            `parent: PBDB's immediate parent "${parentChain[0]}" is not a tree.yml node; `
            + `seeded "${enriched.parentClade ?? "(none — assign by hand)"}" instead`,
        );
    }

    if (taxon)
    {
        enriched.pbdbId = taxon.taxon_no ?? 0;

        const authority = parseAuthority(taxon.taxon_attr ?? "");

        if (authority.authors)
        {
            enriched.authors = authority.authors;
        }

        if (authority.year)
        {
            enriched.year = parseInt(authority.year, 10);
        }

        if (taxon.diet)
        {
            enriched.diet = matchDiet(taxon.diet) ?? undefined;
        }

        // The genus's interval spans every occurrence referred to it
        // (Velociraptor: Coniacian to Maastrichtian), so it supplies the
        // period at most. The stage comes from the type collection (#2385).
        const intervalText = taxon.late_interval
            ? (taxon.early_interval ?? "") + " " + taxon.late_interval
            : taxon.early_interval ?? "";

        if (intervalText)
        {
            enriched.period = matchPeriod(intervalText) ?? undefined;
        }

        // PBDB's firstapp/lastapp bounds are deliberately not carried: the
        // build derives `from_ma`/`to_ma` from the stage now, and a seeded
        // pair silently outranks that (#2070 §1.5).
    }

    const [candidatesResult, referenceDoi, wikitextResult, wikidataResult] = await Promise.allSettled([
        taxon?.type_taxon ? Promise.resolve(new Array<string>()) : fetchPbdbSpeciesCandidates(name),
        taxon?.reference_no ? fetchPbdbReferenceDoi(taxon.reference_no) : Promise.resolve(null),
        parseWikitext(name),
        searchWikidata(name).then((qid) => qid ? fetchWikidataEntity(qid) : null),
    ]);

    const candidates = candidatesResult.status === "fulfilled" ? candidatesResult.value : new Array<string>();
    const wikitext = wikitextResult.status === "fulfilled" ? wikitextResult.value : null;
    const wikidata = wikidataResult.status === "fulfilled" ? wikidataResult.value : null;

    if (referenceDoi.status === "fulfilled" && referenceDoi.value)
    {
        enriched.referenceDoi = referenceDoi.value;
    }

    // PBDB names the type species in `type_taxon`, and leaves it empty for many
    // genera (Tyrannosaurus, Velociraptor). The genus's children cannot stand
    // in for it: nothing marks which child is the type, and a child's accepted
    // name can belong to another genus (Uteodon returned "Camptosaurus
    // aphanoecetes"). Only a binomial in this genus is seeded, from any source.
    const isBinomialInGenus = (binomial: string | null | undefined): binomial is string =>
        typeof binomial === "string" && binomial.split(/\s+/)[0] === name;

    if (isBinomialInGenus(taxon?.type_taxon))
    {
        enriched.typeSpecies = taxon?.type_taxon;
    }
    else
    {
        let source = "";

        if (isBinomialInGenus(wikitext?.typeSpecies))
        {
            enriched.typeSpecies = wikitext?.typeSpecies;
            source = "Wikipedia's taxobox";
        }
        else if (isBinomialInGenus(wikidata?.typeSpecies))
        {
            enriched.typeSpecies = wikidata?.typeSpecies ?? undefined;
            source = "Wikidata";
        }

        enriched.warnings.push(
            "type species: "
            + (taxon?.type_taxon
                ? `PBDB reported "${taxon.type_taxon}", which is not a ${name} binomial`
                : `PBDB names no type taxon for ${name}`)
            + (enriched.typeSpecies
                ? `; seeded "${enriched.typeSpecies}" from ${source}, to confirm against the paper`
                : "; left unseeded")
            + (candidates.length > 0
                ? `. PBDB's species in the genus: ${candidates.join(", ")}`
                : ""),
        );
    }

    // The type specimen, the locality and the stage are the type species' own,
    // so PBDB is asked about that species and not about the genus (#2385).
    if (enriched.typeSpecies)
    {
        const typeSeed = await fetchPbdbTypeSeed(enriched.typeSpecies);
        const collection = typeSeed.collection;

        enriched.warnings.push(...typeSeed.warnings);
        enriched.holotype = typeSeed.holotype;

        if (typeSeed.stages.length > 0)
        {
            enriched.stages = typeSeed.stages;
        }

        if (collection)
        {
            enriched.formation = collection.formation ?? undefined;
            enriched.latitude = collection.lat ?? undefined;
            enriched.longitude = collection.lng ?? undefined;

            if (collection.cc)
            {
                enriched.countryCode = collection.cc;
                const countries = loadEnrichmentContext().schema.countries ?? {};
                enriched.country = countries[collection.cc] ?? undefined;
            }

            // `location.region` holds an ISO 3166-2 code; PBDB reports a plain name.
            if (collection.state)
            {
                enriched.region = resolveRegionCode(
                    collection.state,
                    enriched.countryCode,
                ) ?? undefined;

                if (!enriched.region)
                {
                    enriched.warnings.push(
                        `region: PBDB reported "${collection.state}", which regions.yaml `
                        + "does not resolve to a single code; left unseeded",
                    );
                }
            }
        }
    }
    else
    {
        enriched.warnings.push(
            "type specimen, location, period.stage: PBDB was not asked, because it "
            + "records them on the type species and none was settled",
        );
    }

    if (wikitext)
    {
        // Wikipedia's wording is CC BY-SA and cannot go into the record, so its
        // etymology is passed on only as a lead to the roots and their
        // meanings, for a paper that does not state them.
        if (wikitext.etymology && !enriched.etymology)
        {
            enriched.warnings.push(
                "etymology: left for the describing paper. If the paper does not state it, "
                + "write it in house style from the roots; Wikipedia's etymology section, "
                + `as a lead to the roots only and never to be copied, reads: "${wikitext.etymology}"`,
            );
        }

        if (wikitext.summary && !enriched.description)
        {
            enriched.description = wikitext.summary;
        }

        if (wikitext.ipa)
        {
            enriched.ipa = wikitext.ipa;
        }

        if (!enriched.period && wikitext.temporalRange)
        {
            enriched.period = matchPeriod(wikitext.temporalRange) ?? undefined;
        }

        if (!enriched.stages && wikitext.temporalRange)
        {
            const stage = matchStage(wikitext.temporalRange);
            enriched.stages = stage ? [stage] : undefined;
        }

        if (!enriched.diet && wikitext.summary)
        {
            enriched.diet = inferDiet(wikitext.summary) ?? undefined;
        }

        if (!enriched.locomotion && wikitext.summary)
        {
            enriched.locomotion = inferLocomotion(wikitext.summary) ?? undefined;
        }

        if (!enriched.integument && wikitext.summary)
        {
            enriched.integument = inferIntegument(wikitext.summary) ?? undefined;
        }

        if (!enriched.holotype && (wikitext.holotypeSpecimenId ?? wikitext.holotypeInstitution))
        {
            enriched.holotype = {
                specimenId: wikitext.holotypeSpecimenId,
                institution: wikitext.holotypeInstitution,
            };
        }

        if (!enriched.formation && wikitext.formation)
        {
            enriched.formation = wikitext.formation;
        }

        if (!enriched.country && wikitext.country)
        {
            const countries = loadEnrichmentContext().schema.countries ?? {};
            const lowerCountry = wikitext.country.toLowerCase();

            for (const [code, countryName] of Object.entries(countries))
            {
                if (lowerCountry.includes(countryName.toLowerCase()))
                {
                    enriched.countryCode = code;
                    enriched.country = countryName;
                    break;
                }
            }
        }
    }

    if (wikidata)
    {
        if (wikidata.qid)
        {
            enriched.wikidataQid = wikidata.qid;
        }

        if (wikidata.gbifId)
        {
            enriched.gbifId = wikidata.gbifId;
        }

        if (wikidata.eolId)
        {
            enriched.eolId = wikidata.eolId;
        }

        if (wikidata.zoobankId)
        {
            enriched.zoobankId = wikidata.zoobankId;
        }

        if (!enriched.diet && wikidata.diet)
        {
            enriched.diet = matchDiet(wikidata.diet) ?? undefined;
        }

        if (wikidata.mass && !enriched.mass)
        {
            enriched.mass = wikidata.mass;
        }

        if (wikidata.length && !enriched.bodyLength)
        {
            enriched.bodyLength = wikidata.length;
        }

        if (wikidata.hipHeight && !enriched.hipHeight)
        {
            enriched.hipHeight = wikidata.hipHeight;
        }
    }

    // A stage settles the period more narrowly than the genus's interval can.
    if (enriched.stages)
    {
        enriched.period = getPeriodForStage(enriched.stages[0]) ?? enriched.period;
    }

    if (enriched.referenceDoi)
    {
        enriched.reference = await fetchDoiReference(enriched.referenceDoi);
    }

    const fields = [
        enriched.parentClade, enriched.authors, enriched.year, enriched.diet,
        enriched.period, enriched.country, enriched.formation, enriched.typeSpecies,
        enriched.etymology, enriched.description, enriched.holotype,
        enriched.locomotion, enriched.referenceDoi, enriched.ipa,
    ];
    enriched.fieldsPopulated = fields.filter(Boolean).length;

    return enriched;
}

/**
 * Widest plausible ratio of body mass in kilograms to the cube of body length
 * in meters across dinosaurs, from the lightest paravians to the heaviest
 * titanosaurs. Real values sit inside roughly 0.8-12; the bounds here are
 * deliberately far outside that, because the error being caught is a
 * thousandfold unit slip, not a modeling disagreement (#2070 §1.6).
 */
const massPerLengthCubedBounds = { min: 0.2, max: 50 };

/**
 * Builds the reference-store entry for the describing paper from the resolved
 * DOI reference. The caller writes it under the genus's staging directory, not
 * into `references/`: the store only takes the entry when the operator promotes
 * the genus, so an abandoned or re-keyed bootstrap leaves nothing behind.
 *
 * @param reference - The resolved DOI reference, if available.
 * @param describingKey - The resolved citation key for the describing paper,
 *     or null.
 * @returns The store entry, or null when the key or the reference's authors,
 *     year or title are missing.
 */
export function buildDescribingStoreEntry(
    reference: Record<string, string> | null,
    describingKey: string | null,
): Reference | null
{
    if (!describingKey || !reference || !reference.authors || !reference.year || !reference.title)
    {
        return null;
    }

    const storeEntry: Reference = {
        id: describingKey,
        authors: reference.authors,
        year: parseInt(reference.year, 10),
        title: reference.title,
    };

    for (const field of ["journal", "volume", "issue", "pages", "publisher", "doi"] as const)
    {
        if (reference[field])
        {
            storeEntry[field] = reference[field];
        }
    }

    return storeEntry;
}

/**
 * Converts an enriched genus record into a GenusData YAML object.
 *
 * @param enriched - The enriched genus data.
 * @param reference - The resolved DOI reference, if available.
 * @param describingKey - The resolved citation key for the describing paper,
 *     or null. Passing it in keeps `erected_in` and the `papers-needed.md`
 *     checklist on one value; minting a second key here produced a YAML that
 *     silently disagreed with the checklist (#2070 §1.1).
 * @returns A GenusData object ready for YAML serialization.
 */
export function convertToGenusYaml(
    enriched: EnrichedGenus,
    reference: Record<string, string> | null,
    describingKey: string | null,
): GenusData
{
    const genus: GenusData = {
        genus: enriched.name,
        parent: enriched.parentClade,
    };

    if (enriched.etymology)
    {
        genus.etymology = enriched.etymology;
    }

    const respelling = enriched.description
        ? extractRespelling(enriched.description, enriched.name)
        : "";

    if (enriched.ipa || respelling)
    {
        genus.pronunciation = {};

        if (enriched.ipa)
        {
            genus.pronunciation.ipa = enriched.ipa;
        }

        if (respelling)
        {
            genus.pronunciation.phonetic = respelling;
        }
    }

    if (enriched.diet)
    {
        genus.diet = enriched.diet;
    }

    if (enriched.locomotion)
    {
        genus.locomotion = enriched.locomotion;
    }

    if (enriched.integument)
    {
        genus.appearance = { integument: enriched.integument };
    }

    const identifiers = new Array<{ source: string; id: string }>();

    identifiers.push({ source: "pbdb", id: String(enriched.pbdbId) });

    if (enriched.wikidataQid)
    {
        identifiers.push({ source: "wikidata", id: enriched.wikidataQid });
    }

    if (enriched.gbifId)
    {
        identifiers.push({ source: "gbif", id: enriched.gbifId });
    }

    if (enriched.eolId)
    {
        identifiers.push({ source: "eol", id: enriched.eolId });
    }

    if (enriched.zoobankId)
    {
        identifiers.push({ source: "zoobank", id: enriched.zoobankId });
    }

    genus.identifiers = identifiers;

    const species: Record<string, unknown> = {};

    if (enriched.typeSpecies)
    {
        species.name = enriched.typeSpecies;
    }
    else
    {
        species.name = enriched.name + " sp.";
    }

    species.status = "valid";
    species.type_species = true;

    if (enriched.period ?? enriched.stages)
    {
        const period: Record<string, unknown> = {};

        // Stages that cross a boundary name both periods, oldest first.
        const stagePeriods = (enriched.stages ?? [])
            .map((stage) => getPeriodForStage(stage))
            .filter((name) => name !== null);

        if (stagePeriods.length > 0)
        {
            period.name = [...new Set(stagePeriods)];
        }
        else if (enriched.period)
        {
            period.name = [enriched.period];
        }

        if (enriched.stages)
        {
            period.stage = enriched.stages;
        }

        species.period = period;
    }

    if (enriched.countryCode ?? enriched.region ?? enriched.formation ?? enriched.latitude)
    {
        const location: Record<string, unknown> = {};

        if (enriched.countryCode)
        {
            location.country = enriched.countryCode === "UK" ? "GB" : enriched.countryCode;
        }

        if (enriched.region)
        {
            location.region = enriched.region;
        }

        if (enriched.formation)
        {
            location.formation = enriched.formation;
        }

        if (enriched.latitude && enriched.longitude)
        {
            location.coordinates = [
                parseFloat(String(enriched.latitude)),
                parseFloat(String(enriched.longitude)),
            ];
        }

        species.location = location;
    }

    if (enriched.holotype)
    {
        const holotypeData: Record<string, string | Array<string>> = {};

        if (enriched.holotype.specimenId)
        {
            holotypeData.specimen_id = [enriched.holotype.specimenId];
            holotypeData.specimen_type = enriched.holotype.specimenType ?? "holotype";
        }

        if (enriched.holotype.institution)
        {
            holotypeData.institution = enriched.holotype.institution;
        }

        species.type_specimen = holotypeData;
    }

    if (enriched.mass ?? enriched.bodyLength ?? enriched.hipHeight)
    {
        const size: Record<string, unknown> = {};
        const bodyLength = enriched.bodyLength ? parseFloat(enriched.bodyLength) : null;

        if (bodyLength)
        {
            size.length_m = { min: bodyLength, max: bodyLength };
        }

        if (enriched.mass)
        {
            const mass = parseInt(enriched.mass, 10);
            const ratio = bodyLength ? mass / (bodyLength ** 3) : null;

            if (ratio !== null
                && (ratio < massPerLengthCubedBounds.min || ratio > massPerLengthCubedBounds.max))
            {
                enriched.warnings.push(
                    `size: mass ${mass} kg is implausible beside length ${bodyLength} m `
                    + "(likely a Wikidata unit slip); left unseeded",
                );
            }
            else
            {
                size.weight_kg = { min: mass, max: mass };
            }
        }

        if (enriched.hipHeight)
        {
            const value = parseFloat(enriched.hipHeight);
            size.hip_height_m = { min: value, max: value };
        }

        species.size = size;
    }

    genus.species = [species] as GenusData["species"];

    if (buildDescribingStoreEntry(reference, describingKey) !== null)
    {
        genus.references = [{ id: describingKey }] as GenusData["references"];
        (species as Record<string, unknown>).erected_in = describingKey;
    }

    return genus;
}
