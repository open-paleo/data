---
name: research-taxon
description: Research a genus or species from the literature by having each paper about it read whole. Collects every statement a paper prints about the taxon's naming, type specimen, other specimens, locality, horizon and age, diagnosis, placement, validity, synonyms, size, environment, integument, diet and locomotion, before any rule is applied. Use whenever a genus or species record is being written, checked or re-evaluated from its papers, including from the intake skills.
user-invocable: false
allowed-tools: Bash Read Write Agent AskUserQuestion
---

# Research: a taxon

This skill collects what the papers print about a genus or a species. It doesn't decide any value. [`rules/taxa.md`](../../../rules/taxa.md) decides status, diagnosis and type material, and the rules it links decide the rest, only after the user has seen the statements. What a paper prints about the name itself is collected by `research-naming`, not here.

Never establish what a paper contains by searching it. A search hit shows that a paper is worth reading. A reader, a model given the whole paper and one fixed question, establishes what the paper states.

All commands below are `corpus` commands. Run them as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. They print JSON, and each has `--help`. Don't read, grep or cat files in the corpus, and don't write there: the commands do both.

Write every file this skill makes under `scratch/research/taxon/<slug>/`.

## What one run covers

One run covers one subject: a genus, or one species. For a genus, the subject is the genus and its type species together, since most papers treat them as one. A species other than the type species is a subject of its own.

## The question

`taxon.question.json` is in this folder. Pass the file, not the name. It asks for every statement about the subject's naming, type, type material, other specimens, locality, horizon, age, diagnosis, placement, validity, synonymy, size, environment, integument, and diet or locomotion. Each statement comes with its kind, the value as printed, the catalog numbers in it, hedge words, whether the paper argues it or cites it, and the works it cites with their reference-list entries. A diagnosis character also comes with its heading and whether the paper marks it as an autapomorphy or a combination character.

It is asked without a context file.

## The two depths

`corpus extract run --depth full` reads a paper twice at high effort, and a third time if the two reads disagree. `--depth tail` reads it once at low effort.

- **Full depth** is for the naming paper, the papers the record or its research files cite, and every paper that designates a type, emends a diagnosis or rules on validity.
- **Tail depth** is for other papers that print one of the subject's names outside their reference list.

## Corpus keys and store keys

The corpus files a paper under the key it had when it was added. A paper with no store entry yet is filed under a key ending in z, y or x, which the store never uses. To find the corpus key for a store key, or for a paper not yet in the store, run `corpus lookup --doi` with its DOI, or `corpus lookup --reference` with its reference as printed. Read the paper under its corpus key. Cite it under its store key, minting a store entry under the next free letter where there is none (`rules/references.md`, "Keys"). Never rename a corpus file: the corpus session renames its files when it picks up the rebuilt `references.bib`.

## Steps

1. **Read what we already have.** Where the record exists, run `npm run research -- genera/<Letter>/<Genus>.yml`, and write to `cited-keys.txt` every key in its `references`, its `erected_in` values, and every key on an Evidence line of its research file. For a new taxon, the bootstrap's `papers-needed.md` lists the describing paper. Don't pass any of it to a reader: readers stay on the paper.

2. **Write the subject file.** `subject.json` holds the `slug` (the genus in lower case, or `<genus>-<epithet>` for a species), the `name`, and `variants`: the type species binomial for a genus, and every earlier combination and synonym the record gives.

3. **Build the reading list. Gate when a paper is missing.**
   - Put the subject's names in `names.json`: the name and every variant.
   - Map each cited key to the key the corpus holds it under (see Corpus keys and store keys), and write the corpus keys to `keys.txt`.
   - Run `corpus find --names names.json --keys keys.txt --max-passages 20`. A cited paper that prints none of the names is either about something else or filed under the wrong key. Show it to the user before reading anything; for the describing paper, stop.
   - **Full depth:** the naming paper and the cited papers the corpus holds.
   - **Tail depth:** every other paper with a mention outside its reference list (`names_outside_references`). Show the counts and ask when the tail list is longer than 25.
   - Run `corpus supplements --keys keys.txt`. A paper that mentions a supplement the corpus doesn't hold is a lead; show the sentence and ask whether it can be obtained.
   - List for the user the cited papers the corpus doesn't hold, with the full reference for each, and ask whether they can be obtained. If one is added, wait until the user says intake is done. If one can't be obtained for now, carry on, and report at step 6 what rests on a later paper's account of it.

4. **Read.** Run `corpus extract run --keys-file full.txt --question taxon.question.json --subject subject.json --depth full`, and `--depth tail` with the tail list. A paper with a current extraction isn't read again. Exit codes: 0, every paper is stored; 4, some papers failed and the rest are stored, so report the failed papers with their errors and carry on; 1, nothing was stored; 3, the usage limit refused a call, so stop and tell the user the reset time. A paper with damaged table pages that nobody has repaired is refused, and its error names the pages, the repair command and the cost. Don't work around it. List each refused paper with its pages for the user, and ask whether to have the corpus session repair it first or to read it as it is. For a paper the user says to read as it is, run it alone with `--key K --ignore-damaged-tables`. Never pass that flag with `--keys-file`, where it covers every paper on the list. Carry on with the papers that were read.

5. **Promote, follow citations and read figures.**
   - Read a tail paper again at full depth when it designates a type, gives a diagnosis, or gives a validity verdict whose `evidence_kind` is "own".
   - Each validity, diagnosis and type statement lists the works it cites, with their reference-list entries. Run those entries through `corpus lookup --reference`. Read at full depth every one the corpus holds that wasn't read at that depth. List the rest as leads at step 6.
   - Each extraction lists statements that appear only in a figure or table the reader couldn't read, such as a specimen list or a phylogeny. For a paper at full depth, run the same command with `--pages N`. Read at most ten pages before showing the user what is left unread.

6. **Show the user the statements, and stop.** Run `corpus extract find --question taxon.question.json --subject subject.json --statements --depth full --keys full.txt`, and again with `--depth tail` and the tail list. Write `scratch/research/taxon/<slug>/statements.md` and give the user the path. Group the statements by kind, and within a kind by paper, in narrative form ("Dai and colleagues (2026)"), oldest first:
   - **Naming, type and type material**, with every catalog number as printed and the page. Point out every place two statements give the same specimen different numbers.
   - **Diagnosis**, one table per paper and heading: the character, its marking, the specimen it rests on, and the page. A diagnosis that a later paper emends follows the earlier one.
   - **Validity and synonymy**, each verdict quoted in full, with its hedge words, its `evidence_kind` and what it cites.
   - **Placement**, **locality, horizon and age**, **size**, **environment**, **integument**, **diet or locomotion**.
   - For each statement: how many of the reads found it, and whether the quote was found verbatim.

   Then report coverage: papers not held, papers that couldn't be read whole, statements found by only one read, quotes not found in the paper, figures not read, and defects the readers reported. Then the leads: works cited for validity, diagnosis or type that the corpus doesn't hold, with the full reference and the papers that cite them.

   Don't apply any rule, and don't compare with the record or the research file, before the user has seen this.

7. **Apply the rules.** The skill that called this one writes the record from the stored statements only, under [`rules/taxa.md`](../../../rules/taxa.md) and the rules it links. To see the text around a statement, pipe its quote to `corpus quote check --key K --context`, which also gives the page. Where digits in a catalog number matter, look at the page with `corpus page image --key K --page N`.

8. **Ask about committing.** At a natural stopping point, ask the user whether to have the corpus session commit the new extractions. Don't run git in the corpus.

## When a result is wrong

- A statement that misreports the paper: `corpus extract strike --key K --id ID --statement N --reason "…"`. The quote is remembered, and a later read that returns it arrives already struck.
- An extraction that is wrong as a whole: `corpus extract evict --key K --id ID --reason "…"`, then run it again.
- A defect in the paper's copy, such as missing pages, a bad scan or a catalog number broken in conversion: tell the corpus session. Don't work around it.

Give the reason as a full sentence. It's what the next session reads.

## What this skill doesn't do

- It doesn't collect etymology or pronunciation. Run `research-naming` for those.
- It doesn't date a rock unit. Where the record names a unit that the registry lacks or that has no stages, run `research-unit` for it.
- It doesn't change the question. A change to `taxon.question.json` needs a new version number, makes every earlier extraction stale, and is proposed to the user first.
