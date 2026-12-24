// Open Paleo — Shared Type Definitions
// Property names use snake_case to match the YAML file keys.

/**
 * An institution entry in the registry, keyed by canonical abbreviation.
 */
export type InstitutionEntry = {
    /**
     * Full English name of the institution.
     */
    name: string;

    /**
     * Geographic location of the institution.
     */
    location?: {
        /**
         * ISO 3166-1 alpha-2 country code.
         */
        country?: string;

        /**
         * City where the institution is located.
         */
        city?: string;
    };

    /**
     * Alternative abbreviation codes for the SAME body — superseded institution
     * codes (BMNH for NHMUK) and spelling variants. Append-only: a code nothing
     * currently uses is exactly the one earning its keep, by resolving a form
     * that appears only in the literature.
     */
    aliases?: Array<string>;

    /**
     * Codes of collections curated separately WITHIN this institution, as they
     * appear at the head of a catalog number — "ISIR" for the Indian
     * Statistical Institute's fossil reptile collection, "MCF-PVPH" for
     * Plaza Huincul's vertebrate palaeontology collection. Distinct from
     * `aliases`, which name the institution itself; a collection code names a
     * part of it. Both resolve to this entry.
     */
    collections?: Array<string>;
};

/**
 * Type-specimen information for a species: the holotype, or a syntype,
 * lectotype, or neotype series — see `specimen_type`.
 */
/**
 * One step in a specimen's identifier history. A specimen that moved twice is
 * recorded as two entries (A to B, then B to C), so neither end is called
 * "current" — that would be false of the earlier hop.
 *
 * An entry whose `reason` is "miscited" is not a step. It pairs a number the
 * literature prints for the specimen, which the specimen never carried, with
 * the number it does carry, so the cited number can be looked up.
 *
 * A prefix changing because the institution was recoded (BMNH to NHMUK) is NOT
 * recorded here. That resolves through the aliases in `institutions.yaml`,
 * which are append-only for exactly this reason.
 */
export type FormerId = {
    /**
     * The catalog number before the change. On a "miscited" entry, the number
     * as cited, in the house form.
     */
    from_id: string;

    /**
     * The catalog number after the change. On the last hop, and on every
     * "miscited" entry, this must be one of the block's own `specimen_id`
     * values.
     */
    to_id: string;

    /**
     * Institution holding the specimen before the change, as a key in
     * institutions.yaml. Present only when `reason` is "rehoused".
     */
    from_institution?: string;

    /**
     * Institution holding the specimen after the change, as a key in
     * institutions.yaml. Present only when `reason` is "rehoused"; on the last
     * hop it must match the block's own `institution`.
     */
    to_institution?: string;

    /**
     * Why the number changed, or "miscited" for a number in print that was
     * never the specimen's. Allowed values come from `schema.yml` under
     * `former_id_reasons` ("renumbered", "rehoused", "miscited").
     */
    reason: string;

    /**
     * Reference id of the work documenting the change — not the works that
     * merely used the old number, which are unbounded. On a "miscited" entry,
     * the work that documents the right number. Absent when no publication
     * documents it, as when a photograph of the specimen settled it.
     */
    source?: string;

    /**
     * Why the change happened, when that is itself of interest. Usually absent.
     */
    notes?: string;
};

export type TypeSpecimen = {
    /**
     * Catalog numbers comprising the type material (e.g. ["FMNH PR 2081"]).
     * Always an array with at least one element; consumers never branch on
     * string-vs-array. For holotype/lectotype/neotype this is usually a
     * single entry but may hold multiple when one individual was cataloged
     * across a numbered range (each element accessioned separately). For
     * syntype series it holds all members.
     */
    specimen_id?: Array<string>;

    /**
     * Informal name the type specimen is known by (e.g. "Happy" for the
     * Haplocanthosaurus delfsi holotype). The type specimen never doubles as a
     * notable specimen, so its nickname lives here; the source is cited in the
     * genus references with a note.
     */
    nickname?: string;

    /**
     * Primary nomenclatural type category. Required whenever this block is
     * present. Allowed values come from `schema.yml` under `specimen_types`
     * ("holotype", "syntype", "lectotype", "neotype", "unknown").
     */
    specimen_type?: string;

    /**
     * Institution or collection housing the specimen (e.g. "Field Museum").
     */
    institution?: string;

    /**
     * Anatomical material preserved in the type specimen(s) (e.g. "Nearly complete skeleton").
     */
    material?: string;

    /**
     * Physical state of the specimen when it is no longer intact at the recorded
     * institution. Absence implies the specimen is presumed intact. Allowed values
     * come from `schema.yml` under `holotype_status` (e.g. "destroyed", "lost",
     * "unknown"). When set, `institution` should record the last-known repository.
     */
    status?: string;

    /**
     * Completeness level of the type specimen as preserved. Allowed values
     * come from `schema.yml` under `completeness` ("complete", "partial",
     * "fragmentary"). Distinct from `Species.completeness`, which aggregates
     * holotype plus referred material.
     */
    completeness?: string;

    /**
     * Numbers this specimen was cataloged under before its current one, most
     * recent change last. See `FormerId`.
     */
    former_ids?: Array<FormerId>;

    /**
     * Free-text curatorial notes about the type specimen that do not fit the
     * structured fields above. Use for nuance the `status` enum cannot capture
     * (e.g. partial destruction, surviving casts, neotype designation history,
     * field-designation history).
     */
    notes?: string;
};

/**
 * A curated highlight of NON-type material for a genus — a famous,
 * most-complete, or otherwise scientifically or culturally significant
 * specimen. This is a hand-picked highlights list, not an exhaustive record
 * of referred material. The type specimen itself lives in `Species.type_specimen`,
 * never here.
 */
export type NotableSpecimen = {
    /**
     * Informal name the specimen is known by (e.g. "Sue", "Stan", "Big Al").
     */
    nickname?: string;

    /**
     * Catalog number(s) of the specimen, one per array element (never a
     * compressed "X to Y" range). Optional — a specimen may be known only by
     * nickname.
     */
    specimen_id?: Array<string>;

    /**
     * Institution or collection housing the specimen, as a key in
     * institutions.yaml. Required when `specimen_id` is present unless `status`
     * records the specimen as lost/destroyed/uncataloged; when set on a
     * no-longer-intact specimen it records the last-known repository.
     */
    institution?: string;

    /**
     * Physical state when the specimen is no longer intact at the recorded
     * institution. Allowed values come from `schema.yml` under `holotype_status`
     * ("destroyed", "lost", "uncataloged", "unknown").
     */
    status?: string;

    /**
     * Species the specimen is referred to (a binomial matching a `Species.name`
     * in this genus). Optional — omit when the referral is uncertain.
     */
    species?: string;

    /**
     * Why the specimen is notable, from `schema.yml` under
     * `specimen_categories` (e.g. "most-complete", "exceptional-preservation").
     */
    category?: string;

    /**
     * Required free-text explanation of why this specimen matters. Plain text,
     * American English, no markup. The per-specimen reason lives here, not on
     * the cited reference's notes.
     */
    significance: string;

    /**
     * Discovery details, when known. Both sub-fields are optional — a specimen
     * may be notable without a recorded discovery date or discoverer.
     */
    discovered?: {
        /**
         * Year the specimen was discovered.
         */
        year?: number;

        /**
         * Person or team credited with the discovery.
         */
        by?: string;
    };

    /**
     * Reference IDs (resolved against the reference store) of the paper(s) describing or
     * referring the specimen. Pointers only. A specimen may be documented by
     * more than one paper (e.g. one describing the skeleton, another a notable
     * feature).
     */
    references?: Array<string>;

    /**
     * Numbers this specimen was cataloged under before its current one, most
     * recent change last. See `FormerId`.
     */
    former_ids?: Array<FormerId>;
};

/**
 * Geological time period and stage for a species occurrence.
 */
export type Period = {
    /**
     * Broad geological period name(s) (e.g. ["Late Cretaceous"]).
     * Multiple values indicate the taxon spans more than one period.
     */
    name?: Array<string>;

    /**
     * Geological stage(s) within the period (e.g. ["Maastrichtian"]).
     * Multiple values indicate the taxon spans more than one stage.
     */
    stage?: Array<string>;

    /**
     * Start of the date range in millions of years ago. Must be >= to_ma.
     */
    from_ma?: number;

    /**
     * End of the date range in millions of years ago. Must be <= from_ma.
     */
    to_ma?: number;

    /**
     * How the stages relate to the unit the record names.
     *
     * - `unit`: no age finer than the containing lithostratigraphic unit has
     *   been published, so the stages are that unit's range rather than a
     *   determination for this taxon.
     * - `reworked`: the type specimen was reworked from older beds, so the
     *   stages are the age of those beds and fall outside the unit it was
     *   found in.
     * - `horizon`: which bed yielded the type specimen is uncertain, so the
     *   stages cover every candidate bed and reach outside the named unit.
     *
     * `reworked` and `horizon` are the only ways a record's stages may fall
     * outside its unit's, and each needs the location notes to say why.
     * Absent means the age is finer than the unit, or has not been checked --
     * the two are deliberately not distinguished, since only a reading of the
     * literature can tell them apart.
     */
    resolution?: string;
};

/**
 * Geographic discovery location for a species.
 */
export type Location = {
    /**
     * Country where the specimen was found.
     */
    country?: string;

    /**
     * State, province, or administrative region. In the source YAML this is
     * an ISO 3166-2 subdivision code (a key of regions.yaml); the build
     * replaces it with the English subdivision name and moves the code to
     * `region_code`.
     */
    region?: string;

    /**
     * ISO 3166-2 subdivision code. Build-derived: present in the output only,
     * never written in the source YAML.
     */
    region_code?: string;

    /**
     * Specific locality or site name.
     */
    locality?: string;

    /**
     * Lithostratigraphic group (or supergroup/subgroup) containing the
     * occurrence. Populated when the group is the finest unit anyone has
     * published for it, in which case `formation` is absent -- recording
     * `formation: "Yezo Group"` instead claims a formation exists. May also
     * carry context alongside a known formation.
     *
     * Rank words are not part of the value: `group: Yezo`, matching
     * `formation: Morrison` rather than "Morrison Formation". Ranks resolve
     * through the stratigraphic registry.
     */
    group?: string;

    /**
     * Geological formation from which the specimen was recovered.
     */
    formation?: string;

    /**
     * Stratigraphic member within the formation, when the source resolves the
     * occurrence to that finer level. Holds the member's NAME only: an
     * informal upper/lower division goes in `part`, so that every occurrence
     * in one member shares a value regardless of where in it they sit.
     */
    member?: string;

    /**
     * Named bed within the member, the finest rank of the lithostratigraphic
     * hierarchy (group, formation, member, bed). Published bed names only --
     * an individual paper's private lettering for informal units means
     * nothing without that paper in hand. Resolved among the `beds` of the
     * record's member, or of its formation or group where no member is named.
     */
    bed?: string;

    /**
     * Informal position within the finest unit named above: "upper", "lower",
     * "middle", or an ordinal such as "second". Lowercase, because an informal
     * division is not a formally erected name. Keeping it out of `member` lets
     * a record say `upper part of the Yellow Cat Member` without the position
     * becoming part of the member's name.
     */
    part?: string;

    /**
     * Which of `bed`, `member` or `formation` the `part` qualifies -- always
     * the finest of them the record populates. Build-derived: present in the
     * output only, never written in the source YAML.
     */
    part_of?: string;

    /**
     * Geographic coordinates as [latitude, longitude] in decimal degrees.
     */
    coordinates?: [number, number];

    /**
     * Where the locality lay at the species' age, reconstructed with a plate
     * model. Build-derived: present in the output only, never written in the
     * source YAML.
     */
    paleocoordinates?: Paleocoordinates;

    /**
     * Why the fields above are what they are, where a reader would otherwise
     * take them for a recorded observation. Reserved for provenance caveats:
     * material that was not collected in situ, a locality reconstructed after
     * the fact, a horizon the collector never wrote down. Not a general
     * comment field -- what the taxon is and where it sits belong in
     * `description` and `dispute`.
     */
    notes?: string;
};

/**
 * A locality's position at the species' age, reconstructed from its
 * present-day position with a plate model.
 */
export type Paleocoordinates = {
    /**
     * Reconstructed latitude in decimal degrees.
     */
    latitude: number;

    /**
     * Reconstructed longitude in decimal degrees.
     */
    longitude: number;

    /**
     * Present-day latitude that was reconstructed: the record's coordinates,
     * or the center of its region or country when `approximate`.
     */
    latitude_present: number;

    /**
     * Present-day longitude that was reconstructed.
     */
    longitude_present: number;

    /**
     * The age reconstructed at, in millions of years: the midpoint of the
     * species' age range.
     */
    age_ma: number;

    /**
     * The plate model used, as named in `_metadata.paleogeography`.
     */
    model: string;

    /**
     * The plate the model assigns the present-day point to. Meaningful only
     * within `model`.
     */
    model_plate_id: number;

    /**
     * True when the present-day point is the center of the record's region or
     * country rather than coordinates a source prints for the site.
     */
    approximate: boolean;
};

/**
 * A numeric range with minimum and maximum bounds.
 * When the value is a single known estimate, min and max are equal.
 */
export type SizeRange = {
    /**
     * Lower bound.
     */
    min: number;

    /**
     * Upper bound; equal to min for a single estimate.
     */
    max: number;
};

/**
 * Physical size measurements for a species.
 * Each measurement is a range with min/max bounds.
 */
export type Size = {
    /**
     * Total body length in meters.
     */
    length_m?: SizeRange;

    /**
     * Body mass in kilograms.
     */
    weight_kg?: SizeRange;

    /**
     * Height at the hip in meters.
     */
    hip_height_m?: SizeRange;

    /**
     * Skull length in meters.
     */
    skull_length_m?: SizeRange;
};

/**
 * A taxonomic synonym — a name that refers to the same taxon under a different designation.
 */
export type Synonym = {
    /**
     * The synonymized name (genus or binomial).
     */
    name: string;

    /**
     * The type of synonymy from the controlled vocabulary in schema.yml.
     */
    type: string;

    /**
     * A concise explanation of why this name is a synonym.
     */
    reason?: string;
};

/**
 * A species within a genus, including taxonomy, discovery, and physical data.
 */
export type Species = {
    /**
     * Binomial species epithet (e.g. "S. rex").
     */
    name?: string;

    /**
     * Taxonomic status from the controlled vocabulary in schema.yml.
     */
    status?: string;

    /**
     * Whether this is the type species for the genus. Exactly one per genus.
     */
    type_species?: boolean;

    /**
     * Fossil completeness level for the species as a whole, aggregating the
     * holotype and any referred material. Use `TypeSpecimen.completeness` for the
     * type specimen alone. Allowed values come from `schema.yml` under
     * `completeness` ("complete", "partial", "fragmentary").
     */
    completeness?: string;

    /**
     * Origin and meaning of the species name.
     */
    etymology?: string;

    /**
     * Pronunciation guide for the specific epithet alone ("rex", not
     * "Tyrannosaurus rex"); the genus carries its own.
     */
    pronunciation?: Pronunciation;

    /**
     * Type-specimen (holotype/syntype/lectotype/neotype) information.
     */
    type_specimen?: TypeSpecimen;

    /**
     * Geological time period and stage.
     */
    period?: Period;

    /**
     * Geographic discovery location.
     */
    location?: Location;

    /**
     * Physical size measurements.
     */
    size?: Size;

    /**
     * Year the species was described. DERIVED during build from the
     * `erected_in` reference — it must NOT appear in source YAML (enforced by
     * the Species authority validation check).
     */
    described?: number;

    /**
     * Author(s) of the species. DERIVED during build from the `erected_in`
     * reference — it must NOT appear in source YAML (enforced by the Species
     * authority validation check).
     */
    authors?: string;

    /**
     * Prose description of the species.
     */
    description?: string;

    /**
     * Names that are synonyms of this species.
     */
    synonyms?: Array<Synonym>;

    /**
     * Technical anatomical features that distinguish this species from
     * other species within the same genus. When the type species is the
     * only diagnosable one, the genus carries the diagnosis and the species
     * has none. In a genus with several, any of them may have its own, the
     * type species included. When absent, nothing is recorded beyond the
     * genus's diagnosis. The rules are in `rules/taxa.md`, "Genus or
     * species".
     */
    diagnostic_features?: Array<string>;

    /**
     * Reference ID (resolved against the reference store) of the paper that
     * named the species: the species authority under the ICZN, which stays
     * with the species when it moves to another genus. The species author
     * and year are derived from this reference.
     */
    erected_in?: string;

    /**
     * The binomial as first published, when the species was named in another
     * genus (`Struthiomimus brevetertius` for `Dromiceiomimus brevitertius`).
     * Its presence marks the species authority as one that is cited in
     * parentheses.
     */
    erected_as?: string;

    /**
     * Reference ID (resolved against the reference store) of a paper, later
     * than `erected_in`, that redescribes the type material or gives the
     * species an updated diagnosis. The holotype material and diagnosis are
     * then drawn from it; when omitted, they are drawn from `erected_in`.
     */
    described_in?: string;
};

/**
 * External appearance and integument information for a genus.
 */
export type Appearance = {
    /**
     * Body covering type from the controlled vocabulary in schema.yml.
     */
    integument?: string;

    /**
     * Nature of the evidence for the integument (e.g. "direct", "phylogenetic inference").
     */
    evidence?: string;

    /**
     * Notable appearance features (e.g. "cranial crest", "tail club").
     */
    features?: Array<string>;
};

/**
 * An ICZN case affecting a genus's nomenclature (e.g. an application for a
 * plenary-power designation of the type species), whether or not the
 * Commission ruled on it. Genus-scoped.
 */
export type IcznCase = {
    /**
     * The kind of action sought or ruled on, from schema.yml
     * `iczn_case_types` (e.g. "type-species", "name-conservation").
     */
    type?: string;

    /**
     * Where the case stands, from schema.yml `iczn_case_statuses`
     * ("opinion", "open", "closed", "withdrawn").
     */
    status?: string;

    /**
     * The Commission's case number (e.g. "3795").
     */
    case?: string;

    /**
     * Reference ID (resolved against the reference store) of the published
     * Opinion that ruled on the case. Present only when `status` is
     * "opinion".
     */
    ruling?: string;

    /**
     * Reference ID (resolved against the reference store) of the Case / application that
     * petitioned for the ruling, when cited.
     */
    petition?: string;

    /**
     * Reference IDs (resolved against the reference store) of the Commission's
     * published notices about the case, such as its acknowledgement of
     * receipt and its notice of closure.
     */
    notices?: Array<string>;

    /**
     * Plain-text explanation of what the ruling did and why.
     */
    notes?: string;
};

/**
 * Cross-reference identifier linking to an external database.
 */
export type Identifier = {
    /**
     * Database or source name from the controlled vocabulary in schema.yml.
     */
    source?: string;

    /**
     * Identifier value within the source database.
     */
    id?: string;
};

/**
 * One form in which a work is cited: an author, a year or a title, any of which
 * may be left to the entry's own.
 */
export type CitedForm = {
    /**
     * The name the citation gives in place of the entry's first author.
     */
    author?: string;

    /**
     * The year the citation gives in place of the entry's own.
     */
    year?: number;

    /**
     * The title the citation gives in place of the entry's own, such as a
     * chapter's title on a volume's contents page.
     */
    title?: string;
};

/**
 * A published scientific reference backing taxonomic data. This is the
 * canonical store record — one per `references/<letter>/<key>.yml` file. The
 * bibliographic fields live here and nowhere else; per-occurrence commentary
 * lives on the in-file `ReferencePointer.notes`, not here.
 */
export type Reference = {
    /**
     * Short citation key used to link from described_in fields (e.g. "osborn1905a").
     * Equals the store filename basename.
     */
    id?: string;

    /**
     * Author list, typically "Surname, Initial; Surname, Initial" format.
     */
    authors?: string;

    /**
     * Year of publication.
     */
    year?: number;

    /**
     * Other forms in which works cite this one, each an author, a year or a
     * title that differs from the entry's own: a print year beside an online
     * year, a variant spelling, a second author named alone, a corporate name
     * for an edited work, or a contents-page title. A field left out of a form
     * falls back to the entry's own. Read by the citation check and written to
     * the built output.
     */
    also_cited_as?: Array<CitedForm>;

    /**
     * Title of the paper or chapter.
     */
    title?: string;

    /**
     * Journal name, if published in a journal.
     */
    journal?: string;

    /**
     * Book title, if published as a book chapter.
     */
    book?: string;

    /**
     * Series or monograph-series title, when the venue is part of a numbered
     * series (e.g. "Geophysical Monograph 41").
     */
    series?: string;

    /**
     * Degree the work was submitted for, when it is a thesis ("doctoral",
     * "masters", "habilitation", "dissertation-abstract"). A thesis carries
     * `school` and neither `journal` nor `book`.
     */
    thesis?: string;

    /**
     * Awarding institution of a thesis.
     */
    school?: string;

    /**
     * Publisher name, if applicable.
     */
    publisher?: string;

    /**
     * Volume number of the journal or series.
     */
    volume?: string;

    /**
     * Issue number within the volume.
     */
    issue?: string;

    /**
     * Page range (e.g. "1-65").
     */
    pages?: string;

    /**
     * Article number / e-locator used by journals that number articles instead
     * of paginating them (e.g. "e0143369", "101142").
     */
    article_number?: string;

    /**
     * Digital Object Identifier.
     */
    doi?: string;

    /**
     * International Standard Book Number.
     */
    isbn?: string;

    /**
     * URL for online access.
     */
    url?: string;

    /**
     * Additional notes about the reference. Present only on the built/inflated
     * output, where it is merged in from the citing file's `ReferencePointer`;
     * it is never stored in the `references/` store file itself.
     */
    notes?: string;
};

/**
 * An in-file citation: a pointer to a store reference by `id`, plus optional
 * context-specific commentary. This is what a genus/clade `references:` list
 * holds after normalization — the bibliographic fields are resolved from the
 * `references/<letter>/<id>.yml` store at build time.
 */
export type ReferencePointer = {
    /**
     * Citation key resolving to a `references/` store entry.
     */
    id?: string;

    /**
     * Context-specific commentary on why this paper is cited here. Local to
     * this citation; distinct from the shared bibliographic record.
     */
    notes?: string;
};

/**
 * Pronunciation guide for a genus name or a specific epithet, providing both
 * IPA (International Phonetic Alphabet) and informal phonetic notation.
 */
export type Pronunciation = {
    /**
     * IPA transcription (e.g. "/taɪˌrænəˈsɔːrəs/").
     */
    ipa?: string;

    /**
     * Informal phonetic spelling (e.g. "tie-RAN-oh-SOR-us").
     */
    phonetic?: string;
};

/**
 * Top-level data structure for a genus YAML file.
 */
export type GenusData = {
    /**
     * Genus name (must match the filename).
     */
    genus?: string;

    /**
     * Parent clade in tree.yml where this genus is placed.
     */
    parent?: string;

    /**
     * Qualifier on the `parent` placement, from the controlled vocabulary in
     * schema.yml (currently only "incertae sedis"). Omit when the placement is
     * confidently resolved; set to "incertae sedis" when the genus belongs
     * within `parent` but cannot be assigned to any of its subclades. The
     * narrative rationale belongs in `dispute`, not here.
     */
    placement?: string;

    /**
     * Origin and meaning of the genus name.
     */
    etymology?: string;

    /**
     * Pronunciation guide for the genus name.
     */
    pronunciation?: Pronunciation;

    /**
     * Context about the genus that no field holds (its naming history, how
     * it relates to other genera, notable preservation), written in our own
     * words. The build publishes it as `description`, after the summary it
     * writes from the record.
     */
    narrative?: string;

    /**
     * Brief account of any active scientific disagreement over the genus
     * (validity, synonymy, placement). Distinct from `description`, which the
     * build writes from the record's fields, while this field captures
     * the disputed status as a UI-renderable callout. Only set when the
     * taxon's status is contested in the literature.
     */
    dispute?: Dispute;

    /**
     * Dietary category from the controlled vocabulary in schema.yml.
     */
    diet?: string;

    /**
     * Locomotion type from the controlled vocabulary in schema.yml.
     */
    locomotion?: string;

    /**
     * Paleoenvironment(s) from the controlled vocabulary in schema.yml.
     */
    paleoenvironment?: Array<string>;

    /**
     * External appearance and integument data.
     */
    appearance?: Appearance;

    /**
     * Technical anatomical features that distinguish this genus, and that
     * hold for all its species as far as the papers show. When the type
     * species is the only diagnosable one, this is also its diagnosis. The
     * rules are in `rules/taxa.md`, "Genus or species".
     */
    diagnostic_features?: Array<string>;

    /**
     * Cross-references to external databases (e.g. PBDB, Wikipedia).
     */
    identifiers?: Array<Identifier>;

    /**
     * Names that are synonyms of this genus.
     */
    synonyms?: Array<Synonym>;

    /**
     * Species belonging to this genus.
     */
    species?: Array<Species>;

    /**
     * Curated highlights of notable non-type specimens (famous skeletons,
     * most-complete material, soft-tissue finds). Hand-picked and optional —
     * not an exhaustive referred-material list. The type specimen lives under
     * the relevant species's `type_specimen`, not here.
     */
    notable_specimens?: Array<NotableSpecimen>;

    /**
     * Citations for this genus — pointers into the reference store, each with
     * optional local notes.
     */
    references?: Array<ReferencePointer>;

    /**
     * Reference ID (resolved against the reference store) of the paper that
     * erected this genus — the genus authority. Set ONLY when it differs from the type
     * species's `erected_in`: when the type species was named in another
     * genus and moved here later, or when an ICZN ruling replaced the
     * original type species. When omitted, the genus authority is the type
     * species's `erected_in`.
     */
    erected_in?: string;

    /**
     * ICZN cases affecting this genus's nomenclature (e.g. a plenary-power
     * type-species designation), ruled on or not.
     */
    iczn_cases?: Array<IcznCase>;

    /**
     * Year the genus was erected. DERIVED during build from the genus
     * authority (the genus-level `erected_in` override, else the type
     * species's `erected_in`). Not present in source YAML.
     */
    described?: number;

    /**
     * Author(s) who erected the genus. DERIVED during build from the genus
     * authority (see `described`). Not present in source YAML.
     */
    authors?: string;

};

/**
 * A live placement or identity dispute. The reasoning behind the record's
 * values lives in its research notes, not here. Used on both genus YAMLs and
 * clade files.
 */
export type Dispute = {
    /**
     * Current state of the disagreement, as a UI-renderable callout.
     */
    summary: string;
};

/**
 * A bed, stored inside the entry of its nearest containing unit rather than in
 * a file of its own. A bed's label usually means something only within one
 * section, quarry or numbering scheme ("83", "L9", "Bonebed IV"), so its
 * identity is its parent plus its name, and it carries no `rank` or `parent`
 * of its own.
 */
export type StratigraphicBed = Omit<StratigraphicUnit, "rank" | "parent" | "beds">;

/**
 * A lithostratigraphic unit, one per file under `stratigraphy/<letter>/`.
 * Every value traces to a primary paper cited in `references`.
 */
export type StratigraphicUnit = {
    /**
     * The unit's name, and its identity across the dataset: what a record's
     * `location` names it, and what the file it lives in is named after.
     */
    name: string;

    /**
     * Rank of the unit. Omitted when no source states one; absence is not a
     * claim. A bed with a containing unit lives in that unit's `beds`, so
     * `bed` appears here only on a bed no source places in a larger unit.
     */
    rank?: "supergroup" | "group" | "subgroup" | "formation" | "member" | "bed";

    /**
     * True when the unit is established informally, at whatever rank.
     */
    informal?: boolean;

    /**
     * Name of the containing unit. Containment is stored only on the child.
     */
    parent?: string;

    /**
     * Alternate and legacy names a paper prints for this unit. Not rank words,
     * spellings, or rank claims.
     */
    variants?: Array<string>;

    /**
     * Epoch(s) the unit spans (e.g. ["Late Triassic", "Early Jurassic"]),
     * oldest first. Required. Taken from the literature where a source names
     * an epoch, otherwise derived from `stages`.
     */
    period: Array<string>;

    /**
     * Stage(s) the unit spans, oldest first and contiguous: the union of the
     * published readings, a bound rather than a verdict. Refines `period`, so
     * every stage belongs to one of its epochs. Empty or absent means no source
     * gives the age at stage resolution, never that the unit is undated.
     */
    stages?: Array<string>;

    /**
     * Context about the unit that no field holds, written in our own words.
     * The build publishes it as `description`, after the summary it writes
     * from the record.
     */
    narrative?: string;

    /**
     * What the unit is made of, as a short phrase that completes "It consists
     * mainly of ..." ("red mudstone and fine-grained sandstone"). Sourced
     * from a cited paper, whose reference note says "Source of the lithology."
     */
    lithology?: string;

    /**
     * Live disagreement in the literature over the unit's rank, naming,
     * containment or age.
     */
    dispute?: Dispute;

    /**
     * Papers the entry's values come from.
     */
    references?: Array<ReferencePointer>;

    /**
     * Beds within this unit, each named as the literature prints it. A record's
     * `bed` resolves among the beds of its member, or of its formation or group
     * where it names no member.
     */
    beds?: Array<StratigraphicBed>;
};

/**
 * Top-level data structure for a clade YAML file.
 */
export type CladeData = {
    /**
     * Clade name (must match the filename and a node in tree.yml).
     */
    clade?: string;

    /**
     * The clade's rank: a family-group rank, matching the name's ending, or
     * `unranked` for a phylogenetic name. Values from `clade_ranks`.
     */
    rank?: string;

    /**
     * Context about the clade that no field holds, written in our own words.
     * The build publishes it as `description`, after the summary it writes
     * from the record.
     */
    narrative?: string;

    /**
     * Type genus of a rank-based (family-group or superfamily) name, e.g.
     * "Tyrannosaurus" for Tyrannosauridae. Omitted for unranked phylogenetic
     * clades (e.g. Eutyrannosauria, Coelurosauria), which have no type genus.
     */
    type_genus?: string;

    /**
     * The clade's identifiers in other databases (PBDB, Wikidata, GBIF, EOL,
     * ZooBank), in the same form as a genus's.
     */
    identifiers?: Array<Identifier>;

    /**
     * Citation key of the reference that established (erected) the clade name —
     * the nomenclatural authority. `authors`/`described` are DERIVED from this
     * reference during build; prefer it over the legacy fields.
     */
    erected_in?: string;

    /**
     * Citation key of the authoritative descriptive source for the clade (e.g.
     * a later redefinition or diagnosis). Falls back to `erected_in` when
     * omitted.
     */
    described_in?: string;

    /**
     * Technical anatomical features that define membership in this clade.
     */
    diagnostic_features?: Array<string>;

    /**
     * Names that are synonyms of this clade (e.g. a replaced or emended
     * family-group name). Mirrors the genus-level `synonyms` convention.
     */
    synonyms?: Array<Synonym>;

    /**
     * Citations for this clade — pointers into the reference store, each with
     * optional local notes.
     */
    references?: Array<ReferencePointer>;

    /**
     * Active disagreement over this clade's placement (or content). Set only
     * when the clade's position is contested.
     */
    dispute?: Dispute;
};

/**
 * Geological stage definition from schema.yml.
 */
export type StageInfo = {
    /**
     * Parent geological period (e.g. "Cretaceous").
     */
    period: string;

    /**
     * Start of the stage in millions of years ago.
     */
    from_ma: number;

    /**
     * End of the stage in millions of years ago.
     */
    to_ma: number;
};

/**
 * Controlled vocabularies and allowed values loaded from schema.yml.
 */
export type Schema = {
    /**
     * Allowed taxonomic status values (e.g. "valid", "nomen dubium", "disputed").
     */
    status?: Array<string>;

    /**
     * Allowed synonym type values (e.g. "junior", "preoccupied", "reassigned").
     */
    synonym_types?: Array<string>;

    /**
     * Allowed genus-level placement qualifiers (currently "incertae sedis").
     */
    placement?: Array<string>;

    /**
     * Allowed diet categories.
     */
    diet?: Array<string>;

    /**
     * Allowed locomotion types.
     */
    locomotion?: Array<string>;

    /**
     * Allowed fossil completeness levels.
     */
    completeness?: Array<string>;

    /**
     * Allowed holotype physical-status values (e.g. "destroyed", "lost",
     * "unknown"). Applied to `species.type_specimen.status`.
     */
    holotype_status?: Array<string>;

    /**
     * Allowed type-specimen categories (e.g. "holotype", "syntype",
     * "lectotype", "neotype", "unknown"). Applied to
     * `species.type_specimen.specimen_type`.
     */
    specimen_types?: Array<string>;

    /**
     * Allowed reasons a specimen's catalog number changed or is cited wrongly
     * (e.g. "renumbered", "rehoused", "miscited"). Applied to
     * `species.type_specimen.former_ids[].reason` and the same field on
     * `notable_specimens[]`.
     */
    former_id_reasons?: Array<string>;

    /**
     * Allowed thesis degrees (applied to the reference store's `thesis`).
     */
    thesis_types?: Array<string>;

    /**
     * Allowed reasons a non-type specimen is notable. Applied to
     * `notable_specimens[].category`.
     */
    specimen_categories?: Array<string>;

    /**
     * Allowed kinds of ICZN case (applied to `iczn_cases[].type`).
     */
    iczn_case_types?: Array<string>;

    /**
     * Allowed ICZN case statuses (applied to `iczn_cases[].status`).
     */
    iczn_case_statuses?: Array<string>;

    /**
     * Allowed clade ranks (applied to clades/*.yml `rank`).
     */
    clade_ranks?: Array<string>;

    /**
     * Allowed integument types.
     */
    integument?: Array<string>;

    /**
     * Allowed integument evidence categories.
     */
    integument_evidence?: Array<string>;

    /**
     * Allowed appearance.features tags, grouped by body region. The set of
     * valid tags is the union of all groups; a tag's body region is the
     * group key it appears under (used for optional UI grouping).
     */
    appearance_features?: Record<string, Array<string>>;

    /**
     * Allowed paleoenvironment values.
     */
    paleoenvironments?: Array<string>;

    /**
     * Allowed external identifier sources.
     */
    identifier_sources?: Array<string>;

    /**
     * Allowed geological period names.
     */
    periods?: Array<string>;

    /**
     * Geological stage definitions keyed by stage name.
     */
    stages?: Record<string, StageInfo>;

    /**
     * Allowed country codes (ISO 3166-1 alpha-2) mapped to display names.
     */
    countries?: Record<string, string>;
};

/**
 * Recursive tree node representing a clade in the phylogenetic hierarchy.
 * Keys are clade names; values are either child TreeNodes or empty objects
 * (leaf clades with no sub-clades defined).
 */
export type TreeNode = {
    /**
     * A child clade, by name.
     */
    [clade: string]: TreeNode | Record<string, never>;
};

/**
 * A single validation error or warning produced during data validation.
 */
export type ValidationMessage = {
    /**
     * Name of the validation check that produced this message.
     */
    check: string;

    /**
     * Relative file path that triggered the message, or "(global)".
     */
    file: string;

    /**
     * Human-readable description of the problem.
     */
    message: string;
};

/**
 * Aggregate error and warning counts for a single validation check.
 */
export type CheckResult = {
    /**
     * Number of errors found by this check.
     */
    errors: number;

    /**
     * Number of warnings found by this check.
     */
    warnings: number;
};

/**
 * A community-added flagged publication source that is not currently on
 * Beall's list but has raised concerns in the paleontology community.
 */
export type FlaggedAddition = {
    /**
     * The publisher or journal name as it appears in reference fields.
     */
    name: string;

    /**
     * Human-readable justification for including this source.
     */
    reason?: string;

    /**
     * For journals: the publisher that owns this title, if applicable.
     */
    publisher?: string;
};

/**
 * Top-level structure for flagged-sources.yml. Names in `beall` are
 * mirrored from https://beallslist.net/ (filtered to paleontology-
 * adjacent domains); names in `open_paleo_additions` are curated locally.
 */
export type FlaggedSources = {
    /**
     * Publishers flagged for reviewer verification.
     */
    publishers?: {
        beall?: Array<string>;
        open_paleo_additions?: Array<FlaggedAddition>;
    };

    /**
     * Journals flagged for reviewer verification.
     */
    journals?: {
        beall?: Array<string>;
        open_paleo_additions?: Array<FlaggedAddition>;
    };
};

/**
 * A maintainer's verification of a single flagged-source reference, recorded
 * in flagged-signoffs.yml and keyed there by reference id. A `verified: true`
 * entry suppresses that reference's flagged-source validator warning.
 */
export type FlaggedSignoff = {
    /**
     * Whether the reference has been verified; only `true` suppresses the
     * flagged-source warning.
     */
    verified?: boolean;

    /**
     * Citation count recorded at the `checked` date (from OpenAlex/Crossref),
     * or null when the paper has no indexed citation-database record.
     */
    cited_by?: number | null;

    /**
     * ISO date (YYYY-MM-DD) on which the verification was performed.
     */
    checked?: string;

    /**
     * One-line justification for the sign-off.
     */
    rationale?: string;
};

/**
 * The flagged-source sign-off registry (flagged-signoffs.yml): a map of
 * reference id to its verification record.
 */
export type FlaggedSignoffs = Record<string, FlaggedSignoff>;
