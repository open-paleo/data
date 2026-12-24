// Writes the stored diagnosis readings of a run as Markdown, one file per
// paper, so that the quotes reach the reviewer from the corpus and not through
// an agent's retelling:
//
//   npm run diagnosis-statements -- scratch/research/diagnosis/<run>
//
// Each taxon folder in the run holds the `subject.json` its papers were read
// with. The script writes `<taxon>/statements/<key>.md` for every paper that
// prints something, and `<taxon>/index.md`, which lists every paper with what
// it holds. --trial <name> reads a trial's results instead.

import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import * as url from "node:url";
import * as util from "node:util";

import { getCorpusDir } from "./corpus-path.ts";

/**
 * One statement of a stored reading.
 */
type Statement = {
    /**
     * The statement's number in the reading.
     */
    n: number;

    /**
     * The words as the paper prints them.
     */
    quote: string;

    /**
     * An English translation, for a quote in another language.
     */
    quote_in_english: string | null;

    /**
     * What the statement is: introduction, character, deferral, change or
     * character elsewhere.
     */
    kind: string;

    /**
     * The genus or species the statement is about.
     */
    taxon_as_printed: string;

    /**
     * The rank of the diagnosis.
     */
    rank: string;

    /**
     * The heading the diagnosis stands under.
     */
    heading_as_printed: string | null;

    /**
     * How the paper marks the character.
     */
    marking: string | null;

    /**
     * The words or symbol that show the marking.
     */
    marking_words: string | null;

    /**
     * The group within which the character is called unique.
     */
    unique_among: string | null;

    /**
     * Whether the diagnosis is new, emended or repeated.
     */
    origin: string | null;

    /**
     * The numbers of the reads that found the statement.
     */
    reads: Array<number>;

    /**
     * The PDF page the quote was found on.
     */
    page: number | null;

    /**
     * Whether the quote was found verbatim. Null for a figure.
     */
    quote_check: { found: boolean } | null;

    /**
     * Whether the statement stands or was struck.
     */
    status?: string;
};

/**
 * One paper's stored reading.
 */
type Reading = {
    /**
     * The key the corpus files the paper under.
     */
    key: string;

    /**
     * The depth it was read at.
     */
    depth: string;

    /**
     * How many times it was read.
     */
    reads: number;

    /**
     * The statements of all the reads together.
     */
    statements: Array<Statement>;

    /**
     * The answers that aren't statements.
     */
    fields: Record<string, unknown>;
};

/**
 * What `corpus extract find` returns.
 */
type FindResult = {
    /**
     * The readings that are current.
     */
    current: Array<Reading>;

    /**
     * The readings that are stale, superseded or unfinished.
     */
    not_current: Array<{ key: string; status: string; reason?: string }>;
};

const scriptPath = url.fileURLToPath(import.meta.url);
const root = path.join(path.dirname(scriptPath), "..");
const questionPath = path.join(root, ".claude", "skills", "research-diagnosis", "taxon-diagnosis.question.json");
const kindOrder = ["introduction", "character", "deferral", "change", "character elsewhere"];

/**
 * Fetches the stored readings for one taxon from the corpus.
 *
 * @param subjectPath - The taxon's subject file.
 * @param trial - The trial to read, or undefined for the ordinary readings.
 * @returns The readings.
 */
function fetchReadings(subjectPath: string, trial: string | undefined): FindResult
{
    const output = childProcess.execFileSync(
        path.join(getCorpusDir(), ".runtime", "venv", "bin", "corpus"),
        [
            "extract",
            "find",
            "--question",
            questionPath,
            "--subject",
            subjectPath,
            "--statements",
            ...(trial === undefined ? [] : ["--trial", trial]),
        ],
        {
            encoding: "utf8",
            maxBuffer: 1024 * 1024 * 512,
        });

    return JSON.parse(output) as FindResult;
}

/**
 * Prepares a value for a cell of a Markdown table.
 *
 * @param value - The value.
 * @returns The value on one line, with its bars escaped.
 */
function formatCell(value: string | null): string
{
    return (value ?? "").replace(/\s+/g, " ").replaceAll("|", "\\|").trim();
}

/**
 * Formats one paper's reading as Markdown, with a table for each taxon, kind
 * and heading.
 *
 * @param reading - The reading.
 * @returns The Markdown text.
 */
function formatReading(reading: Reading): string
{
    const lines = [`# ${reading.key}`, "", `Read at ${reading.depth} depth, ${reading.reads} time(s).`, ""];

    for (const [name, value] of Object.entries(reading.fields))
    {
        if (value !== null && !(Array.isArray(value) && value.length === 0))
        {
            lines.push(`- **${name}**: ${formatCell(JSON.stringify(value))}`);
        }
    }

    const groups = Map.groupBy(
        reading.statements,
        (statement) => `${statement.kind} | ${statement.taxon_as_printed} | ${statement.rank} | ${statement.heading_as_printed ?? "no heading"} | ${statement.origin ?? "no origin"}`);
    const ordered = [...groups].sort(([, first], [, second]) => kindOrder.indexOf(first[0].kind) - kindOrder.indexOf(second[0].kind));

    for (const [heading, statements] of ordered)
    {
        lines.push("", `## ${heading.replace(/\s+/g, " ")}`, "", "| # | Page | Quote | Marking | Marking words | Unique among | Reads | Check |", "| --- | --- | --- | --- | --- | --- | --- | --- |");

        for (const statement of statements)
        {
            const english = statement.quote_in_english === null ? "" : ` (${statement.quote_in_english})`;
            const check = statement.quote_check === null ? "image" : statement.quote_check.found ? "verbatim" : "NOT FOUND";
            const struck = statement.status === "struck" ? "STRUCK " : "";

            lines.push(`| ${statement.n} | ${statement.page ?? ""} | ${struck}${formatCell(statement.quote + english)} | ${formatCell(statement.marking)} | ${formatCell(statement.marking_words)} | ${formatCell(statement.unique_among)} | ${statement.reads.length} of ${reading.reads} | ${check} |`);
        }
    }

    return `${lines.join("\n")}\n`;
}

/**
 * Summarizes one paper's reading as a row of the index.
 *
 * @param reading - The reading.
 * @returns The table row.
 */
function formatIndexRow(reading: Reading): string
{
    const counts = kindOrder.map((kind) => reading.statements.filter((statement) => statement.kind === kind && statement.status !== "struck").length);
    const missed = reading.statements.filter((statement) => statement.quote_check?.found === false).length;

    return `| ${reading.key} | ${reading.depth} | ${counts.join(" | ")} | ${missed} |`;
}

/**
 * Writes the statement files and the index for one taxon.
 *
 * @param folder - The taxon's folder.
 * @param trial - The trial to read, or undefined for the ordinary readings.
 */
function writeStatements(folder: string, trial: string | undefined): void
{
    const { current, not_current: notCurrent } = fetchReadings(path.join(folder, "subject.json"), trial);
    const directory = path.join(folder, "statements");

    fs.rmSync(directory, {
        recursive: true,
        force: true,
    });
    fs.mkdirSync(directory);

    for (const reading of current.filter((candidate) => candidate.statements.length > 0))
    {
        fs.writeFileSync(path.join(directory, `${reading.key}.md`), formatReading(reading));
    }

    fs.writeFileSync(
        path.join(folder, "index.md"),
        [
            `# ${path.basename(folder)}`,
            "",
            "| Paper | Depth | Introductions | Characters | Deferrals | Changes | Elsewhere | Quotes not found |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
            ...current.map(formatIndexRow),
            "",
            ...notCurrent.map((reading) => `- Not current: ${reading.key}, ${reading.status}${reading.reason === undefined ? "" : ` (${reading.reason})`}`),
            "",
        ].join("\n"));

    console.log(`${path.basename(folder)}: ${current.length} papers, ${notCurrent.length} not current`);
}

const { values: options, positionals } = util.parseArgs({
    allowPositionals: true,
    options: {
        trial: {
            type: "string",
        },
    },
});

if (positionals.length !== 1)
{
    console.error("Usage: npm run diagnosis-statements -- [--trial <name>] <run-folder>");
    process.exitCode = 2;
}
else
{
    const runFolder = path.resolve(positionals[0]);

    for (const entry of fs.readdirSync(runFolder).sort())
    {
        if (fs.existsSync(path.join(runFolder, entry, "subject.json")))
        {
            writeStatements(path.join(runFolder, entry), options.trial);
        }
    }
}
