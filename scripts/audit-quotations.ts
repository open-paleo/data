// Checks quoted passages against the papers they cite. A reference note quotes
// the paper it belongs to, and a research note's Evidence line quotes the paper
// its id names. Each quotation's words are matched, in order, against that
// paper's markdown in the corpus, and the ones that cannot be found are
// reported. This catches a quotation that ends early, one attributed to the
// wrong paper, and one typed from memory, none of which the validator can see
// without the corpus.
//
// Corpus markdown interleaves inline citations, figure references and OCR noise
// inside the sentences we quote, so an exact substring test produces mostly
// false alarms. Words are matched in order with bounded gaps for elided
// citations, and a quotation is reported only when a word cannot be found
// within the gap. Expect standing misses from OCR damage; read the paper before
// changing a quotation.
//
// Pass files to check only those; with none, the registry, genera, clades and
// research notes are all checked.
//
// Writes scratch/audit/quotations.md. Read-only otherwise.

import * as fs from "node:fs";
import * as path from "node:path";
import * as url from "node:url";

import { getCorpusDir } from "./corpus-path.ts";
import { findMarkdownFiles, findYamlFiles, foldLetters, parseYaml, researchMethodsFile } from "./utilities.ts";

const scriptPath = url.fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const root = path.join(scriptDir, "..");
const markdownDir = path.join(getCorpusDir(), "markdown");
const reportPath = path.join(root, "scratch", "audit", "quotations.md");

/**
 * Quotations shorter than this are usually a single term ("Lower Member"),
 * which matches anywhere and proves nothing.
 */
const minimumLength = 25;

/**
 * How many source words may separate two consecutive quoted words before the
 * gap stops looking like an elided citation.
 */
const maximumGap = 14;

/**
 * How much of a reported quotation the report prints.
 */
const printedLength = 200;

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
};

/**
 * How far a run of quoted words could be followed in a paper.
 */
type Match = {
    /**
     * How many of the words were found in order.
     */
    matched: number;

    /**
     * The first word that was not found, or null when all were.
     */
    stuckAt: string | null;
};

/**
 * A quotation that could not be followed to its end.
 */
type Miss = Match & {
    /**
     * The quotation.
     */
    quotation: Quotation;

    /**
     * How many words the quotation has.
     */
    total: number;
};

/**
 * Reduces text to its folded alphanumeric words, rejoining words the
 * conversion broke across lines ("un-\nknown").
 *
 * @param text - The text to reduce.
 * @returns The words, in order.
 */
function extractWords(text: string): Array<string>
{
    const joined = text
        .replace(/<[^>]{0,40}>/g, " ")
        .replace(/([\p{L}\p{N}_])[-­]\s*\n\s*([\p{L}\p{N}_])/gu, "$1$2")
        .replaceAll("­", "");

    return foldLetters(joined).match(/[a-z0-9]+/g) ?? [ ];
}

/**
 * Lists the markdown files of the corpus, supplements included, by the
 * reference key their names begin with.
 *
 * @returns A map from reference key to its files.
 */
function listCorpusFiles(): Map<string, Array<string>>
{
    const filesById = new Map<string, Array<string>>();

    for (const directory of [markdownDir, path.join(markdownDir, "supplementary")])
    {
        if (!fs.existsSync(directory))
        {
            continue;
        }

        for (const fileName of fs.readdirSync(directory))
        {
            if (fileName.endsWith(".md"))
            {
                const id = fileName.slice(0, -".md".length).split(".")[0].split("_")[0];
                const files = filesById.get(id) ?? [ ];
                files.push(path.join(directory, fileName));
                filesById.set(id, files);
            }
        }
    }

    return filesById;
}

const corpusFiles = listCorpusFiles();
const sourceCache = new Map<string, Array<string>>();

/**
 * Loads every corpus file for one reference key as a word list. Supplements
 * and the original-language text count as the same paper, so a quotation
 * taken from either matches.
 *
 * @param id - The reference key.
 * @returns The paper's words, or null when the corpus holds no file for it.
 */
function loadSourceWords(id: string): Array<string> | null
{
    const files = corpusFiles.get(id);

    if (!files)
    {
        return null;
    }

    const cached = sourceCache.get(id);

    if (cached)
    {
        return cached;
    }

    const words = extractWords(files.map((file) => fs.readFileSync(file, "utf8")).join(" "));
    sourceCache.set(id, words);
    return words;
}

/**
 * Follows a run of quoted words, in order, from each place in the paper where
 * the first of them occurs, and keeps the longest run.
 *
 * @param words - The quoted words; at least one.
 * @param source - The paper's words.
 * @returns How far the quotation could be followed.
 */
function followWords(words: Array<string>, source: Array<string>): Match
{
    let best: Match = { matched: 0, stuckAt: words[0] };

    for (let start = source.indexOf(words[0]); start !== -1; start = source.indexOf(words[0], start + 1))
    {
        let cursor = start + 1;
        let matched = 1;

        while (matched < words.length)
        {
            const found = source.slice(cursor, cursor + maximumGap).indexOf(words[matched]);

            if (found === -1)
            {
                break;
            }

            cursor += found + 1;
            matched++;
        }

        if (matched > best.matched)
        {
            best = { matched, stuckAt: words[matched] ?? null };
        }

        if (best.matched === words.length)
        {
            break;
        }
    }

    return best;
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
            quotations.push(...findQuotations(notes).map((text) => ({ label, id, text })));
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
        .flatMap(([line, id]) => findQuotations(line).map((text) => ({ label, id, text })));
}

/**
 * Splits a quotation into the runs of words to follow. An ellipsis marks words
 * left out, however many, so each part of an elided quotation is a run of its
 * own.
 *
 * @param quotation - The quotation.
 * @returns The runs; none for a quotation with no Latin letters or digits.
 */
function splitQuotation(quotation: Quotation): Array<Array<string>>
{
    return quotation.text
        .split(/…|\.\.\./)
        .map((part) => extractWords(part))
        .filter((part) => part.length > 0);
}

/**
 * Follows a whole quotation in a paper.
 *
 * @param quotation - The quotation.
 * @param parts - The quotation's runs of words.
 * @param source - The paper's words.
 * @returns The miss, or null when the quotation was found.
 */
function findMiss(quotation: Quotation, parts: Array<Array<string>>, source: Array<string>): Miss | null
{
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    let matched = 0;

    for (const part of parts)
    {
        const match = followWords(part, source);
        matched += match.matched;

        if (match.stuckAt !== null)
        {
            return { quotation, matched, total, stuckAt: match.stuckAt };
        }
    }

    return null;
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
 * Runs the check and writes the report.
 */
function main(): void
{
    const misses = new Array<Miss>();
    const notHeld = new Set<string>();
    let checked = 0;
    let wordless = 0;

    for (const quotation of listFiles(process.argv.slice(2)).flatMap((filePath) => collectQuotations(filePath)))
    {
        const source = loadSourceWords(quotation.id);
        const parts = splitQuotation(quotation);

        if (!source)
        {
            notHeld.add(quotation.id);
            continue;
        }
        else if (parts.length === 0)
        {
            wordless++;
            continue;
        }

        checked++;
        const miss = findMiss(quotation, parts, source);

        if (miss)
        {
            misses.push(miss);
        }
    }

    const lines = new Array<string>();
    lines.push("# Quotation check", "");
    lines.push(`Checked ${checked} quotations against the papers they cite. ${misses.length} could not be matched. ${wordless} with no Latin letters were not checked.`, "");
    lines.push("A miss means the quotation's words were not found in order in the paper's corpus markdown. Read the paper before changing anything: OCR damage and conversion defects cause some misses, and a quotation translated from another language matches only if the original is in the corpus.", "");

    for (const { quotation, matched, total, stuckAt } of misses)
    {
        lines.push(`- [ ] **${quotation.label}** \`${quotation.id}\`: ${matched}/${total} words, stuck at \`${stuckAt}\``);
        lines.push(`  > ${quotation.text.slice(0, printedLength)}`);
    }

    lines.push("", "## Not in the corpus", "", [...notHeld].sort().map((id) => `\`${id}\``).join(", "), "");

    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, lines.join("\n"));
    console.log(`Checked ${checked} quotations: ${misses.length} not matched, ${wordless} without Latin letters skipped, ${notHeld.size} cited works not held.`);
    console.log(`Report: ${path.relative(root, reportPath)}`);
}

main();
