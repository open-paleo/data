// Checks quoted passages against the papers they cite. A reference note quotes
// the paper it belongs to, and a research note's Evidence line quotes the paper
// its id names. Each quotation is sent to `corpus quote check` for that paper,
// and the ones it cannot find are reported. This catches a quotation that ends
// early, one attributed to the wrong paper, and one typed from memory, none of
// which the validator can see without the corpus.
//
// The corpus is asked for a paper by its store key. Where it holds none under
// that key, the key it files the paper under is found from the store entry's
// DOI with `corpus lookup`, so a paper the corpus holds as `<author><year>z`
// is still checked. A quotation not found in a paper is looked for in each of
// the paper's converted supplements; `quote check` itself searches a
// translated paper's original and its translation.
//
// `quote check` ignores markup, accents, case, quotation marks, hyphens and
// white space. A quote it cannot find verbatim it looks for again with
// punctuation ignored and a few of the paper's words allowed between two quoted
// words, which passes over an inline citation or figure reference the
// quotation leaves out, and may go on once across a page break or a figure,
// table or caption set in a sentence. Such a match is not a miss, but it is
// listed with the words and paragraphs that were passed over, so a reader can
// see what was left out. Expect
// standing misses from OCR damage; read the paper before changing a quotation.
//
// Pass files to check only those; with none, the registry, genera, clades and
// research notes are all checked.
//
// Writes scratch/audit/quotations.md. Read-only otherwise.

import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import * as url from "node:url";

import { getCorpusDir } from "./corpus-path.ts";
import {
    createStoreFileLookup,
    findMarkdownFiles,
    findYamlFiles,
    foldLetters,
    parseYaml,
    researchMethodsFile,
} from "./utilities.ts";

const scriptPath = url.fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const root = path.join(scriptDir, "..");
const corpusCommand = path.join(getCorpusDir(), ".runtime", "venv", "bin", "corpus");
const reportPath = path.join(root, "scratch", "audit", "quotations.md");
const lookupStoreEntry = createStoreFileLookup(root);

/**
 * Quotations shorter than this are usually a single term ("Lower Member"),
 * which matches anywhere and proves nothing.
 */
const minimumLength = 25;

/**
 * How many corpus commands run at once.
 */
const concurrency = 8;

/**
 * How much of a reported quotation the report prints.
 */
const printedLength = 200;

/**
 * What `corpus quote check` prints when the corpus holds no markdown under a
 * key.
 */
const notHeldMessage = "no markdown held under this key";

/**
 * A research note's Evidence line: `- id, p. 12: "quotation"`.
 */
const evidenceLine = /^- ([a-zÀ-ɏ'’-]+\d{4}[a-z]),[^\n]*$/gm;

/**
 * The parts of a genus, clade or registry unit this check reads.
 */
type QuotingRecord = {
    /**
     * The name of a nested bed.
     */
    name?: string;

    /**
     * The record's reference pointers.
     */
    references?: Array<{ id?: string; notes?: string }>;

    /**
     * The beds nested in a registry unit.
     */
    beds?: Array<QuotingRecord>;
};

/**
 * One quotation and the paper it is attributed to.
 */
type Quotation = {
    /**
     * The file, and the nested bed if any, that holds the quotation.
     */
    label: string;

    /**
     * The reference key the quotation is attributed to.
     */
    id: string;

    /**
     * The quoted words, without their quotation marks.
     */
    text: string;

    /**
     * The quotation split at its ellipses, each part to be found on its own.
     */
    parts: Array<string>;
};

/**
 * A quotation some part of which was not found.
 */
type Miss = {
    /**
     * The quotation.
     */
    quotation: Quotation;

    /**
     * The parts that were not found, in the quotation's order.
     */
    missing: Array<string>;
};

/**
 * The paper's text `corpus quote check` passed over to match a quote.
 */
type Skip = {
    /**
     * The quoted word the skipped text follows.
     */
    after: string;

    /**
     * The skipped text, as the paper's markdown gives it.
     */
    words: string;
};

/**
 * Where a match with gaps goes on from the end of one paragraph to the start
 * of a later one.
 */
type Crossing = {
    /**
     * The quoted word at the end of the first paragraph.
     */
    after: string;

    /**
     * Whether a page break lies between the two paragraphs.
     */
    page_break: boolean;

    /**
     * The opening of each paragraph passed over: a running head, footnote,
     * figure, table or caption.
     */
    passed_over: Array<string>;
};

/**
 * How one part of a quotation was matched with gaps.
 */
type GapDetail = {
    /**
     * The paper's text passed over; empty where only punctuation differs.
     */
    skipped: Array<Skip>;

    /**
     * Where the match crosses from one paragraph to another, if it does.
     */
    across?: Crossing;
};

/**
 * A quotation every part of which was found, some only by passing over
 * punctuation or words of the paper.
 */
type GapMatch = {
    /**
     * The quotation.
     */
    quotation: Quotation;

    /**
     * How each part not found verbatim was matched.
     */
    details: Array<GapDetail>;
};

/**
 * The outcome of checking one paper's quotations.
 */
type PaperCheck = {
    /**
     * The quotations some part of which was not found.
     */
    misses: Array<Miss>;

    /**
     * The quotations found only by passing over punctuation or words.
     */
    gapMatches: Array<GapMatch>;

    /**
     * The supplements listed as converted that `corpus quote check` holds no
     * markdown for.
     */
    unreadable: Array<string>;
};

/**
 * The corpus paper a reference key was checked against.
 */
type Resolution = {
    /**
     * The key the corpus files the paper under, or null when none was found.
     */
    corpusKey: string | null;

    /**
     * The corpus keys that carry the store entry's DOI, when more than one
     * does and none could be chosen.
     */
    candidates: Array<string>;
};

/**
 * What a corpus command printed and how it exited.
 */
type CommandRun = {
    /**
     * The exit status.
     */
    status: number | null;

    /**
     * Standard output.
     */
    stdout: string;

    /**
     * Standard error.
     */
    stderr: string;
};

/**
 * One quote's result from `corpus quote check`.
 */
type QuoteResult = {
    /**
     * The quote as sent.
     */
    quote: string;

    /**
     * Whether the paper holds the quote verbatim.
     */
    found: boolean;

    /**
     * Whether the paper holds the quote's words in order, with punctuation
     * ignored and some of the paper's words between them.
     */
    found_with_gaps?: boolean;

    /**
     * For a match with gaps, what was passed over.
     */
    skipped?: Array<Skip>;

    /**
     * For a match with gaps that crosses from one paragraph to another, where
     * it does.
     */
    across?: Crossing;
};

/**
 * The parts of `corpus quote check` output this check reads.
 */
type QuoteCheckOutput = {
    /**
     * One result per quote, in the order sent.
     */
    results: Array<QuoteResult>;
};

/**
 * A paper `corpus lookup` reports for a DOI.
 */
type LookupPaper = {
    /**
     * The corpus key.
     */
    key: string;

    /**
     * Whether the corpus holds the paper's markdown.
     */
    markdown: boolean;

    /**
     * For a paper that prints the DOI, whether it prints it as its own.
     */
    own_doi?: boolean;
};

/**
 * The parts of `corpus lookup` output this check reads.
 */
type LookupOutput = {
    /**
     * Manifest entries whose citation carries the DOI.
     */
    manifest: Array<LookupPaper>;

    /**
     * Papers that print the DOI.
     */
    printed_in: Array<LookupPaper>;
};

/**
 * The parts of `corpus supplements` output this check reads.
 */
type SupplementsOutput = {
    /**
     * One report per paper asked about.
     */
    papers: Array<{ key: string; supplements?: Array<{ key: string; converted: boolean }> }>;
};

/**
 * Runs a corpus command.
 *
 * @param args - The command and its arguments, as `corpus` takes them.
 * @param input - What to write to its standard input.
 * @returns What it printed and how it exited.
 */
function runCorpus(args: Array<string>, input = ""): Promise<CommandRun>
{
    return new Promise((resolve, reject) =>
    {
        const child = childProcess.spawn(corpusCommand, args);
        const stdout = new Array<Buffer>();
        const stderr = new Array<Buffer>();

        child.stdout.on("data", (chunk: Buffer) => stdout.push(chunk));
        child.stderr.on("data", (chunk: Buffer) => stderr.push(chunk));
        child.on("error", reject);
        child.on("close", (status) => resolve({
            status,
            stdout: Buffer.concat(stdout).toString("utf8"),
            stderr: Buffer.concat(stderr).toString("utf8"),
        }));
        child.stdin.end(input);
    });
}

/**
 * Describes a corpus command that failed.
 *
 * @param args - The command and its arguments.
 * @param run - What it printed and how it exited.
 * @returns The error to throw.
 */
function createCommandError(args: Array<string>, run: CommandRun): Error
{
    return new Error(`corpus ${args.join(" ")} exited ${run.status}: ${run.stderr.trim()}`);
}

/**
 * Applies an asynchronous function to each item, a few items at a time.
 *
 * @param items - The items.
 * @param apply - The function to apply.
 * @returns The results, in the items' order.
 */
async function mapConcurrently<T, R>(items: Array<T>, apply: (item: T) => Promise<R>): Promise<Array<R>>
{
    const results = new Array<R>(items.length);
    let next = 0;

    /**
     * Takes the next item until none are left.
     */
    async function takeItems(): Promise<void>
    {
        while (next < items.length)
        {
            const index = next++;
            results[index] = await apply(items[index]);
        }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => takeItems()));
    return results;
}

/**
 * Checks quotes against one corpus paper or supplement.
 *
 * @param key - The corpus key.
 * @param quotes - The quotes.
 * @returns The result for each quote, by quote, or null when the corpus holds
 *     no markdown under the key.
 */
async function checkQuotes(key: string, quotes: Array<string>): Promise<Map<string, QuoteResult> | null>
{
    const args = ["quote", "check", "--key", key];
    const run = await runCorpus(args, JSON.stringify(quotes));

    if (run.status === 1 && run.stderr.includes(notHeldMessage))
    {
        return null;
    }
    else if (run.status !== 0)
    {
        throw createCommandError(args, run);
    }

    const { results } = JSON.parse(run.stdout) as QuoteCheckOutput;

    return new Map(results.map((result) => [result.quote, result]));
}

/**
 * Finds the corpus key for a store entry the corpus does not hold under its
 * own key, from the entry's DOI: a manifest entry carrying the DOI, or else a
 * paper that prints it as its own.
 *
 * @param id - The store key.
 * @returns The corpus paper, or none.
 */
async function resolveByDoi(id: string): Promise<Resolution>
{
    const doi = lookupStoreEntry(id)?.doi;

    if (doi === undefined)
    {
        return { corpusKey: null, candidates: [ ] };
    }

    const args = ["lookup", "--doi", doi];
    const run = await runCorpus(args);

    if (run.status !== 0)
    {
        throw createCommandError(args, run);
    }

    const lookup = JSON.parse(run.stdout) as LookupOutput;
    const manifestKeys = lookup.manifest.filter((paper) => paper.markdown).map((paper) => paper.key);
    const printingKeys = lookup.printed_in
        .filter((paper) => paper.markdown && paper.own_doi === true)
        .map((paper) => paper.key);
    const candidates = [...new Set(manifestKeys.length > 0 ? manifestKeys : printingKeys)];

    return candidates.length === 1
        ? { corpusKey: candidates[0], candidates: [ ] }
        : { corpusKey: null, candidates: candidates.length > 1 ? candidates : [ ] };
}

/**
 * Finds the corpus paper for a reference key: the key itself where the corpus
 * holds it, else the paper the store entry's DOI leads to.
 *
 * @param id - The reference key.
 * @returns The corpus paper, or none.
 */
async function resolvePaper(id: string): Promise<Resolution>
{
    return await checkQuotes(id, [ ]) === null
        ? resolveByDoi(id)
        : { corpusKey: id, candidates: [ ] };
}

/**
 * Lists the converted supplements the corpus holds for each paper.
 *
 * @param keys - The corpus keys of the papers.
 * @returns The supplement keys, by paper.
 */
async function listSupplements(keys: Array<string>): Promise<Map<string, Array<string>>>
{
    if (keys.length === 0)
    {
        return new Map();
    }

    const args = ["supplements", "--max-passages", "0", ...keys.flatMap((key) => ["--key", key])];
    const run = await runCorpus(args);

    if (run.status !== 0)
    {
        throw createCommandError(["supplements", `(${keys.length} keys)`], run);
    }

    const { papers } = JSON.parse(run.stdout) as SupplementsOutput;

    return new Map(papers.map((paper) => [
        paper.key,
        (paper.supplements ?? [ ]).filter((supplement) => supplement.converted).map((supplement) => supplement.key),
    ]));
}

/**
 * Checks one paper's quotations: every part against the paper, then the parts
 * not found verbatim there against each of its supplements in turn. A part
 * found verbatim anywhere is found; one found only with gaps takes the first
 * such match, the paper's before a supplement's.
 *
 * @param corpusKey - The paper's corpus key.
 * @param quotations - The quotations attributed to it.
 * @param supplements - The keys of its converted supplements.
 * @returns The quotations some part of which was not found, those found only
 *     with gaps, and the supplements `corpus supplements` lists as converted
 *     that `corpus quote check` holds no markdown for.
 */
async function checkPaper(corpusKey: string, quotations: Array<Quotation>, supplements: Array<string>): Promise<PaperCheck>
{
    let unfound = [...new Set(quotations.flatMap((quotation) => quotation.parts))];
    const detailsByPart = new Map<string, GapDetail>();
    const unreadable = new Array<string>();

    for (const key of [corpusKey, ...supplements])
    {
        const results = unfound.length > 0 ? await checkQuotes(key, unfound) : undefined;

        if (results === null)
        {
            unreadable.push(key);
        }
        else if (results)
        {
            for (const part of unfound)
            {
                const result = results.get(part);

                if (result?.found_with_gaps === true && !detailsByPart.has(part))
                {
                    detailsByPart.set(part, { skipped: result.skipped ?? [ ], across: result.across });
                }
            }

            unfound = unfound.filter((part) => results.get(part)?.found !== true);
        }
    }

    const unfoundParts = new Set(unfound);
    const misses = new Array<Miss>();
    const gapMatches = new Array<GapMatch>();

    for (const quotation of quotations)
    {
        const inexact = quotation.parts.filter((part) => unfoundParts.has(part));
        const missing = inexact.filter((part) => !detailsByPart.has(part));

        if (missing.length > 0)
        {
            misses.push({ quotation, missing });
        }
        else if (inexact.length > 0)
        {
            gapMatches.push({ quotation, details: inexact.flatMap((part) => detailsByPart.get(part) ?? [ ]) });
        }
    }

    return { misses, gapMatches, unreadable };
}

/**
 * Finds the quoted spans in prose that are long enough to test. A quotation
 * marked "(translated)" just after it is our English rendering of a passage in
 * another language, so its words are not the paper's and it is skipped.
 *
 * @param prose - The prose.
 * @returns The quotations, without their quotation marks.
 */
function findQuotations(prose: string): Array<string>
{
    const flat = prose.replace(/\s+/g, " ").trim();
    const quotations = new Array<string>();

    for (const match of flat.matchAll(/"([^"]+)"/g))
    {
        const following = flat.slice(match.index + match[0].length);

        if (match[1].length >= minimumLength && !/^[^\p{L}\p{N}_"]{0,4}\(?translated/u.test(following))
        {
            quotations.push(match[1]);
        }
    }

    return quotations;
}

/**
 * Splits a quotation at its ellipses. An ellipsis marks words left out,
 * however many, so each part of an elided quotation is found on its own.
 *
 * @param text - The quotation.
 * @returns The parts; none for a quotation with no Latin letters or digits.
 */
function splitQuotation(text: string): Array<string>
{
    return text
        .split(/…|\.\.\./)
        .map((part) => part.trim())
        .filter((part) => /[a-z0-9]/.test(foldLetters(part)));
}

/**
 * Builds a quotation from its text.
 *
 * @param label - How a finding names the record.
 * @param id - The reference key it is attributed to.
 * @param text - The quoted words.
 * @returns The quotation.
 */
function createQuotation(label: string, id: string, text: string): Quotation
{
    return { label, id, text, parts: splitQuotation(text) };
}

/**
 * Collects the quotations in a record's reference notes, and in those of its
 * nested beds.
 *
 * @param record - The genus, clade, registry unit or bed.
 * @param label - How a finding names the record.
 * @returns The quotations.
 */
function collectReferenceQuotations(record: QuotingRecord, label: string): Array<Quotation>
{
    const quotations = new Array<Quotation>();

    for (const { id, notes } of record.references ?? [ ])
    {
        if (id !== undefined && notes !== undefined)
        {
            quotations.push(...findQuotations(notes).map((text) => createQuotation(label, id, text)));
        }
    }

    for (const bed of record.beds ?? [ ])
    {
        quotations.push(...collectReferenceQuotations(bed, `${label} › ${bed.name}`));
    }

    return quotations;
}

/**
 * Collects the quotations in one file: a research note's Evidence lines, or a
 * record's reference notes.
 *
 * @param filePath - A research note, or a genus, clade or registry file.
 * @returns The quotations.
 */
function collectQuotations(filePath: string): Array<Quotation>
{
    const label = path.relative(root, filePath);

    if (!filePath.endsWith(".md"))
    {
        return collectReferenceQuotations(parseYaml<QuotingRecord>(filePath), label);
    }

    const [body] = fs.readFileSync(filePath, "utf8").split("\n## References");

    return [...body.matchAll(evidenceLine)]
        .flatMap(([line, id]) => findQuotations(line).map((text) => createQuotation(label, id, text)));
}

/**
 * Lists the files to check: those named, or every registry, genus, clade and
 * research file.
 *
 * @param named - The paths given on the command line, relative to the root.
 * @returns The absolute paths.
 */
function listFiles(named: Array<string>): Array<string>
{
    if (named.length > 0)
    {
        return named.map((filePath) => path.resolve(root, filePath));
    }

    return [
        ...["stratigraphy", "genera", "clades"].flatMap((directory) => findYamlFiles(path.join(root, directory))),
        ...findMarkdownFiles(path.join(root, "research"))
            .filter((filePath) => !["README.md", researchMethodsFile].includes(path.basename(filePath))),
    ];
}

/**
 * Formats one miss for the report.
 *
 * @param miss - The miss.
 * @param corpusKey - The key the paper was checked under.
 * @returns The report lines.
 */
function formatMiss({ quotation, missing }: Miss, corpusKey: string): Array<string>
{
    const filed = corpusKey === quotation.id ? "" : ` (corpus \`${corpusKey}\`)`;
    const count = quotation.parts.length === 1
        ? "not found"
        : `${missing.length} of ${quotation.parts.length} parts not found`;
    const lines = [
        `- [ ] **${quotation.label}** \`${quotation.id}\`${filed}: ${count}`,
        `  > ${quotation.text.slice(0, printedLength)}`,
    ];

    if (quotation.parts.length > 1)
    {
        lines.push(...missing.map((part) => `  - not found: ${part.slice(0, printedLength)}`));
    }

    return lines;
}

/**
 * Formats one match with gaps for the report.
 *
 * @param gapMatch - The match.
 * @returns The report lines.
 */
function formatGapMatch({ quotation, details }: GapMatch): Array<string>
{
    const skipped = details.flatMap((detail) => detail.skipped);
    const crossings = details.flatMap((detail) => detail.across ?? [ ]);
    const summary = [
        ...skipped.length > 0 ? [`${skipped.length} ${skipped.length === 1 ? "passage" : "passages"} skipped`] : [ ],
        ...crossings.length > 0 ? ["crosses paragraphs"] : [ ],
    ];

    return [
        `- **${quotation.label}** \`${quotation.id}\`: ${summary.length > 0 ? summary.join(", ") : "punctuation differs"}`,
        `  > ${quotation.text.slice(0, printedLength)}`,
        ...skipped.map(({ after, words }) => `  - after "${after}": ${words.slice(0, printedLength)}`),
        ...crossings.map((crossing) => `  - ${formatCrossing(crossing)}`),
    ];
}

/**
 * Describes where a match with gaps crosses from one paragraph to another.
 *
 * @param crossing - The crossing.
 * @returns The description.
 */
function formatCrossing({ after, page_break: pageBreak, passed_over: passedOver }: Crossing): string
{
    const where = `crosses ${pageBreak ? "a page break" : "to a later paragraph"} after "${after}"`;

    return passedOver.length > 0
        ? `${where}, passing over: ${passedOver.map((opening) => `"${opening}"`).join("; ")}`
        : where;
}

/**
 * Joins the items of a report section, or says there are none.
 *
 * @param items - The formatted items.
 * @param separator - What goes between two items.
 * @returns The section's text.
 */
function formatList(items: Array<string>, separator = ", "): string
{
    return items.length > 0 ? items.join(separator) : "None.";
}

/**
 * Runs the check and writes the report.
 */
async function main(): Promise<void>
{
    const quotationsById = new Map<string, Array<Quotation>>();
    let wordless = 0;

    for (const quotation of listFiles(process.argv.slice(2)).flatMap((filePath) => collectQuotations(filePath)))
    {
        if (quotation.parts.length === 0)
        {
            wordless++;
        }
        else
        {
            quotationsById.set(quotation.id, [...quotationsById.get(quotation.id) ?? [ ], quotation]);
        }
    }

    const ids = [...quotationsById.keys()].sort();
    const resolutions = new Map(await mapConcurrently(ids, async (id) => [id, await resolvePaper(id)] as const));
    const corpusKeys = new Map(ids.flatMap((id) =>
    {
        const corpusKey = resolutions.get(id)?.corpusKey;

        return corpusKey ? [[id, corpusKey] as const] : [ ];
    }));
    const supplements = await listSupplements([...new Set(corpusKeys.values())]);
    const heldIds = [...corpusKeys.keys()];
    const paperChecks = await mapConcurrently(heldIds, (id) =>
    {
        const corpusKey = corpusKeys.get(id) ?? id;

        return checkPaper(corpusKey, quotationsById.get(id) ?? [ ], supplements.get(corpusKey) ?? [ ]);
    });
    const misses = paperChecks.flatMap((paperCheck) => paperCheck.misses);
    const gapMatches = paperChecks.flatMap((paperCheck) => paperCheck.gapMatches);
    const unreadable = [...new Set(paperChecks.flatMap((paperCheck) => paperCheck.unreadable))].sort();

    const checked = heldIds.reduce((sum, id) => sum + (quotationsById.get(id)?.length ?? 0), 0);
    const renamed = heldIds.filter((id) => corpusKeys.get(id) !== id);
    const ambiguous = ids.filter((id) => (resolutions.get(id)?.candidates.length ?? 0) > 0);
    const notHeld = ids.filter((id) => !corpusKeys.has(id) && !ambiguous.includes(id));

    const lines = new Array<string>();
    lines.push("# Quotation check", "");
    lines.push(`Checked ${checked} quotations against the papers they cite. ${misses.length} could not be matched, and ${gapMatches.length} matched only with punctuation or words of the paper passed over. ${wordless} with no Latin letters were not checked.`, "");
    lines.push("A miss means `corpus quote check` found some part of the quotation in neither the paper, its original-language text nor its supplements, even with punctuation ignored and a few of the paper's words allowed between two quoted words. Read the paper before changing anything: OCR damage and conversion defects cause some misses, and a quotation translated from another language matches only if the original is in the corpus.", "");
    lines.push(...misses.flatMap((miss) => formatMiss(miss, corpusKeys.get(miss.quotation.id) ?? miss.quotation.id)));
    lines.push("", "## Matched with gaps", "");
    lines.push("These quotations were found only with punctuation ignored or with words of the paper passed over, which are listed as the paper's markdown gives them. Passing over an inline citation or a figure reference is expected; anything else is worth reading in place.", "");
    lines.push(gapMatches.length > 0 ? gapMatches.flatMap((gapMatch) => formatGapMatch(gapMatch)).join("\n") : "None.");
    lines.push("", "## Checked under another corpus key", "");
    lines.push(formatList(renamed.map((id) => `\`${id}\` as \`${corpusKeys.get(id)}\``)), "");
    lines.push("## Several corpus papers carry the DOI", "");
    lines.push(formatList(ambiguous.map((id) => `\`${id}\`: ${(resolutions.get(id)?.candidates ?? [ ]).map((key) => `\`${key}\``).join(", ")}`), "; "), "");
    lines.push("## Supplements listed but not readable", "");
    lines.push("`corpus supplements` lists these as converted, but `corpus quote check` holds no markdown under their keys, so quotations were not looked for in them. A translation the manifest files as the paper's own markdown is listed here too, and was checked as the paper.", "");
    lines.push(formatList(unreadable.map((key) => `\`${key}\``)), "");
    lines.push("## Not in the corpus", "", formatList(notHeld.map((id) => `\`${id}\``)), "");

    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, lines.join("\n"));
    console.log(`Checked ${checked} quotations: ${misses.length} not matched, ${gapMatches.length} matched with gaps, ${wordless} without Latin letters skipped, ${renamed.length} cited works checked under another corpus key, ${ambiguous.length} with several corpus candidates, ${notHeld.length} not held, ${unreadable.length} supplements not readable.`);
    console.log(`Report: ${path.relative(root, reportPath)}`);
}

await main();
