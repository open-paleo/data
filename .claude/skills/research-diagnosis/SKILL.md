---
name: research-diagnosis
description: Work out the `diagnostic_features` of one genus, or of a batch of genera, by having each paper that diagnoses them read whole. Finds the latest diagnosis at each rank and the characters later papers reject, then proposes the entries under rules/taxa.md for the user's approval. Use whenever a diagnosis is being checked, regrouped or replaced and nothing else about the taxon is in question.
user-invocable: true
argument-hint: <Genus> [<Genus> ...] | <issue number and letter, such as "2445 A">
allowed-tools: Bash Read Write Edit Agent AskUserQuestion
---

# Research: a diagnosis

This skill finds what the papers print about how a genus and its species are diagnosed, and proposes the record's `diagnostic_features`. [`rules/taxa.md`](../../../rules/taxa.md#diagnosis) decides the values. Use `research-taxon` instead when the type, status, placement or synonyms are also in question.

A run covers one genus or a batch. The steps are the same; a single genus is a batch of one. A genus is always taken with all its species, because the rules decide which rank takes each character.

Never establish what a paper contains by searching it. Run `corpus` commands as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. Don't read, grep or cat files in the corpus, and don't write there.

## Who does what

| | Reads | Hands on |
| --- | --- | --- |
| **Reader** (`corpus extract run`) | One paper, with a fixed question | Quoted statements, stored in the corpus |
| **Coordinator** (sub-agent at Opus level) | The reading lists, the statements, single pages and paragraphs | Files in the run folder, and a report of at most 40 lines |
| **Main session** | The coordinator's report and digests, the record, the notes and the rules | The proposal to the user |

The coordinator keeps the readings out of the main session. Quotes reach the main session from the statement files, which a script writes from the corpus, never from the coordinator's own wording.

- One coordinator takes up to five genera. Start at most two at once, in one message, each with a run folder of its own.
- For a single genus, start one coordinator too: one genus can bring in fifteen papers.
- Give each coordinator the path of this file, its run folder and its genera. Tell it to follow "The coordinator's steps". Don't tell it what the record holds or what you expect it to find.

## The run folder

`scratch/research/diagnosis/<run>/<genus>/`, where `<run>` is the genus in lower case, or the batch, such as `a-01a` and `a-01b` for the two halves of the first batch of A.

| File | Written by | Holds |
| --- | --- | --- |
| `subject.json` | Coordinator | `slug`, `name`, and `variants`: every species, earlier combination and synonym |
| `full.txt`, `tail.txt` | Coordinator | The corpus keys to read at each depth, one per line |
| `index.md`, `statements/<key>.md` | `npm run diagnosis-statements` | The readings |
| `digest.md` | Coordinator | What the main session needs to decide |

## The coordinator's steps

The coordinator can't ask the user anything. Where a step leaves something open for one genus, it finishes the others and returns every question at once. It runs readings in the background, waits for them, and never returns while one is running.

1. **List the cited papers.** From each record in `genera/`, take every `erected_in`, `described_in` and `references` key, and every key on an Evidence line about the diagnosis in its research file (`npm run research -- <record>`). Take the keys only, with a command that prints nothing else. Don't pass anything from the record or its notes to a reader, and don't judge the record's current entries.
2. **Write `subject.json`** for each genus.
3. **Build the reading list** with `corpus find`, once with the binomials, once with the genus name, and once with each species' epithet alone. Papers abbreviate a genus in ways a search on the full name misses, such as "*Ad. boulahfa*". It shows which papers are worth reading and nothing else.
   - **Full depth:** the naming paper of the genus and of each species, every `described_in`, and any paper known to emend or revise a diagnosis. A review of a whole group can hold the latest diagnosis and print the name only a few times, so look for passages headed "Diagnosis" under the species' name.
   - **Tail depth:** every other cited paper that prints a name, and each paper outside the record, published after the latest known diagnosis, that prints a name beside a word such as "diagnosis" or "autapomorphy", or prints the names fifteen times or more. A field guide or encyclopedia is a reference work and never needs full depth. At most fifteen for a genus. Give the number left out in the digest.
   - Run `corpus supplements --keys` on the full list. A held supplement is read like a paper, under its own key. A diagnosis is sometimes printed only there.
   - A cited paper may be filed under a key ending in z, y or x. Run its DOI through `corpus lookup --doi` before listing it as not held.
4. **Read.** Run both depths side by side, in the background, from the repository root:

   ```
   bash .claude/skills/research-diagnosis/read-batch.sh <run-folder> full
   bash .claude/skills/research-diagnosis/read-batch.sh <run-folder> tail
   ```

   Check that the readings started. The script prints one line for each genus and fails when any of them failed: 4 means that some papers failed, 1 that nothing was stored, and 3 that the usage limit refused a call. On 3, stop and return the reset time. A paper with damaged table pages that nobody has repaired is refused, and its error names the pages, the repair command and the cost. Don't work around it. List each refused paper with its pages for the user, and ask whether to have the corpus session repair it first or to read it as it is. For a paper the user says to read as it is, run it alone with `--key K --ignore-damaged-tables`. Never pass that flag with `--keys-file`, where it covers every paper on the list. Carry on with the papers that were read.
5. **Follow what the readings show.**
   - Read again at full depth every tail paper that prints a diagnosis, or that changes or rejects a character.
   - Read a paper that a statement cites for rejecting or emending a character. Run its reference entry through `corpus lookup --reference`.
   - Repeat until nothing new turns up.
   - A full read replaces the tail read of the same paper, and can miss a statement the tail read found. Before a second read, write the statement files and copy the folder to `statements-first-read/`, since writing them again removes the old ones. Keep any dropped statement in the digest.
   - A full reread is for a paper newer than the diagnosis in use, or one that prints that diagnosis. An older paper that later diagnoses replace needs none, and neither does a dissertation whose text a later paper repeats.
   - A paper that only reports a feature in another taxon, without mentioning the diagnosis, needs no second read. The readers don't return such passages at either depth. Read the paragraph instead (step 7).
6. **Write the statement files:** `npm run diagnosis-statements -- <run-folder>`. After a second read, `index.md` lists the first one as "Not current, superseded"; that isn't a failure. The page given can be the first place the words occur, so check it before citing it. When a paper prints a character in the same words in its abstract and its diagnosis, the statement is kept only once, under the abstract, and the diagnosis looks one character short.
7. **Check what the readers can miss.** For the latest diagnosis at each rank:
   - Look at the page with `corpus page image`. Confirm the number of characters, and that each asterisk stands with the right one. A symbol can be lost in conversion, and the readers then report every character as "combination" without a warning. Put the marking you read from the page in the digest.
   - Read the paragraphs around it with `corpus quote check --context`: the sentence that explains the marking, and the remarks after the diagnosis.
   - Follow each autapomorphy into later papers. Run `corpus find` with the words for the feature beside the names, then once more with the words for the feature alone, and read the paragraphs it points to. `corpus find` marks some ordinary paragraphs as reference entries, so don't leave those out. Papers report the same feature in another taxon without mentioning the diagnosis, and the readers don't return that.
   - Where a later paper keeps the taxon, read its discussion of the taxon in the same way. Papers often reject a character without calling it diagnostic, by writing that it was misread, is damage, or is the same as in the other species.
   - Look for a verdict on the whole taxon that names no character, such as "not diagnostic" or "difficult to diagnose". The readers often don't return one.
   - Leave out the statements on a species that has since moved to another genus, and list their numbers in the digest.
8. **Write `digest.md`** for each genus, with nothing in it that isn't in a statement file, on a page you looked at or in a paragraph you read with `quote check --context`. Mark which it is:
   - **Latest diagnosis** of the genus and of each species: the paper, page and heading, the sentence that introduces it, and the file and numbers of its statements. State where a diagnosis is only repeated, or given by pointing elsewhere.
   - **Which animals it covers**, where the paper's genus includes a species or specimen that others have moved out, or leaves one out.
   - **Later changes:** each character a later paper adds, rejects, doubts or finds in another taxon, whether that paper keeps the taxon, and the statement's file and number.
   - **Conflicts:** two papers that disagree, or a paper that disagrees with itself.
   - **No formal diagnosis:** if that's so, which study of the type specimen sets the taxon apart, and where.
   - **Coverage:** papers read at each depth, papers left out, papers not held with their full reference, statements found by only one read, quotes not found, and pages looked at.
9. **Return** the path of the run folder and, for each genus, one line with the latest diagnosis and the number of later changes. Then list the papers not held, each with its full reference copied from a paper that prints it and what it could change, and the questions for the user. Leave the characters in the files.

## The main session's steps

1. **Papers not held.** Add them to `scratch/diagnostics/fetchlist.md`, under the letter, and carry on without them. Check each one first with `corpus lookup --reference`, since it may be held under a key ending in z, y or x. For each, give the full reference, the genus, what it could change, and a priority: *high* when it could change a diagnosis, and *low* when it is older than the diagnosis used or holds only data behind it. Name a *high* paper in the genus's research entry as not read. For a single genus, ask the user instead, once, whether a *high* paper can be obtained.
2. **Compare.** For each genus, read `digest.md`, the statement files it names, the record, and `npm run research -- <record>`. Don't propose a reading that a note lists under **Ruled out** without new evidence.
3. **Apply [the rules](../../../rules/taxa.md#diagnosis)**, in this order:
   - which diagnosis applies, or what to use when no formal one does;
   - which rank takes it, and whether each genus character holds for every species;
   - which characters a later paper that keeps the taxon rejects;
   - which characters are autapomorphies, which of those are hedged, and which form the combination entry;
   - the wording of each entry, which stands on its own and, on a genus, compares with nothing.
4. **Draft in a worktree**, in the record. Set `described_in` where a later paper gives a species its diagnosis. Add a store entry and a pointer for a paper the record doesn't cite yet, with the entry's fields copied from the paper or Crossref. Write a research entry only where something was settled that isn't obvious from the paper: the choice between diagnoses, a rejected character, a conflict, or the lack of a formal diagnosis. A plain regrouping needs none.
5. **Verify.**
   - `npm run compare-fields -- --except diagnostic_features <records>`: every other difference must be one you meant to make.
   - `npm run audit-quotations -- <notes>`, for each research file changed.
   - `npm run validate`, `npm run spellcheck` and, for a new store entry, its key.
6. **Gate.** Show the user the batch in one message, and apply nothing beyond the worktree before the answer:
   - first, each genus that needs a decision, with the options and a recommendation;
   - then, for every genus, the source, the proposed entries in full, and what was dropped or added against the current ones;
   - every research entry, store entry and reference note in full;
   - what wasn't read, and what rests on it;
   - the commit message and the change to the ticket.
7. **Commit** once the user approves: one commit for a batch. Pushing and the ticket need their own approval, unless the same answer gave it.
8. **At the end of a letter,** tell the user that its part of the fetch list is complete. The user fetches what can be found. Then read those papers in one final pass, reopen only the genera they bear on, and tick them off the list. Leave a paper that couldn't be found on the list, marked as such.
9. At a natural stopping point, ask the user whether to have the corpus session commit the new extractions. Don't run git in the corpus.

## When a result is wrong

- A statement that misreports the paper: `corpus extract strike --key K --id ID --statement N --reason "…"`, then write the statement files again.
- A defect in the paper's copy: tell the corpus session.
- A fault in the question: propose the change to the user. A new version number makes every earlier reading stale, so test the change on a trial first (`read-batch.sh <run-folder> <depth> <trial>`, and `--trial` on `diagnosis-statements`).
