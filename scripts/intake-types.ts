// The extraction JSON the update-genus agents write, stated once. The type
// has a field table that the prompt builder renders into the prompt's schema
// block. The table's type requires exactly the extraction's fields, so adding
// a field to one without the other fails the type check.

/**
 * Shape of one extraction JSON written by the update-genus agent.
 */
export type PaperFieldExtraction = {
    /**
     * Genus name.
     */
    genus: string;

    /**
     * Type species binomial.
     */
    species: string;

    /**
     * Citation key of the paper read: the type species' `described_in`, else its `erected_in`.
     */
    described_in: string;

    /**
     * Anatomical inventory of the type specimen, without catalog numbers.
     */
    holotype_material: string | null;

    /**
     * Diagnostic characters, each one standing on its own.
     */
    diagnostic_features: Array<string>;

    /**
     * The binomial the paper uses, when it differs from ours.
     */
    binomial_in_paper: string | null;

    /**
     * primary, review, popular, translation or other.
     */
    paper_quality: string;

    /**
     * Anything unusual about the paper or the extraction.
     */
    notes: string | null;
};
/**
 * For each field of an extraction other than the ones the prompt fills in
 * itself, the value the prompt shows the agent: its type and what to put
 * there, as JSON text. `{taxon}` stands for the genus or binomial.
 */
type FieldTable<Extraction, Fixed extends keyof Extraction> = {
    [Field in Exclude<keyof Extraction, Fixed | "empty">]-?: string;
};

/**
 * The update-genus extraction's fields, in prompt order.
 */
export const paperFieldExtractionFields: FieldTable<PaperFieldExtraction, "genus" | "species" | "described_in"> = {
    holotype_material: "\"string|null (≤200 chars from the paper's Holotype subsection, drop catalog numbers)\"",
    diagnostic_features: "[\"3-6 standalone autapomorphy bullets ≤200 chars each, NO comparative-only bullets, NO clade-shared traits\"]",
    binomial_in_paper: "\"string|null (only if differs from above)\"",
    paper_quality: "\"primary|review|popular|translation|other\"",
    notes: "\"string|null (flag anything unusual)\"",
};

/**
 * Renders an extraction schema on one line, as the update-genus prompt
 * shows it.
 *
 * @param fixed - The fields the prompt fills in, with their values.
 * @param fields - The field table.
 * @returns The schema as a single JSON-like line.
 */
export function renderSchemaLine(fixed: Record<string, string | boolean>, fields: Record<string, string>): string
{
    const entries = [
        ...Object.entries(fixed).map(([key, value]) => `"${key}":${JSON.stringify(value)}`),
        ...Object.entries(fields).map(([key, value]) => `"${key}":${value}`),
    ];

    return `{${entries.join(",")}}`;
}
