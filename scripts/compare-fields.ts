// Lists the fields of a record that differ from its last commit, so that an
// edit to one field can't remove or change another without being seen. The
// validator accepts a record that has lost an optional field.
//
//   npm run compare-fields -- genera/O/Oviraptor.yml
//   npm run compare-fields -- --except diagnostic_features genera/A/*.yml
//
// --except leaves out the fields the edit was meant to change, at any depth.
// --against names the commit to compare with (default HEAD). Read-only.

import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import * as url from "node:url";
import * as util from "node:util";

import { parse } from "yaml";

const scriptPath = url.fileURLToPath(import.meta.url);
const root = path.join(path.dirname(scriptPath), "..");

/**
 * Names a list item by its `name` or `id`, so that adding an item to a list
 * doesn't make every later item look changed.
 *
 * @param item - The list item.
 * @param index - Its position, used when it has neither field.
 * @returns The label for the item.
 */
function labelItem(item: unknown, index: number): string
{
    if (item !== null && typeof item === "object")
    {
        const { name, id } = item as { name?: unknown; id?: unknown };

        return `${name ?? id ?? index}`;
    }

    return `${index}`;
}

/**
 * Collects every value of a parsed record under its full path.
 *
 * @param node - The value to walk.
 * @param prefix - The path of the value.
 * @param values - The map the values are added to.
 * @returns The same map.
 */
function collectValues(node: unknown, prefix = "", values = new Map<string, string>()): Map<string, string>
{
    if (node === null || typeof node !== "object")
    {
        values.set(prefix, `${node}`);
    }
    else if (Object.keys(node).length === 0)
    {
        values.set(prefix, "(empty)");
    }
    else
    {
        const entries = Array.isArray(node)
            ? node.map((item, index) => [labelItem(item, index), item] as const)
            : Object.entries(node);

        for (const [key, value] of entries)
        {
            collectValues(value, prefix === "" ? key : `${prefix} > ${key}`, values);
        }
    }

    return values;
}

/**
 * Lists the values that differ between a record's committed and current text.
 *
 * @param filePath - The record's path relative to the repository root.
 * @param commit - The commit to compare with.
 * @param exceptions - Field names whose values are left out.
 * @returns One line for each difference.
 */
function findDifferences(filePath: string, commit: string, exceptions: Set<string>): Array<string>
{
    const committed = childProcess.execFileSync(
        "git",
        ["show", `${commit}:${filePath}`],
        {
            cwd: root,
            encoding: "utf8",
        });
    const before = collectValues(parse(committed));
    const after = collectValues(parse(fs.readFileSync(path.join(root, filePath), "utf8")));

    return [...new Set([...before.keys(), ...after.keys()])]
        .filter((key) => before.get(key) !== after.get(key))
        .filter((key) => !key.split(" > ").some((part) => exceptions.has(part)))
        .map((key) => `${key}: ${before.get(key) ?? "(absent)"} -> ${after.get(key) ?? "(absent)"}`);
}

const { values: options, positionals } = util.parseArgs({
    allowPositionals: true,
    options: {
        except: {
            type: "string",
            multiple: true,
        },
        against: {
            type: "string",
            default: "HEAD",
        },
    },
});

if (positionals.length === 0)
{
    console.error("Usage: npm run compare-fields -- [--except <field>] [--against <commit>] <record>...");
    process.exitCode = 2;
}

for (const argument of positionals)
{
    const filePath = path.relative(root, path.resolve(argument));
    const differences = findDifferences(filePath, options.against, new Set(options.except ?? []));

    console.log(`${filePath}: ${differences.length === 0 ? "no other field changed" : `${differences.length} other values changed`}`);

    for (const difference of differences)
    {
        console.log(`  ${difference}`);
    }
}
