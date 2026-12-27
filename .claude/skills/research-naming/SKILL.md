---
name: research-naming
description: Research a genus name and its species names from the literature by having each naming paper read whole. Collects every statement a paper prints about what a name means, the words and language it is built from, who or what it is named for, and how it is said, before anything is written to the record. Use whenever the etymology or pronunciation of a genus or species is being set, checked or re-evaluated.
user-invocable: false
allowed-tools: Bash Read Write Agent AskUserQuestion
---

# Research: a name

This skill collects what the papers print about a name. It doesn't decide the `etymology` or the `pronunciation`. [`rules/names.md`](../../../rules/names.md) does that, and only after the user has seen the statements.

Never establish what a paper contains by searching it. A search hit shows that a paper is worth reading. A reader, a model given the whole paper and one fixed question, establishes what the paper states.

All commands below are `corpus` commands. Run them as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. They print JSON, and each has `--help`. Don't read, grep or cat files in the corpus, and don't write there: the commands do both.

Write every file this skill makes under `scratch/research/naming/<genus-slug>/`.

## What one run covers

One run covers a genus record: the genus name and the epithet of every species in it. The subject is the genus. A species named under another genus keeps its epithet's explanation in the paper that named it, so that paper is read too.

## The question

`naming.question.json` is in this folder. Pass the file, not the name. It asks for every sentence that explains the name or a species name combined with it: its meaning, the words and language it is built from, any characters or romanization printed for them, who or what it is named for, and any stated pronunciation. It also reports whether the paper has an etymology section for the name and whether it states a pronunciation anywhere.

It is asked without a context file.

## The two depths

`corpus extract run --depth full` reads a paper twice at high effort, and a third time if the two reads disagree. `--depth tail` reads it once at low effort.

- **Full depth** is for the naming papers: the paper that erected the genus, the paper that named each species, and any paper the record or its research files cite for the etymology or pronunciation.
- **Tail depth** is used only at the user's request, for other papers that print the name, when the naming papers leave a question open.

## Steps

1. **Read what we already have.** Run `npm run research -- genera/<Letter>/<Genus>.yml`. Note the record's `etymology` and `pronunciation`, for the genus and each species, and any research entry about either. Don't pass any of it to a reader: readers stay on the paper.

2. **Write the subject file.** `subject.json` holds the `slug` (the genus name in lower case), the `name`, and `variants`: each species as a binomial, and each earlier combination or synonym the record gives for them.

3. **List the naming papers. Gate when one is missing.** Write to `keys.txt`:
   - the key under `erected_in`, for the genus and for each species;
   - for a species first named under another genus, the paper that named it, from the record's references or the reference store;
   - every key on an Evidence line of a research entry about the name.

   Run `corpus find --names names.json --keys keys.txt --only-cited`, with the genus name and the binomials in `names.json`. It reports which of the papers the corpus holds and whether each prints the name. List for the user the naming papers the corpus doesn't hold, with the full reference for each, and ask whether they can be obtained. If one is added, wait until the user says intake is done. If one can't be obtained for now, carry on, and report at step 5 which names rest on a later paper's account.

4. **Read.** Run `corpus extract run --keys-file keys.txt --question naming.question.json --subject subject.json --depth full`. A paper with a current extraction isn't read again. Exit codes: 0, every paper is stored; 4, some papers failed and the rest are stored, so report the failed papers with their errors and carry on; 1, nothing was stored; 3, the usage limit refused a call, so stop and tell the user the reset time. A paper with damaged table pages that nobody has repaired is refused, and its error names the pages, the repair command and the cost. Don't work around it. List each refused paper with its pages for the user, and ask whether to have the corpus session repair it first or to read it as it is. For a paper the user says to read as it is, run it alone with `--key K --ignore-damaged-tables`. Never pass that flag with `--keys-file`, where it covers every paper on the list. Carry on with the papers that were read.
   - Where an answer lists an explanation it couldn't read from the text, such as a name printed only in a figure, run the same command with `--pages N`.
   - Where an answer reports characters of another script lost in conversion, read that page with `--pages N` as well, and tell the corpus session about the defect.

5. **Show the user the statements, and stop.** Run `corpus extract find --question naming.question.json --subject subject.json --statements --depth full --keys keys.txt`. Report, for each paper in narrative form ("Brusatte and colleagues (2009)"):
   - whether it has an etymology section for the name, and whether it states a pronunciation;
   - each statement: the name it explains, its kind, the page, the full quote, and each element with the language, meaning, and script or romanization as printed;
   - how many of the reads found each statement, and whether the quote was found verbatim.

   Then report coverage: naming papers not held, papers that couldn't be read whole, statements found by only one read, quotes not found in the paper, and defects the readers reported.

   Don't compare with the record or the research file, and don't propose anything, before the user has seen this.

6. **Compare with the record.** List, for the genus and each species, what the record's `etymology` and `pronunciation` give that no statement supports, and what the statements give that the record lacks. A statement is what one paper prints; it doesn't show that no other source gives the same thing. To see the text around a statement, pipe its quote to `corpus quote check --key K --context`, which also gives the printed page.

7. **Propose. Gate: show the proposed values before writing anything.**
   - [`rules/names.md`](../../../rules/names.md) decides both fields: what an `etymology` may give, and how a `phonetic` value and an `ipa` are written. Work through it from the stored statements only.
   - Where no paper states a pronunciation, write that in the research entry. The reasoning behind the spellings is in [`research/topics/phonetic-respellings.md`](../../../research/topics/phonetic-respellings.md).
   - Show the user each proposed value, what it rests on, and each place the statements leave open. Then show the research entry in full before writing it.

8. **Ask about committing.** At a natural stopping point, ask the user whether to have the corpus session commit the new extractions. Don't run git in the corpus.

## Many names at once

To ask only whether describing papers state a pronunciation, across many genera, run steps 2 to 4 for each genus with its own subject file, then report one row per genus: the paper, whether it has an etymology section, whether it states a pronunciation, and the quote where it does. Show the user the list of genera and the number of papers before reading, and ask when it is more than 25 papers.

## When a result is wrong

- A statement that misreports the paper: `corpus extract strike --key K --id ID --statement N --reason "…"`. The quote is remembered, and a later read that returns it arrives already struck.
- An extraction that is wrong as a whole: `corpus extract evict --key K --id ID --reason "…"`, then run it again.
- A defect in the paper's copy, such as missing pages, a bad scan or lost characters: tell the corpus session. Don't work around it.

Give the reason as a full sentence. It's what the next session reads.

## What this skill doesn't do

- It doesn't judge whether a paper's explanation of a name is right. It reports what is printed.
- It doesn't change the question. A change to the question file needs a new version number, makes every earlier extraction stale, and is proposed to the user first.
