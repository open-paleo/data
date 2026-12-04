import * as fs from "node:fs";
import * as path from "node:path";
import { parse as parseYamlContent, stringify as stringifyYaml } from "yaml";
import type {
    FlaggedSignoffs,
    FlaggedSources,
    GenusData,
    InstitutionEntry,
    Period,
    Reference,
    Schema,
    Species,
    StageInfo,
    StratigraphicBed,
    StratigraphicUnit,
    TreeNode,
} from "./types.ts";

/**
 * Identifies this project's scripts to the APIs they call. Wikimedia's
 * user-agent policy rejects the runtime default, and it does so with a 429
 * that a retry loop cannot clear, which reads as missing data rather than as
 * a failed request.
 */
export const httpUserAgent = "open-paleo-data/1.0 (https://github.com/open-paleo/data)";

/**
 * Pauses execution for the given number of milliseconds.
 *
 * @param milliseconds - How long to sleep.
 * @returns A promise that resolves after the delay.
 */
export function sleep(milliseconds: number): Promise<void>
{
    return new Promise((resolve) =>
    {
        setTimeout(resolve, milliseconds);
    });
}

/**
 * Escapes a string for safe inclusion as a literal in a regular expression.
 *
 * @param value - The literal string to escape.
 * @returns The escaped string.
 */
export function escapeRegExp(value: string): string
{
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Latin letters with no canonical decomposition to base ASCII letters, with
 * the letters each is written as when folded.
 */
const nonDecomposingLetterFolds: Record<string, string> = {
    "ł": "l", "ø": "o", "đ": "d", "ð": "d", "þ": "th", "ß": "ss",
    "ı": "i", "ħ": "h", "ĸ": "k", "ŋ": "n", "œ": "oe", "æ": "ae",
};

/**
 * Folds text for comparison and filing: compatibility-decomposed, accents
 * dropped, lowercased, and the Latin letters with no decomposition (a Polish
 * `ł`, a Nordic `ø`, a German `ß`) written as their base letters. Callers
 * filter what is left to the characters they compare.
 *
 * @param text - The text to fold.
 * @returns The folded text.
 */
export function foldLetters(text: string): string
{
    return text
        .normalize("NFKD")
        .replace(/\p{M}/gu, "")
        .toLowerCase()
        .replace(/[łøđðþßıħĸŋœæ]/g, (letter) => nonDecomposingLetterFolds[letter]);
}

/**
 * Returns the store directory bucket for a reference key: the first letter of
 * the folded key, so `ősi2010a` buckets to `o` and `łuczak2000a` to `l`, and
 * every key lands in one of the 26 `a`–`z` buckets, mirroring the
 * `genera/<Letter>/` layout. Anything that still does not fold to `a`–`z`
 * (e.g. a non-Latin script) falls back to `_`, keeping the mapping total and
 * deterministic.
 *
 * @param key - The reference key (e.g. "royo-torres2006a", "ősi2010a").
 * @returns The single-character bucket name.
 */
export function findReferenceBucket(key: string): string
{
    const first = foldLetters(key)[0] ?? "";

    return /^[a-z]$/.test(first) ? first : "_";
}

/**
 * The store file for a reference key, `references/<bucket>/<key>.yml` under a
 * data root.
 *
 * @param dataRoot - The directory holding `references/`: the repository root,
 *     or an intake staging directory that mirrors its layout.
 * @param key - The reference key.
 * @returns The file's path, whether or not it exists.
 */
export function resolveStoreReferencePath(dataRoot: string, key: string): string
{
    return path.join(dataRoot, "references", findReferenceBucket(key), `${key}.yml`);
}

/**
 * Canonical field order for a store reference file, `id` first.
 */
const referenceFieldOrder: Array<keyof Reference> = [
    "id", "authors", "year", "also_cited_as", "title", "journal", "book", "series",
    "thesis", "school", "publisher", "volume", "issue", "pages", "article_number", "doi",
    "isbn", "url",
];

/**
 * Writes a reference to the store at `references/<bucket>/<id>.yml` with the
 * canonical field order, creating the bucket directory as needed. Existing
 * store files are left untouched — the store is the single source of truth, so
 * a re-run never clobbers a curated entry. `notes` is never written (it is
 * per-citation and lives on the in-file pointer). Returns whether a new file
 * was created.
 *
 * @param dataRoot - Repository root containing the `references/` directory.
 * @param entry - The reference record; must carry an `id`.
 * @returns True when a new store file was written, false when it already existed.
 */
export function writeStoreReference(dataRoot: string, entry: Reference): boolean
{
    if (!entry.id)
    {
        throw new Error("writeStoreReference: entry is missing an id");
    }

    const filePath = resolveStoreReferencePath(dataRoot, entry.id);

    if (fs.existsSync(filePath))
    {
        return false;
    }

    const ordered: Record<string, unknown> = {};

    for (const field of referenceFieldOrder)
    {
        if (entry[field] !== undefined && entry[field] !== null && entry[field] !== "")
        {
            ordered[field] = entry[field];
        }
    }

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, stringifyYaml(ordered, { lineWidth: 80 }));

    return true;
}

/**
 * Parses a YAML file and returns the result cast to the specified type.
 *
 * @param filePath - Absolute path to the YAML file.
 * @returns The parsed YAML content cast to type T.
 */
export function parseYaml<T>(filePath: string): T
{
    return parseYamlContent(fs.readFileSync(filePath, "utf8")) as T;
}

/**
 * Recursively finds all YAML files in a directory tree.
 *
 * @param dir - The root directory to search.
 * @returns An array of absolute paths to .yml/.yaml files.
 */
export function findYamlFiles(dir: string): Array<string>
{
    const results = new Array<string>();

    if (!fs.existsSync(dir))
    {
        return results;
    }

    for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
    {
        const full = path.join(dir, entry.name);

        if (entry.isDirectory())
        {
            results.push(...findYamlFiles(full));
        }
        else if (entry.name.endsWith(".yml") || entry.name.endsWith(".yaml"))
        {
            results.push(full);
        }
    }

    return results;
}

/**
 * Loads the institution registry from institutions.yaml.
 *
 * @param registryPath - Absolute path to institutions.yaml.
 * @returns A record of canonical abbreviation keys to institution entries.
 */
export function loadInstitutionRegistry(registryPath: string): Record<string, InstitutionEntry>
{
    return parseYamlContent(
        fs.readFileSync(registryPath, "utf8"),
    ) as Record<string, InstitutionEntry>;
}

/**
 * Loads the region registry from regions.yaml.
 *
 * @param registryPath - Absolute path to regions.yaml.
 * @returns A record of ISO 3166-2 subdivision codes to English names.
 */
export function loadRegionRegistry(registryPath: string): Record<string, string>
{
    return parseYamlContent(
        fs.readFileSync(registryPath, "utf8"),
    ) as Record<string, string>;
}

/**
 * Loads the flagged-sources registry from flagged-sources.yml.
 *
 * @param sourcesPath - Absolute path to flagged-sources.yml.
 * @returns The parsed structure, or an empty object if the file is absent.
 */
export function loadFlaggedSources(sourcesPath: string): FlaggedSources
{
    if (!fs.existsSync(sourcesPath))
    {
        return {};
    }

    return parseYamlContent(fs.readFileSync(sourcesPath, "utf8")) as FlaggedSources;
}

/**
 * Builds a case-insensitive lookup set of flagged publisher (or journal)
 * names from a FlaggedSources document. Every `beall` entry and every
 * `open_paleo_additions` name is included; matching should be done against
 * the trimmed, lowercased input.
 *
 * @param group - Either `flagged.publishers` or `flagged.journals`.
 * @returns A Set of normalized names for O(1) membership checks.
 */
export function buildFlaggedSet(group: FlaggedSources["publishers"] | FlaggedSources["journals"]): Set<string>
{
    const result = new Set<string>();

    for (const entry of group?.beall ?? [])
    {
        result.add(entry.trim().toLowerCase());
    }

    for (const addition of group?.open_paleo_additions ?? [])
    {
        result.add(addition.name.trim().toLowerCase());
    }

    return result;
}

/**
 * Loads the flagged-source sign-off registry (flagged-signoffs.yml), a map of
 * reference id to its verification record. Returns an empty map when the file
 * is absent.
 *
 * @param signoffsPath - Absolute path to flagged-signoffs.yml.
 * @returns The parsed sign-off map.
 */
export function loadFlaggedSignoffs(signoffsPath: string): FlaggedSignoffs
{
    if (!fs.existsSync(signoffsPath))
    {
        return {};
    }

    return (parseYamlContent(fs.readFileSync(signoffsPath, "utf8")) as FlaggedSignoffs) ?? {};
}

/**
 * Builds the set of reference ids that carry a verified flagged-source
 * sign-off; membership suppresses that reference's flagged-source warning.
 *
 * @param signoffs - The sign-off map from loadFlaggedSignoffs.
 * @returns A Set of verified reference ids for O(1) membership checks.
 */
export function buildVerifiedSet(signoffs: FlaggedSignoffs): Set<string>
{
    const result = new Set<string>();

    for (const [referenceId, signoff] of Object.entries(signoffs))
    {
        if (signoff?.verified)
        {
            result.add(referenceId);
        }
    }

    return result;
}

/**
 * Recursively collects all clade names from a tree node.
 *
 * @param node - The tree node to traverse.
 * @returns A flat array of all clade names in the tree.
 */
export function collectAllKeys(node: TreeNode): Array<string>
{
    const keys = new Array<string>();

    for (const [key, children] of Object.entries(node))
    {
        keys.push(key);

        if (children && typeof children === "object" && Object.keys(children).length > 0)
        {
            keys.push(...collectAllKeys(children as TreeNode));
        }
    }

    return keys;
}

/**
 * Searches the tree for a target clade and returns the path from root.
 *
 * @param tree - The tree node to search within.
 * @param target - The clade name to find.
 * @param path - Accumulated path (used internally during recursion).
 * @returns The path as an array of clade names, or null if not found.
 */
export function findTreePath(tree: TreeNode, target: string, accumulated = new Array<string>()): Array<string> | null
{
    for (const [key, children] of Object.entries(tree))
    {
        const path = [...accumulated, key];

        if (key === target)
        {
            return path;
        }
        else if (children && typeof children === "object" && Object.keys(children).length > 0)
        {
            const found = findTreePath(children as TreeNode, target, path);
            if (found)
            {
                return found;
            }
        }
    }

    return null;
}

/**
 * Reads every citation key held in the reference store
 * (`references/<bucket>/<key>.yml`). The store is the committed source of
 * truth for bibliographic data, so it is authoritative where `dist/references.bib`
 * — a build output that can lag the working tree — is not.
 *
 * @param dataRoot - Repository root containing the `references/` directory.
 * @returns The set of store citation keys.
 */
export function readStoreCitationKeys(dataRoot: string): Set<string>
{
    const keys = new Set<string>();
    const storeDir = path.join(dataRoot, "references");

    if (!fs.existsSync(storeDir))
    {
        return keys;
    }

    for (const bucket of fs.readdirSync(storeDir))
    {
        const bucketDir = path.join(storeDir, bucket);

        if (!fs.statSync(bucketDir).isDirectory())
        {
            continue;
        }

        for (const file of fs.readdirSync(bucketDir))
        {
            if (file.endsWith(".yml"))
            {
                keys.add(file.slice(0, -4));
            }
        }
    }

    return keys;
}

/**
 * Normalizes a DOI for comparison: lower-cased, with any resolver prefix
 * (`https://doi.org/`, `doi:`) stripped. DOIs are case-insensitive, and the
 * same DOI reaches us in all three forms depending on the source.
 *
 * @param doi - The raw DOI string.
 * @returns The comparable form.
 */
export function normalizeDoi(doi: string): string
{
    return doi
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\/(?:dx\.)?doi\.org\//, "")
        .replace(/^doi:\s*/, "");
}

/**
 * Finds the store key of an existing `<base><letter>` reference whose DOI
 * matches the one given. Minting a fresh suffix for a DOI the store already
 * holds files the same paper twice under two keys, which reads downstream as
 * two independent sources (#2070 §1.2).
 *
 * @param dataRoot - Repository root containing the `references/` directory.
 * @param baseKey - The bare `<author><year>` key, without a suffix letter.
 * @param doi - The DOI of the paper being filed.
 * @returns The matching store key, or null when the DOI is new to the store.
 */
export function findStoreKeyByDoi(
    dataRoot: string,
    baseKey: string,
    doi: string,
): string | null
{
    const bucketDir = path.join(dataRoot, "references", findReferenceBucket(baseKey));

    if (!fs.existsSync(bucketDir))
    {
        return null;
    }

    const variantPattern = new RegExp(`^${escapeRegExp(baseKey)}[a-z]\\.yml$`);
    const wanted = normalizeDoi(doi);

    for (const file of fs.readdirSync(bucketDir).sort())
    {
        if (!variantPattern.test(file))
        {
            continue;
        }

        const entry = parseYaml<Reference>(path.join(bucketDir, file));

        if (entry?.doi && normalizeDoi(entry.doi) === wanted)
        {
            return file.slice(0, -4);
        }
    }

    return null;
}

/**
 * Collects what each paper said about the taxon's validity and writes it to
 * `status-evidence.md`, echoing it to stdout.
 *
 * `status` is never written into the YAML from an extraction. Which of valid /
 * disputed / nomen dubium a taxon carries is an editorial judgment the operator
 * makes at the apply gate across all the papers at once, so the agents supply
 * the evidence — verbatim, because a paper can adopt a synonymy "for working
 * purposes" while calling the question open, and a paraphrase loses exactly
 * that (#2070 §2.1, §2.9).
 *
 * @param targetDir - The staging directory for this intake.
 * @param extractions - Every extraction applied in this run.
 */
export function writeStatusEvidence(
    targetDir: string,
    extractions: Array<{
        citation_key: string;
        is_describing: boolean;
        status_assessment?: string | null;
        status_quote?: string | null;
    }>,
): void
{
    const stated = extractions.filter(
        (extraction) => extraction.status_assessment
            && extraction.status_assessment !== "not stated",
    );

    if (stated.length === 0)
    {
        return;
    }

    const lines = ["# Status evidence", ""];
    lines.push("No paper's verdict is written into the YAML. Settle `status` here,");
    lines.push("across all of them, before promoting.");
    lines.push("");

    for (const extraction of stated)
    {
        const role = extraction.is_describing ? "describing" : "supplementary";
        lines.push(`## ${extraction.citation_key} (${role})`);
        lines.push("");
        lines.push(`Reads as: ${extraction.status_assessment}`);
        lines.push("");
        lines.push(extraction.status_quote
            ? `> ${extraction.status_quote}`
            : "(no verbatim quote supplied — re-read the paper before relying on this)");
        lines.push("");
    }

    const evidencePath = path.join(targetDir, "status-evidence.md");
    fs.writeFileSync(evidencePath, lines.join("\n"), "utf8");

    process.stdout.write(`\nStatus evidence from ${stated.length} paper`
        + `${stated.length === 1 ? "" : "s"} (${evidencePath}):\n`);

    for (const extraction of stated)
    {
        process.stdout.write(`  ${extraction.citation_key}: ${extraction.status_assessment}\n`);
    }
}

/**
 * Character budget for a per-citation `notes` string on a reference pointer.
 * The field records a paper's role in one line; prose belongs in `description`.
 * Shared so the intake apply steps warn on the same threshold validate.ts
 * enforces, instead of letting every genus reach the validator over budget.
 */
export const referenceNotesLimit = 200;

/**
 * Lists the `<base><letter>` entries the store already holds, with enough
 * bibliographic detail to recognize one. A DOI match settles a key outright,
 * but pre-DOI papers have no DOI to match on — for those the operator has to
 * eyeball the siblings, so the checklist prints them (#2070 §1.2).
 *
 * @param dataRoot - Repository root containing the `references/` directory.
 * @param baseKey - The bare `<author><year>` key, without a suffix letter.
 * @returns One entry per existing sibling, in key order.
 */
export function readStoreSiblings(
    dataRoot: string,
    baseKey: string,
): Array<{ id: string; title: string; doi: string | null }>
{
    const bucketDir = path.join(dataRoot, "references", findReferenceBucket(baseKey));

    if (!fs.existsSync(bucketDir))
    {
        return new Array<{ id: string; title: string; doi: string | null }>();
    }

    const variantPattern = new RegExp(`^${escapeRegExp(baseKey)}[a-z]\\.yml$`);

    return fs.readdirSync(bucketDir)
        .filter((file) => variantPattern.test(file))
        .sort()
        .map((file) =>
        {
            const entry = parseYaml<Reference>(path.join(bucketDir, file));

            return {
                id: file.slice(0, -4),
                title: entry?.title ?? "(no title in store)",
                doi: entry?.doi ?? null,
            };
        });
}

/**
 * Author-field tokens that PBDB and Crossref append to a surname but that never
 * form part of a store citation key. Multi-word surnames themselves are kept
 * whole and concatenated (`vanderreest`, `torcidafernández-baldor`), so only
 * these et-al markers and generational suffixes are dropped.
 */
const surnameNoiseTokens = new Set([
    "et", "al", "al.", "and", "others", "jr", "jr.", "sr", "sr.",
]);

/**
 * Synthesizes a citation key from an author field and a year, following the
 * store convention: the complete surname concatenated without spaces and
 * lower-cased, keeping diacritics and hyphens (#1894). "van der Reest, A. J."
 * 2017 yields `vanderreest2017`; "Torcida Fernández-Baldor, F." 2017 yields
 * `torcidafernández-baldor2017`. The key is returned bare — pass it through
 * `resolveCitationKey` to get the disambiguation letter every store key carries.
 *
 * @param authors - The authors string (semicolon-separated entries; the surname
 *     is everything before the first comma, "and" or "&" of the first entry).
 * @param year - The publication year as a number or string.
 * @returns The lower-case bare citation key.
 */
export function buildCitationKey(authors: string, year: string | number): string
{
    // PBDB authorities name two authors as "Galton and Jensen" or "Smith & Jones",
    // with no comma or semicolon, so the first author also ends at "and" or "&".
    const surnamePart = (authors ?? "")
        .split(";")[0]
        .split(/\s+(?:and|&)\s+/)[0]
        .split(",")[0]
        .trim();

    const surname = surnamePart
        .split(/\s+/)
        .filter((token) => token !== "" && !surnameNoiseTokens.has(token.toLowerCase()))
        .join("");

    // Keep diacritics and hyphens per the reference-key convention (#1894):
    // "Ősi" -> "ősi", "Prieto-Márquez" -> "prieto-márquez". Only digits and
    // other punctuation are removed.
    return `${surname.toLowerCase().replace(/[^\p{L}-]/gu, "")}${year}`;
}

/**
 * Resolves a proposed citation key against the existing keys so that every key
 * carries a disambiguation letter. Mirrors the rule enforced by the
 * "Reference key disambiguation" check.
 *
 * Cases:
 *
 * - Proposed key is already known: no collision (the caller is
 *   reusing an existing reference). Returns the key unchanged.
 * - Proposed key ends with a single lowercase letter (e.g.
 *   `funston2020c`): treated as already disambiguated. Returns the
 *   key unchanged.
 * - Proposed key is bare (e.g. `funston2020`): resolves to
 *   `{base}{nextAvailableLetter}`. Suffixing is universal since #1946 —
 *   every one of the store's keys carries a letter — so a bare key is
 *   always a collision, whether or not sibling variants exist yet.
 *
 * @param proposedKey - The citation key the caller wants to use.
 * @param existingKeys - Set of citation keys already in use.
 * @returns Resolution result. When `collided` is true, the caller
 *     should use `resolvedKey` instead of `proposedKey`.
 */
export function resolveCitationKey(
    proposedKey: string,
    existingKeys: Set<string>,
): { resolvedKey: string; collided: boolean; reason: string | null }
{
    if (existingKeys.has(proposedKey))
    {
        return { resolvedKey: proposedKey, collided: false, reason: null };
    }

    const lastChar = proposedKey.slice(-1);

    if (/[a-z]/.test(lastChar))
    {
        return { resolvedKey: proposedKey, collided: false, reason: null };
    }

    const escaped = escapeRegExp(proposedKey);
    const variantPattern = new RegExp(`^${escaped}[a-z]$`);

    const existingVariants = [...existingKeys]
        .filter((key) => variantPattern.test(key))
        .sort();

    if (existingVariants.length === 0)
    {
        return {
            resolvedKey: `${proposedKey}a`,
            collided: true,
            reason: `bare "${proposedKey}" carries no disambiguation letter; `
                + "every store key is suffixed",
        };
    }

    const usedLetters = new Set(existingVariants.map((key) => key.slice(-1)));

    for (const letter of "abcdefghijklmnopqrstuvwxyz")
    {
        if (!usedLetters.has(letter))
        {
            return {
                resolvedKey: `${proposedKey}${letter}`,
                collided: true,
                reason: `the store has ${existingVariants.join(", ")}; bare "${proposedKey}" `
                    + "would conflict with the disambiguation rule",
            };
        }
    }

    throw new Error(
        `No available letter suffix for ${proposedKey}; all 26 are taken in the bib.`,
    );
}

/**
 * Data directories whose records may carry a research file at the mirrored
 * path under `research/`. Reference-store entries count: a note there explains
 * why the entry reads as it does.
 */
export const researchRecordDirectories = ["genera", "clades", "stratigraphy", "references"];

/**
 * Research directory for notes that span several records.
 */
export const researchTopicDirectory = "topics";

/**
 * Research file for the general rules that decide record values, which belong
 * to no single record or topic.
 */
export const researchMethodsFile = "methods.md";

/**
 * Directory of the rules that decide record values, one file per subject.
 */
export const rulesDirectoryName = "rules";

/**
 * Recursively finds all Markdown files in a directory tree.
 *
 * @param dir - The root directory to search.
 * @returns An array of absolute paths to .md files.
 */
export function findMarkdownFiles(dir: string): Array<string>
{
    const results = new Array<string>();

    if (!fs.existsSync(dir))
    {
        return results;
    }

    for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
    {
        const full = path.join(dir, entry.name);

        if (entry.isDirectory())
        {
            results.push(...findMarkdownFiles(full));
        }
        else if (entry.name.endsWith(".md"))
        {
            results.push(full);
        }
    }

    return results;
}

/**
 * Returns the research file that mirrors a data record: the record's path with
 * `research/` in front and `.md` in place of `.yml`. The file need not exist.
 *
 * @param dataRoot - Repository root.
 * @param recordPath - Absolute path of a record under genera/, clades/ or stratigraphy/.
 * @returns The absolute path of the record's research file.
 */
export function findResearchFile(dataRoot: string, recordPath: string): string
{
    const relative = path.relative(dataRoot, recordPath).replace(/\.ya?ml$/, ".md");

    return path.join(dataRoot, "research", relative);
}

/**
 * Returns the data record a per-record research file mirrors, or null for a
 * topic note or any other file that mirrors no record directory. The record
 * need not exist.
 *
 * @param dataRoot - Repository root.
 * @param researchPath - Absolute path of a file under research/.
 * @returns The absolute path of the mirrored record, or null.
 */
export function recordFileFor(dataRoot: string, researchPath: string): string | null
{
    const relative = path.relative(path.join(dataRoot, "research"), researchPath);
    const directory = relative.split(path.sep)[0];

    if (!researchRecordDirectories.includes(directory))
    {
        return null;
    }

    return path.join(dataRoot, relative.replace(/\.md$/, ".yml"));
}

/**
 * A research note split at its generated reference sections.
 */
export type ResearchNoteParts = {
    /**
     * Everything before the first of `## References` and `## Other
     * references`, which is what cites.
     */
    body: string;

    /**
     * Everything from the first reference heading to the end: the
     * References section, the Other references section, or both. Null when
     * the note has neither.
     */
    tail: string | null;

    /**
     * The ids listed under `## Other references`: works the note names in
     * prose without citing them by id. Empty when the note has no such
     * section.
     */
    otherIds: Array<string>;
};

/**
 * Splits a research note into its body and its reference sections.
 *
 * @param text - The note's full text.
 * @returns The body, the reference sections, and the ids listed under
 *     Other references.
 */
export function splitResearchNote(text: string): ResearchNoteParts
{
    const referencesMatch = /^## References[ \t]*$/m.exec(text);
    const otherMatch = /^## Other references[ \t]*$/m.exec(text);
    const starts = [referencesMatch, otherMatch]
        .filter((match): match is RegExpExecArray => match !== null)
        .map((match) => match.index);

    if (starts.length === 0)
    {
        return { body: text, tail: null, otherIds: [] };
    }

    const bodyEnd = Math.min(...starts);
    let otherIds = new Array<string>();

    if (otherMatch !== null)
    {
        const sectionEnd = referencesMatch !== null && referencesMatch.index > otherMatch.index
            ? referencesMatch.index
            : text.length;
        const section = text.slice(otherMatch.index, sectionEnd);

        otherIds = [...section.matchAll(/^- `([^`]+)`/gm)].map((match) => match[1]);
    }

    return { body: text.slice(0, bodyEnd), tail: text.slice(bodyEnd), otherIds };
}

/**
 * Removes fenced code blocks, which hold examples rather than citations or links.
 *
 * @param text - Markdown text.
 * @returns The text without its fenced blocks.
 */
function stripCodeFences(text: string): string
{
    return text.replace(/^```[\s\S]*?^```[ \t]*$/gm, "");
}

/**
 * Returns the local targets of a note's Markdown links, without any `#`
 * fragment. External links (any scheme) and same-file anchors are skipped.
 *
 * @param text - Markdown text.
 * @returns Each local link target as written.
 */
export function extractMarkdownLinkTargets(text: string): Array<string>
{
    const targets = new Array<string>();

    for (const match of stripCodeFences(text).matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g))
    {
        const target = match[1].split("#")[0];

        if (target !== "" && !/^[a-z][a-z0-9+.-]*:/i.test(target))
        {
            targets.push(decodeURI(target));
        }
    }

    return targets;
}

/**
 * Returns the reference ids a note's body cites: tokens of the store's key
 * form (lowercase surname letters, apostrophes or hyphens, a four-digit year,
 * one suffix letter). Link targets and fenced code are ignored.
 *
 * @param body - The note's body, without its References section.
 * @returns The distinct ids in order of first citation.
 */
export function extractResearchCitedIds(body: string): Array<string>
{
    const prose = stripCodeFences(body).replace(/\]\([^)]*\)/g, "]");
    const keyPattern = /(?<![\p{L}\p{N}'’-])\p{Ll}[\p{Ll}'’-]*\d{4}[a-z](?![\p{L}\p{N}])/gu;

    return [...new Set([...prose.matchAll(keyPattern)].map((match) => match[0]))];
}

/**
 * One narrative citation found in prose: an author's surname, a year, and the
 * letter after the year when the prose gives one.
 */
export type NarrativeCitation = {
    /**
     * The surname, or the surname run the citation opens with
     * ("Gradziński, Kielan-Jaworowska").
     */
    surname: string;

    /**
     * The four-digit year.
     */
    year: string;

    /**
     * The letter printed after the year ("2026b" gives "b"), which names one
     * of an author's works of that year; null when the year has none.
     */
    letter: string | null;
};

const citationName = String.raw`\p{Lu}[\p{L}\p{N}'’-]+(?:\s+(?:de|da|dos|das|du|des|di|van|von|der|del|la|le)?\s*\p{Lu}[\p{L}\p{N}'’-]+)?`;
const citationNames = String.raw`(?:${citationName},\s+)*${citationName}`;
const citationParticle = String.raw`(?:(?:van|von|de|da|dos|das|du|des|di|der|del|la|le)\s+)?`;
const citationPartner = String.raw`(?:\s+(?:and|&)\s+(?:colleagues|others|(${citationParticle}${citationName}))|\s+et\s+al\.)?`;
const narrativeCitationPattern = new RegExp(String.raw`(?<![\p{L}])(${citationNames})${citationPartner}\s+\((\d{4}[a-z]?(?:[,:;][^)]*)?)\)`, "gu");
const parentheticalPattern = /\(([^()]*\d{4}[^()]*)\)/g;
const parentheticalItemPattern = new RegExp(String.raw`^\s*(${citationName})${citationPartner},?\s+(\d{4})([a-z])?\b`, "u");

// Capitalized words the name pattern takes for an author but that are not one.
// Add a word only after reading the sentence that produced it.
const notCitationNames = new Set(["Nemegt Formation", "Ankylosauridae", "Tanystrophaeus", "Pachysauriscus", "Syntarsus Fairmaire"]);

// Words that precede a citation and are swallowed into the name: "Campanian
// Miller (1991)", "Follows Behrensmeyer's (2007)", "The Zhou (2007)".
const leadingNonNames = new Set(["The", "Follows", "Campanian", "Maastrichtian", "Cretaceous", "Jurassic", "Triassic", "After", "See", "As", "In", "And"]);

// Catalog numbers ("AMNH (5895)"), ICZN Opinions ("Opinion (2486)") and stage
// ranges ("(Barremian-Campanian, 1980)") have the shape of a citation but are
// not one. A survey team ("No. 133 Coalfield Exploration Team (1976)") is an
// author, but its work is an unpublished manuscript with no title to key it by.
const notCitationPattern = /^(?:[A-Z]{2,}(?:\s+[A-Z]{2,})?|Opinion|\p{Lu}\p{Ll}+ian-\p{Lu}\p{Ll}+ian|(?:.*\s)?Team)$/u;

/**
 * Drops leading words that are not part of a surname, such as "The" in "The
 * Zhou (2007)", and a possessive ending.
 *
 * @param name - The matched name.
 * @returns The surname as a citation would give it.
 */
function cleanCitationName(name: string): string
{
    const words = name.split(/\s+/);

    while (words.length > 1 && leadingNonNames.has(words[0]))
    {
        words.shift();
    }

    return words.join(" ").replace(/['’]s$/u, "");
}

/**
 * Finds every narrative and parenthetical citation in a prose string: "Smith
 * (2000)", "Smith and colleagues (2000, p. 12)", "(Smith, 2000; Jones, 2001)".
 * A letter after a year is kept, so "Smith (2000a, 2000b)" gives two
 * citations, and a page after the year ("Imlay (1939a, p. 1738)") is not read
 * as one. Citations inside quotations count like any other, because the
 * record cites every work its prose names. An editorial correction in square
 * brackets is read through ("Sickman[n]" names Sickmann, "[Scarborough]"
 * Scarborough), and a personal communication is not a citation of a work.
 *
 * @param text - The prose.
 * @returns The citations found, without duplicates.
 */
export function findNarrativeCitations(text: string): Array<NarrativeCitation>
{
    const prose = text
        .replace(/(?<=\p{L})\[(\p{Ll}+)\]/gu, "$1")
        .replace(/\[(\p{Lu}[\p{L}'’-]*)\]/gu, "$1");
    const found = new Map<string, NarrativeCitation>();
    const add = (name: string, year: string, letter: string | null): void =>
    {
        const surname = cleanCitationName(name);

        if (!notCitationNames.has(surname) && !notCitationPattern.test(surname))
        {
            found.set(`${surname}|${year}${letter ?? ""}`, { surname, year, letter });
        }
    };

    for (const match of prose.matchAll(narrativeCitationPattern))
    {
        const [, name, partner, inside] = match;

        if (/personal\s+comm/i.test(inside))
        {
            continue;
        }

        const lead = notCitationNames.has(name) && partner ? partner : name;
        const years = inside.split(/\b(?:p|pp|fig|figs|pl|pls)\.\s/)[0];

        for (const yearMatch of years.matchAll(/(?<![\d.])(1[6-9]\d\d|20[0-3]\d)([a-z])?(?![\d\p{L}])/gu))
        {
            add(lead, yearMatch[1], yearMatch[2] ?? null);
        }
    }

    for (const group of prose.matchAll(parentheticalPattern))
    {
        for (const item of group[1].split(";"))
        {
            const match = parentheticalItemPattern.exec(item);

            if (match !== null)
            {
                add(notCitationNames.has(match[1]) && match[2] ? match[2] : match[1], match[3], match[4] ?? null);
            }
        }
    }

    return [...found.values()];
}

/**
 * Folds a surname or key stem so spellings of one name compare equal: accents,
 * hyphens, apostrophes and spaces dropped.
 *
 * @param text - The surname or key stem.
 * @returns The folded letters.
 */
function foldSurname(text: string): string
{
    return foldLetters(text).replace(/[^a-z]/g, "");
}

/**
 * Tells whether a reference id is the work a citation names: the id's
 * surname stem matches the citation's surname, or any one of its words (so
 * "Díez Díaz" matches `díezdíaz` and "Gradziński, Kielan-Jaworowska" matches
 * `gradziński`), and the year matches the entry's year or the key's. A
 * citation that gives a letter after the key's year names that key's letter
 * only; one matched through the entry's year, where the key was dated
 * differently, is not held to the key's letter. A citation also matches any
 * of the entry's `also_cited_as` forms, each form's missing author or year
 * taken from the key's.
 *
 * @param citation - The citation.
 * @param id - The reference id.
 * @param entry - The store entry, when the store holds the id.
 * @returns True when the id can be the cited work.
 */
export function isCitationOfId(citation: NarrativeCitation, id: string, entry: Reference | undefined): boolean
{
    const keyMatch = /^(.*?)(\d{4})([a-z])$/u.exec(id);

    if (keyMatch === null)
    {
        return false;
    }

    const words = [citation.surname, ...citation.surname.split(/[\s,]+/)].map(foldSurname);

    /**
     * Tells whether the citation's surname names an author stem.
     *
     * @param stem - The folded surname to look for.
     * @returns True when one of the citation's words is that surname.
     */
    const isStemNamed = (stem: string): boolean => words.some((word) => word.length > 1 && (stem === word || (word.length >= 4 && stem.endsWith(word))));

    const keyStem = foldSurname(keyMatch[1]);
    const storeYear = entry?.year === undefined ? null : String(entry.year);

    if (citation.year === keyMatch[2] || citation.year === storeYear)
    {
        const letterFits = citation.letter === null || citation.year !== keyMatch[2] || citation.letter === keyMatch[3];

        if (letterFits && isStemNamed(keyStem))
        {
            return true;
        }
    }

    return (entry?.also_cited_as ?? []).some((form) =>
    {
        const formYear = form.year === undefined ? null : String(form.year);
        const yearFits = formYear === null ? citation.year === keyMatch[2] || citation.year === storeYear : citation.year === formYear;

        return yearFits && isStemNamed(form.author === undefined ? keyStem : foldSurname(form.author));
    });
}

/**
 * Folds text for comparing two spellings of one string: accents dropped,
 * lowercased, and everything but letters and digits removed.
 *
 * @param text - The text to fold.
 * @returns The folded text.
 */
function foldForComparison(text: string): string
{
    return foldLetters(text).replace(/[^a-z0-9]/g, "");
}

/**
 * Builds the key that identifies the work a store entry describes, so two
 * entries for one work can be found whatever year or venue spelling each
 * carries. The key is the title, without any bracketed translation, folded and
 * cut to its first 60 characters, with the volume and the pages or article
 * number. An entry with no pages or article number is identified by its title,
 * volume and venue (journal, book or publisher) instead.
 *
 * @param entry - The store entry.
 * @returns The identity key, or null when the title is too short to identify
 *     a work.
 */
export function buildReferenceIdentity(entry: Reference): string | null
{
    const title = foldForComparison((entry.title ?? "").replace(/\[.*?\]/g, "")).slice(0, 60);

    if (title.length <= 15)
    {
        return null;
    }

    const volume = foldForComparison(String(entry.volume ?? ""));
    const locator = foldForComparison(String(entry.pages ?? entry.article_number ?? ""));

    if (locator.length > 0)
    {
        return `${title}|${volume}|${locator}`;
    }

    const venue = foldForComparison(entry.journal ?? entry.book ?? entry.publisher ?? "").slice(0, 40);

    return `${title}|${volume}||${venue}`;
}

/**
 * Formats one store entry as a line of a research note's References section.
 *
 * @param entry - The store reference.
 * @returns The Markdown list item, without a trailing newline.
 */
export function formatResearchReference(entry: Reference): string
{
    const title = (entry.title ?? "").replace(/\s+/g, " ").trim().replace(/\.$/, "");
    const parts = [`- \`${entry.id}\`: ${entry.authors ?? ""} (${entry.year ?? "n.d."}). ${title}.`];

    if (entry.journal)
    {
        const volume = entry.volume ? ` ${entry.volume}${entry.issue ? `(${entry.issue})` : ""}` : "";
        const locator = entry.pages ?? entry.article_number;

        parts.push(`*${entry.journal}*${volume}${locator ? `: ${locator}` : ""}.`);
    }
    else if (entry.book)
    {
        parts.push(`In *${entry.book}*${entry.pages ? `, pp. ${entry.pages}` : ""}.`);
    }
    else if (entry.school)
    {
        parts.push(`${entry.thesis ? `${entry.thesis[0].toUpperCase()}${entry.thesis.slice(1)} thesis` : "Thesis"}, ${entry.school}.`);
    }

    if (entry.publisher && !entry.journal)
    {
        parts.push(`${entry.publisher}.`);
    }

    if (entry.doi)
    {
        parts.push(`doi:${entry.doi}`);
    }

    return parts.join(" ");
}

/**
 * Returns a store lookup that reads `references/<bucket>/<id>.yml` on each
 * call, for a caller that has not loaded the store.
 *
 * @param dataRoot - Repository root containing the `references/` directory.
 * @returns A function from a reference id to its store entry, or undefined
 *     when the store has no file for that id.
 */
export function createStoreFileLookup(dataRoot: string): (id: string) => Reference | undefined
{
    return (id) =>
    {
        const filePath = resolveStoreReferencePath(dataRoot, id);

        return fs.existsSync(filePath) ? parseYaml<Reference>(filePath) : undefined;
    };
}

/**
 * Builds one reference section of a research note from the store: one line
 * per id, in the order given.
 *
 * @param lookup - Resolves a reference id to its store entry.
 * @param ids - The ids to list.
 * @param heading - The section heading, without its `## ` prefix.
 * @returns The section text, or null when there are no ids. Ids with no
 *     store entry are returned in `missing` and omitted from the section.
 */
export function buildResearchReferences(
    lookup: (id: string) => Reference | undefined,
    ids: Array<string>,
    heading = "References"): { section: string | null; missing: Array<string> }
{
    const lines = new Array<string>();
    const missing = new Array<string>();

    for (const id of ids)
    {
        const entry = lookup(id);

        if (entry !== undefined)
        {
            lines.push(formatResearchReference(entry));
        }
        else
        {
            missing.push(id);
        }
    }

    return { section: lines.length > 0 ? `## ${heading}\n\n${lines.join("\n")}\n` : null, missing };
}

/**
 * Builds everything after a research note's body: the References section
 * for the ids the body cites, then the Other references section for works
 * the note names in prose without citing them by id. An Other references id
 * that the body also cites is dropped from that section, since it is
 * already listed under References.
 *
 * @param lookup - Resolves a reference id to its store entry.
 * @param body - The note's body.
 * @param otherIds - The ids the note lists under Other references.
 * @returns The sections joined, or null when there is neither; ids with no
 *     store entry; and Other references ids the body also cites.
 */
export function buildResearchTail(
    lookup: (id: string) => Reference | undefined,
    body: string,
    otherIds: Array<string>): { tail: string | null; missing: Array<string>; duplicates: Array<string> }
{
    const citedIds = extractResearchCitedIds(body);
    const duplicates = otherIds.filter((id) => citedIds.includes(id));
    const uncitedIds = [...new Set(otherIds.filter((id) => !citedIds.includes(id)))];
    const references = buildResearchReferences(lookup, citedIds);
    const others = buildResearchReferences(lookup, uncitedIds, "Other references");
    const sections = [references.section, others.section].filter((section): section is string => section !== null);

    return {
        tail: sections.length > 0 ? sections.join("\n") : null,
        missing: [...references.missing, ...others.missing],
        duplicates,
    };
}

/**
 * The stratigraphy registry as loaded from `stratigraphy/`: each unit by name,
 * the file it came from, a name-or-variant index, each unit's nested beds,
 * every entry with the label a finding reports it by, and the layout problems
 * met while loading.
 */
export type StratigraphyRegistry = {
    /**
     * Each unit by name.
     */
    units: Record<string, StratigraphicUnit>;

    /**
     * The file each unit was read from, by name.
     */
    files: Map<string, string>;

    /**
     * Unit name for each name or variant.
     */
    unitByName: Map<string, string>;

    /**
     * Each unit's nested beds, by bed name or variant.
     */
    bedsByParent: Map<string, Map<string, StratigraphicBed>>;

    /**
     * Every unit and nested bed, with the label a finding reports it by and its file.
     */
    entries: Array<{ label: string; entry: StratigraphicUnit | StratigraphicBed; filePath: string }>;

    /**
     * File and message for each layout problem met while loading.
     */
    layoutProblems: Array<[string, string]>;
};

/**
 * Filename stem for a unit, mirroring the name-to-file rule the registry uses.
 * Letters keep their diacritics, as the reference store's keys do, and every
 * run of other characters becomes a single hyphen: `Argiles et Grès à
 * Reptiles` files as `argiles-et-grès-à-reptiles` and `Öösh` as `öösh`. The
 * directory letter folds separately, through `findReferenceBucket`, so `Öösh`
 * still lives under `o/`.
 *
 * @param unitName - The unit's name as the entry spells it.
 * @returns The expected filename stem, without the extension.
 */
export function buildStratigraphySlug(unitName: string): string
{
    return unitName
        .normalize("NFC")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "");
}

/**
 * Loads the stratigraphy registry. A unit without a name, or one defined twice,
 * is left out and reported in `layoutProblems`, as are a file in the wrong
 * place and a malformed bed.
 *
 * @param dataRoot - Repository root containing `stratigraphy/`.
 * @param parse - Parses one unit file; validate passes a parser that also
 *     records the document for its later checks.
 * @returns The loaded registry.
 */
export function loadStratigraphyRegistry(
    dataRoot: string,
    parse: (filePath: string) => unknown = parseYaml): StratigraphyRegistry
{
    const stratigraphyDirectory = path.join(dataRoot, "stratigraphy");
    const stratigraphy: Record<string, StratigraphicUnit> = {};
    const stratigraphyFiles = new Map<string, string>();
    const stratigraphyLayout: Array<[string, string]> = [];

    /**
     * The file a unit was read from.
     *
     * @param unitName - The unit's name.
     * @returns Its file path, falling back to the registry directory.
     */
    const findUnitFile = (unitName: string): string => stratigraphyFiles.get(unitName) ?? stratigraphyDirectory;

    for (const filePath of findYamlFiles(stratigraphyDirectory))
    {
        const unit = parse(filePath) as StratigraphicUnit | null;
        const unitName = unit?.name;

        if (!unitName)
        {
            stratigraphyLayout.push([filePath, "entry has no 'name'; the name is the unit's identity and the filename is derived from it"]);
            continue;
        }
        else if (stratigraphyFiles.has(unitName))
        {
            stratigraphyLayout.push([filePath, `unit '${unitName}' is also defined in ${path.relative(dataRoot, stratigraphyFiles.get(unitName) ?? "")}`]);
            continue;
        }

        const expected = path.join(stratigraphyDirectory, findReferenceBucket(unitName), `${buildStratigraphySlug(unitName)}.yml`);

        if (filePath !== expected)
        {
            stratigraphyLayout.push([filePath, `unit '${unitName}' belongs in ${path.relative(dataRoot, expected)}`]);
        }

        stratigraphy[unitName] = unit as StratigraphicUnit;
        stratigraphyFiles.set(unitName, filePath);
    }

    const unitByName = new Map<string, string>();

    for (const [unitName, unit] of Object.entries(stratigraphy))
    {
        unitByName.set(unitName, unitName);

        for (const variant of unit?.variants ?? [])
        {
            // A headword always wins: a variant of one unit may be another unit's
            // own name, and the entry that owns the name is the right answer.
            if (!unitByName.has(variant))
            {
                unitByName.set(variant, unitName);
            }
        }
    }

    // Beds live inside the entry of their nearest containing unit, so a bed is
    // identified by that unit plus its own name or variant. "83" means a bed of the
    // Süntel's Langenberg section and nothing else; another section's bed 83 would
    // be a different bed under a different parent.
    const bedsByParent = new Map<string, Map<string, StratigraphicBed>>();

    // Every entry the per-entry checks read, nested beds included, each with the
    // label a finding reports it by.
    const registryEntries: Array<{ label: string; entry: StratigraphicUnit | StratigraphicBed; filePath: string }> = [];

    for (const [unitName, unit] of Object.entries(stratigraphy))
    {
        registryEntries.push({ label: unitName, entry: unit, filePath: findUnitFile(unitName) });

        const beds = new Map<string, StratigraphicBed>();

        for (const bed of unit?.beds ?? [])
        {
            const bedName = bed?.name;

            if (!bedName)
            {
                stratigraphyLayout.push([findUnitFile(unitName), `unit '${unitName}': a bed has no 'name'`]);
                continue;
            }
            else if (beds.has(bedName))
            {
                stratigraphyLayout.push([findUnitFile(unitName), `unit '${unitName}': bed '${bedName}' is listed twice, or shares its name with another bed's variant`]);
                continue;
            }

            for (const field of ["rank", "parent", "beds"])
            {
                if (field in (bed as Record<string, unknown>))
                {
                    stratigraphyLayout.push([findUnitFile(unitName), `unit '${unitName}': bed '${bedName}' carries '${field}', which the containing entry already implies`]);
                }
            }

            beds.set(bedName, bed);

            for (const variant of bed.variants ?? [])
            {
                if (!beds.has(variant))
                {
                    beds.set(variant, bed);
                }
            }

            registryEntries.push({ label: `${unitName} › ${bedName}`, entry: bed, filePath: findUnitFile(unitName) });
        }

        if (beds.size > 0)
        {
            bedsByParent.set(unitName, beds);
        }

        // A bed with a containing unit is stored in that unit. The one standing
        // file is a bed no source places in anything larger.
        if (unit?.rank === "bed" && typeof unit.parent === "string")
        {
            stratigraphyLayout.push([findUnitFile(unitName), `bed '${unitName}' has a parent; move it into the 'beds' of '${unit.parent}' and delete this file`]);
        }
    }

    return {
        units: stratigraphy,
        files: stratigraphyFiles,
        unitByName,
        bedsByParent,
        entries: registryEntries,
        layoutProblems: stratigraphyLayout,
    };
}

/**
 * Determines whether a value counts as "present" (non-null, non-empty).
 *
 * @param value - Candidate value from a parsed YAML document.
 * @returns True when the value is populated.
 */
export function isPopulated(value: unknown): boolean
{
    if (value === undefined || value === null)
    {
        return false;
    }
    else if (typeof value === "string")
    {
        return value.trim().length > 0;
    }
    else if (Array.isArray(value))
    {
        return value.length > 0;
    }
    else if (typeof value === "object")
    {
        return Object.keys(value as Record<string, unknown>).length > 0;
    }

    return true;
}

/**
 * Picks the representative species for a genus: the type species when one
 * is marked, otherwise the first listed species.
 *
 * @param genus - Parsed genus YAML document.
 * @returns The representative species, or null when the genus has none.
 */
export function pickRepresentativeSpecies(genus: GenusData): Species | null
{
    if (!Array.isArray(genus.species) || genus.species.length === 0)
    {
        return null;
    }

    const typeSpecies = genus.species.find((entry) => entry?.type_species === true);
    return typeSpecies ?? genus.species[0];
}

/**
 * Loads `schema.yml`, the controlled vocabularies and the stage table.
 *
 * @param dataRoot - Repository root holding `schema.yml`.
 * @returns The parsed schema.
 */
export function loadSchema(dataRoot: string): Schema
{
    return parseYaml<Schema>(path.join(dataRoot, "schema.yml"));
}

/**
 * The age a species' locality is reconstructed at: the midpoint of its age
 * range. The range is the record's own `from_ma`/`to_ma` where it states
 * them, else the span of its stages, else the span of its epochs, read
 * against the stage table.
 *
 * @param period - The species' period block.
 * @param stages - The schema's stage table.
 * @returns The midpoint in millions of years, rounded to 0.000001 (one
 * year), or undefined when nothing in the record resolves to an age.
 */
export function computeMidpointAge(period: Period | undefined, stages: Record<string, StageInfo>): number | undefined
{
    const stageNames = period?.stage ?? [ ];
    const epochNames = new Set(period?.name ?? [ ]);
    let spanned = stageNames
        .map((stageName) => stages[stageName])
        .filter((info): info is StageInfo => info !== undefined);

    if (spanned.length === 0)
    {
        spanned = Object.values(stages).filter((info) => epochNames.has(info.period));
    }

    const fromMa = period?.from_ma ?? (spanned.length > 0 ? Math.max(...spanned.map((info) => info.from_ma)) : undefined);
    const toMa = period?.to_ma ?? (spanned.length > 0 ? Math.min(...spanned.map((info) => info.to_ma)) : undefined);

    if (fromMa === undefined || toMa === undefined)
    {
        return undefined;
    }

    // To the year: enough to clear the noise averaging leaves (148.95000000000002)
    // without coarsening a recent age, and never small enough for JSON to
    // write it in exponent form.
    return Math.round(((fromMa + toMa) / 2) * 1e6) / 1e6;
}

/**
 * Orders stages oldest first by their base age, and gives each its place in
 * that order, so a list of stages can be checked for order and gaps or a range
 * expanded to the stages it spans.
 *
 * @param stages - The schema's stage table.
 * @returns The stage names oldest first, and each name's position.
 */
export function orderStages(stages: Record<string, StageInfo>): { order: Array<string>; position: Map<string, number> }
{
    const order = Object.entries(stages)
        .sort(([, first], [, second]) => second.from_ma - first.from_ma)
        .map(([stageName]) => stageName);

    return { order, position: new Map(order.map((stageName, index) => [stageName, index])) };
}

/**
 * One label an institution registry entry answers to.
 */
export type InstitutionLabel = {
    /**
     * The label as the registry writes it.
     */
    label: string;

    /**
     * The registry code the label belongs to.
     */
    code: string;

    /**
     * Which field the label comes from. A `stem` is a code's part before its
     * first hyphen, for codes that carry a country or city suffix (`MOR-US`).
     */
    kind: "code" | "stem" | "name" | "alias" | "collection";
};

/**
 * Lists every label each registry entry answers to, entry by entry: its code,
 * the code's bare stem when it has a suffix, its name, its aliases and its
 * collection codes. Each resolver keeps the kinds it wants and normalizes the
 * labels its own way.
 *
 * @param registry - The parsed institutions.yaml.
 * @returns The labels, in registry order.
 */
export function listInstitutionLabels(registry: Record<string, InstitutionEntry>): Array<InstitutionLabel>
{
    const labels = new Array<InstitutionLabel>();

    for (const [code, entry] of Object.entries(registry))
    {
        labels.push({ label: code, code, kind: "code" });

        const stem = code.split("-")[0];

        if (stem !== code)
        {
            labels.push({ label: stem, code, kind: "stem" });
        }

        if (entry?.name)
        {
            labels.push({ label: entry.name, code, kind: "name" });
        }

        for (const alias of entry?.aliases ?? [])
        {
            labels.push({ label: String(alias), code, kind: "alias" });
        }

        for (const collection of entry?.collections ?? [])
        {
            labels.push({ label: String(collection), code, kind: "collection" });
        }
    }

    return labels;
}
