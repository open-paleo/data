#!/usr/bin/env node
"use strict";

/**
 * PreToolUse hook. Notices a tool call that reads paper text from the corpus
 * directly, and points the session at the corpus commands. See "Reading
 * Papers" in CLAUDE.md.
 *
 * In "warn" mode the call goes through the normal permission flow and the
 * model is given a message. In "deny" mode the call is refused. The mode
 * moves to "deny" once no skill reads corpus files directly.
 */

const process = require("node:process");

const mode = "warn";

const directReadPatterns = [
    /corpus\/markdown(\/|\b)/,
    /OPEN_PALEO_CORPUS[}"']*\/markdown/,
    /corpus\/index\/[\w.-]*\.db/,
    /--full-body\b/,
    /corpus\/scripts\/search\.py/,
];

const message = [
    "This call reads paper text from the corpus directly.",
    "Don't establish what a paper contains by searching or skimming it (CLAUDE.md, \"Reading Papers\").",
    "Use `corpus find` for a reading list, `corpus extract run` to have a paper read whole,",
    "`corpus extract show` for a stored extraction, and `corpus quote check --context` for the text around a statement.",
    "The intake-genus, intake-species, update-genus and triage-papers skills are exempt until they are converted.",
].join(" ");

/**
 * Collects the parts of a tool call that can name a file or a command.
 *
 * @param {string} toolName - The tool being called.
 * @param {Record<string, unknown>} toolInput - The tool's input.
 * @returns {string[]} The strings to test.
 */
function collectTargets(toolName, toolInput)
{
    const candidates = toolName === "Bash"
        ? [toolInput.command]
        : [toolInput.file_path, toolInput.path, toolInput.pattern, toolInput.glob];

    return candidates.filter((candidate) => typeof candidate === "string");
}

/**
 * Tests whether a tool call reads corpus text directly.
 *
 * @param {string} toolName - The tool being called.
 * @param {Record<string, unknown>} toolInput - The tool's input.
 * @returns {boolean} True when a target matches a direct-read pattern.
 */
function isDirectCorpusRead(toolName, toolInput)
{
    const targets = collectTargets(toolName, toolInput);

    return targets.some((target) => directReadPatterns.some((pattern) => pattern.test(target)));
}

/**
 * Reads the hook input and prints the hook's answer, if it has one.
 *
 * @param {string} rawInput - The JSON the harness wrote to standard input.
 * @returns {void}
 */
function answerHook(rawInput)
{
    const input = JSON.parse(rawInput);

    if (!isDirectCorpusRead(input.tool_name ?? "", input.tool_input ?? {}))
    {
        return;
    }

    const output = mode === "deny"
        ? { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: message }
        : { hookEventName: "PreToolUse", additionalContext: message };

    process.stdout.write(JSON.stringify({ hookSpecificOutput: output }));
}

let rawInput = "";

process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) =>
{
    rawInput += chunk;
});
process.stdin.on("end", () =>
{
    answerHook(rawInput);
});
