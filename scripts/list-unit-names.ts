// Open Paleo — Unit names
//
// Prints the name and variants of every unit in the stratigraphic registry,
// as JSON, for the corpus's `find` command:
//
//   npm run -s unit-names > scratch/research/unit-names.json
//
// The output maps each record's path to the names it can be printed under.
// With --flat, prints one array of every distinct name instead, which is the
// form `corpus find --names` reads.

import * as path from "node:path";
import * as process from "node:process";
import * as url from "node:url";

import { findYamlFiles, parseYaml } from "./utilities.ts";

type NamedUnit = {
    /**
     * The unit's name, without its rank word.
     */
    name?: string;

    /**
     * Other names the unit is printed under.
     */
    variants?: Array<string>;
};

const scriptPath = url.fileURLToPath(import.meta.url);
const root = path.join(path.dirname(scriptPath), "..");

/**
 * Collects the names each registry record can be printed under.
 *
 * @param registryDirectory - Absolute path to the stratigraphy directory.
 * @returns Record paths relative to the repository root, each with its names.
 */
function collectUnitNames(registryDirectory: string): Record<string, Array<string>>
{
    const names: Record<string, Array<string>> = {};

    for (const filePath of findYamlFiles(registryDirectory).sort())
    {
        const unit = parseYaml<NamedUnit>(filePath);

        if (unit.name)
        {
            names[path.relative(root, filePath)] = [unit.name, ...(unit.variants ?? [])];
        }
    }

    return names;
}

const unitNames = collectUnitNames(path.join(root, "stratigraphy"));
const output = process.argv.includes("--flat")
    ? [...new Set(Object.values(unitNames).flat())].sort()
    : unitNames;

process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);
