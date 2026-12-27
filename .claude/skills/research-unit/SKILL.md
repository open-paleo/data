---
name: research-unit
description: Research a rock unit from the literature by having each source paper read whole. Establishes what the unit consists of (its names, parts, and rocks moved into or out of it), then collects every statement about its age, before any age rule is applied. Use whenever the age, epochs or stages of a unit in the stratigraphic registry are being set, checked or re-evaluated.
user-invocable: false
allowed-tools: Bash Read Write Agent AskUserQuestion
---

# Research: a rock unit

This skill establishes what a unit consists of and collects what the papers print about its age. It doesn't decide the age. [`rules/ages.md`](../../../rules/ages.md) does that, and only after the user has seen the statements.

Never establish what a paper contains by searching it. A search hit shows that a paper is worth reading. A reader, a model given the whole paper and one fixed question, establishes what the paper states.

All commands below are `corpus` commands. Run them as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. They print JSON, and each has `--help`. Don't read, grep or cat files in the corpus, and don't write there: the commands do both.

Write every file this skill makes under `scratch/research/<unit-slug>/`.

## What one run covers

One run covers a unit together with every unit the registry records under it: a group with its formations, a formation with its members and beds. Their ages bear on each other, and a member dated apart from its formation can end up contradicting it. The subject is the highest unit; the units under it go into `names.json` as its parts, and the rules at step 10 are applied to every record in the family in one pass. Start from the top even when the request names a member. Where a group's formations each have a large literature of their own, ask the user whether to run each formation as its own subject.

## The two questions

Both are in this folder. Pass the file, not the name.

- `unit-definition.question.json` asks what rocks the unit consists of: who named it and its parts, and which rocks a paper moved into it or out of it. It's asked only of defining papers.
- `ages.question.json` asks for every statement that gives, implies or limits the unit's age. It's asked of every paper.

## The two depths

`corpus extract run --depth full` reads a paper twice at high effort, and a third time if the two reads disagree. `--depth tail` reads it once at low effort.

- **Full depth** is for the papers the record and its research files cite, the defining papers, and the works those papers cite for the age.
- **Tail depth** is for every other paper that prints one of the unit's names outside its reference list.

## Who runs it

Run steps 1 to 9 in a sub-agent at Opus level, so that the main session receives the report from step 9 and not the working output. The sub-agent follows this file. It can't ask the user anything: at each gate it stops and returns what the gate asks for, the main session puts the question to the user, and then sends the sub-agent the answer to carry on. Reads take minutes. The sub-agent runs them in the background, waits for them, and hands back only at a gate or when it has finished, never with a status while a job is running.

## Steps

Steps 1 to 6 establish the unit and would be the same for any question about it. Steps 7 to 9 collect its ages.

1. **Read what we already have.** Run `npm run research -- stratigraphy/<letter>/<slug>.yml` for every record in the family. Write to `cited-keys.txt` every key in those records' `references`, and every key on an Evidence line of their research files and of any topic note those files link to for an age. Leave out notes about other units and notes about a reference, and don't follow links further. Don't pass any of it to a reader: readers stay on the paper.

2. **Write the subject file.** `subject.json` holds the unit's `slug`, its `name`, and its `variants` from the registry record. Write an empty list if the record has none.

3. **Find and read the defining papers.** These are the papers that name the unit, name its parts, or move rocks into or out of it. Find them by following credits, not by searching:
   - Run `corpus extract run --depth full --no-context --question unit-definition.question.json --subject subject.json` on every cited paper the corpus holds that prints the unit's name outside its reference list. `corpus find` reports that for each paper. This question is always read without context. A paper refused for damaged table pages is handled as at step 7.
   - Where the cited papers are only age sources and credit nobody with an act on the unit, start instead from the defining papers found for the units above and below it, if those have been researched, and from the papers that `corpus find` shows printing the names of the unit's parts. Tell the user that the credits gave no starting point and which papers you started from.
   - Each answer credits earlier works with acts, and copies their reference-list entries. Take the works credited with naming the unit or a part, renaming, moving rocks in or out, changing rank, or abandoning a name. Leave out works credited only with assigning a locality, including a map of one area. Leave out works published before the unit was named, and works that name a neighboring unit without moving rocks into or out of this one: readers report the names the rocks had earlier as renames, and those aren't acts on this unit.
   - Run those entries through `corpus lookup --reference`. Read with the same command any that the corpus holds and that haven't been read.
   - Repeat with the answers from those papers, until no new work turns up. If a round would add more than five papers, stop and show the user the list.
   - A search with `corpus find` may be used to find the passage behind a credit, such as a section in which the earlier paper leaves the unit out. Show the passage to the user; don't conclude from a search that a paper lacks something.
   - Where a later paper credits an earlier one with an act and both have been read, compare them. Report each place where the earlier paper's own answer doesn't show the act, or shows something different, with both quotes.
   - The question asks about the subject only. For a part that some papers place in another unit, also run the question with that part as its own subject (a second subject file, `subject-<part>.json`) on the papers that name the part, so that acts on the part's own boundaries are collected whichever unit a paper places it in.
   - The kind the reader gives an act is only a way to sort. Readers stretch the kinds, so judge an act from its quote.
   - Where an answer lists a chart of the unit's names or parts that it couldn't read, run the same command with `--pages N`. Read at most four pages with this question before returning to the main session. When a further figure could settle a credit the text leaves open, return the list of pages and the credit each bears on; the main session decides and sends the answer. Choose charts that compare how different workers divide the unit, then columns that show its upper or lower boundary.

4. **Ask for the papers we don't have. Gate.** Before anything is read for ages, list the papers the corpus doesn't hold and ask the user whether they can be obtained. Give the full reference for each, and the reason it matters:
   - defining papers that an answer in step 3 credits with an act;
   - papers the record or its research files cite.

   List apart from those, marked as works that no read credits with an act:
   - works that the corpus doesn't hold, whose title names the unit, a part or one of its boundaries, and that several held papers cite. The passages `corpus find` returns from reference lists show them. Credits never lead forward in time, so the defining papers can all be older than the current account of the unit;
   - works that the Wikipedia article on the unit cites and the corpus doesn't hold, and the same for each part that has an article. Fetch the article's wikitext from the MediaWiki API into the scratch folder, run its references through `corpus lookup --reference`, and keep those that bear on the unit's definition or age. The article often cites newer work than the papers do. It is a list of leads only: take no age, name or text from it.

   Works that are cited only for an age come out of the reads at step 7 and are listed as leads at step 9. They don't change the context, so one arriving later means reading that paper, not the unit again.

   Papers the user obtains can credit or cite further papers, so expect more than one round of this gate.

   The user answers for each paper. If any is added, wait until the user tells you that intake is done, then go back to step 3: a new defining paper can change the names and the context. If a paper can't be obtained for now, carry on, and report at step 9 what rests on a later paper's account of it.

5. **Build the names and the context. Gate: show both to the user.**
   - `names.json` holds the unit's name and variants, the names of its parts, the names of rocks moved into it, and the misprinted forms the answers report. Include a form that the copy misreads, such as "N aashoibito", because that is what a search will find. Leave out names that would match other units' rocks, such as "lower shale" or "upper Kirtland" without the unit's name, and names of other units. `corpus find` ignores case and matches whole words, so the unit's bare name already covers "Kirtland Shale" and "Kirtland Formation". Keep a part that some papers place in another unit, and tell the user. Add spellings that turn up in the passages `corpus find` returns.
   - `context.json` is an array of sentences, one for each act that moves rocks into the unit or out of it, in the defining paper's own terms and naming the paper. Where a later paper reports an earlier worker's act and the earlier paper hasn't been read, write it as a report: "Baltz and colleagues (1966) report that Bauer (1916) assigned…".
   - Every line is sent with every paper, and a doubtful line can lead a reader to report rocks that aren't the unit's. So leave out, and list for the user as left out: an act the earlier paper was read for and doesn't show; a statement the source hedges; a move a paper recommends or prefers without making it, unless the paper assigns its own fossils or dates by the boundary it recommends, in which case the line goes in and is worded as a recommendation; a move between two parts of the unit; and an assignment of a locality or bed to a part whose name is already in `names.json`.
   - Don't put page numbers in the context lines. Keep the paper and page each line rests on in a table beside them.
   - Show the user both files. A change to the context later means every paper is read again, so settle it here.

6. **Build the reading list.** Run `corpus find --names names.json --keys cited-keys.txt --max-passages 200`.
   - **Full depth:** the cited keys the corpus holds, and every paper read at step 3, whenever it was read. Leave out a cited paper that prints none of the names, and tell the user which.
   - **Tail depth:** every other paper with at least one mention outside its reference list (`names_outside_references`).
   - **Not read:** papers that print the names only in a reference list. List them with their counts, so a wrong exclusion can be seen.
   - A passage can come back under both a book and one of its chapters. Count it once, under the chapter. Leave out a book that can't be read whole when its chapters are in the list, and a file that holds only a reference list.
   - Run `corpus qc tables --keys-file` on both lists. A damaged table can put a date beside the wrong sample in text that still checks verbatim, and repairing a page afterwards makes the paper's extractions stale. So this is the point to repair. After a repair, run `corpus find` again, because misread forms in `names.json` stop matching, and read the repaired paper again with the `unit-definition` question if it was read at step 3.
   - Ask the corpus session whether any paper on either list has a repair of its text pending, of any kind: tables, dashes, accents or page order. Wait for those repairs before step 7, for the same reason.
   - Run `corpus report outstanding --keys-file` on both lists. It names table pages that couldn't be repaired and charts that weren't transcribed. List those pages for the user, and read a chart that bears on the unit as an image at step 8.
   - Write the number of papers at each depth, the papers that can't be read whole, and the cited papers the corpus doesn't hold into the report at step 9. This is a gate only in two cases: a page has a flagged table, in which case list those pages and ask the user whether to have the corpus session repair them first; or the tail list has more than 150 papers, in which case show the counts and ask. Otherwise carry on to step 7, and don't mention tables.

7. **Read.** Run `corpus extract run --keys-file … --question ages.question.json --subject subject.json --context context.json --depth full` for the full list and `--depth tail` for the tail list, in the background. Always pass the context file. A paper with a current extraction isn't read again. A paper too long for one read is read in parts and stored as one extraction. Exit codes: 0, every paper is stored; 4, some papers failed and the rest are stored, so report the failed papers with their errors and carry on; 1, nothing was stored; 3, the usage limit refused a call, so stop and tell the user the reset time. A paper with damaged table pages that nobody has repaired is refused, and its error names the pages, the repair command and the cost. Don't work around it. List each refused paper with its pages for the user, and ask whether to have the corpus session repair it first or to read it as it is. For a paper the user says to read as it is, run it alone with `--key K --ignore-damaged-tables`. Never pass that flag with `--keys-file`, where it covers every paper on the list. Carry on with the papers that were read.

8. **Promote and read figures.**
   - Read at full depth every held work that a full-depth paper cites for the unit's age and that wasn't read at that depth. The cited works come back with reference entries; run those through `corpus lookup --reference`.
   - Read a tail paper again at full depth when:
     - it gives a stage or land-vertebrate age for the unit that falls outside the range the full-depth papers already give, such as a Maastrichtian age where they give only the Campanian. A rare term for an age inside that range, such as "Kirtlandian" beside "late Campanian", doesn't qualify;
     - it gives a date or other evidence of its own, and not one it takes from another paper. The reader's `evidence_kind` of "own" only suggests this, and readers stretch it, so promote the paper when the quote itself names a date, a fossil or a section from the unit; or
     - it gives a numerical date that no full-depth paper gives.
   - A paper that gives an age and cites nothing for it stays in the tail unless one of those applies. List such papers in the tally.
   - If more than 25 papers qualify, show the user the list with the reason for each, and ask before reading them.
   - Each extraction lists figures that carry an age the reader couldn't read from the text. For a paper at full depth, run the same command with `--pages N`. Read first the figures that show dated beds, the unit's boundaries, or a correlation chart with the unit on it. Read at most ten pages with this question before returning to the main session with the figures still unread and what each shows; the main session decides whether to read more. Return them once, as one list of every unread figure in the order you would read them, so that one answer settles them. List the figures not read in the coverage section. Statements read from an image are marked as such, and the extraction keeps a note of what each page shows. The image read is given the paper's text as well, so it doesn't confirm a text read independently.
   - A long table can lose rows between reads. Where a table carries dates for the unit and a row was found by only one read, or a later read drops rows an earlier one returned, run `--pages` on the table's pages, so that one read attends to that table alone. These pages don't count toward the figure limit.
   - Where the position of a block on a chart carries the age, also run `--pages N --image-only`. That read is sent only the image, and its statements are stored apart from the others. Report them apart too, beside what the text gives, and say when the image is a drawing the corpus made from a workbook and not the publisher's figure.

9. **Show the user the statements, and stop.** Run `corpus extract find --question ages.question.json --subject subject.json --context context.json --statements --depth full --keys <full list>` for the full-depth papers, and again with `--depth tail` and the tail list for the tally.

   **Statements from papers read at full depth.** Write them to `scratch/research/<unit-slug>/statements.md` and give the user the path. Open the file with an overview of at most one page: each age printed for the unit or a part, from oldest to youngest, with the full-depth papers that print it and the page. The overview lists what is printed and sorts nothing into claims. Use one section per paper:

   - A heading with the paper in narrative form, such as "Mull and colleagues (2003)". Take the authors from the reference store.
   - One line with how many times the paper was read, the reason for a third read if there was one, and the number of statements.
   - A table, one row per statement, numbered through the whole file:

     | # | Page | Age as printed | Subject as printed | Hedge words | Evidence | Citations | Reads | Quote check |
     | --- | --- | --- | --- | --- | --- | --- | --- | --- |

     - **Evidence** is the reader's `evidence_kind`, with a few words naming the evidence when the kind is "own". It's the reader's classification and only a sorting aid: apply the rules from the quote.
     - **Reads** is written "2 of 3": how many of the reads found the statement. For a statement read from an image, write "image, p. N".
     - **Quote check** is "verbatim", "not found" or "from image".
   - Under the table, each statement's number, page and full quote, and the evidence the paper gives where it gives any.
   - Age-term definitions in a second table for that paper.

   **Tally of the tail**: each distinct age for the unit, the number of papers that print it, and the papers. Then one row for every paper that was promoted, with the reason.
   - Count a paper once under each age it gives. Check each count against the quotes: an age given to several units or taxa at once counts only if the unit is among them.
   - Group terms only when they are the same term in other words, such as "late Campanian" and "upper Campanian". Keep "Campanian" apart from "late Campanian", and a date in Ma apart from a stage.
   - Tally a part apart from the unit when the context places it in another unit in some papers, and give the unit each paper puts it in.
   - For each age that fewer than one in ten papers give, add the page, the quote and what the paper cites for it.

   **Leads**: works that a statement cites for the age and that the corpus doesn't hold. Give the full reference and the papers that cite it. Mark those the user already answered for at step 4, and don't ask for them again.

   **Supplements not held**, listed apart from the papers: run `corpus supplements --keys` on the full-depth list. It gives, for each paper, the supplements the corpus holds under its key and the passages where the paper mentions supplementary material. A paper is a lead when none of its supplements is held and either a reader reported a supplement as holding ages for the unit or the paper cites a supplement for a date. Show the sentence around each of those mentions. Give the other papers that mention supplements as a count. A supplement the corpus holds is read like a paper, at full depth when a reader reports ages in it and at tail depth otherwise. In a supplement converted from a workbook, page N is sheet N. Order them by how many papers rely on them. Ask the user whether they can be obtained. A lead that arrives later usually means reading that one paper, not the unit again, unless it changes the context.

   **Coverage**:
   - Papers that couldn't be read whole.
   - Papers left unread because the names appear only in a reference list.
   - Statements found by only one read.
   - Quotes that weren't found in the paper, and quotes that stop in the middle of a sentence.
   - Statements whose `evidence_kind` is "none" although they list cited works. The two fields disagree, so read the quote.
   - Context lines that rest on a later paper's report of an unread original.
   - Figures the readers listed that weren't read.

   **Disagreements**: each place where full-depth papers disagree about the same rocks or the same dated bed, with the quotes side by side. Then the ages that hold for the unit only under one paper's definition of it, such as a date from a bed that one paper places in the unit and another in its neighbor.

   Don't apply any rule, and don't compare with the research file, before the user has seen this.

10. **Apply the rules. Gate: show the proposed reading before writing anything.** After the user's go-ahead, work through `rules/ages.md` and `research/methods.md` from the stored statements only, in the main session, for every record in the family. This is where you compare with the research files. To see the text around a statement, pipe its quote to `corpus quote check --key K --context`, which also gives the printed page.
    - Before stating that no paper rejects a claim, search the papers that could with `corpus find`, and say which papers the search covered. A search can show a rejection; it can't show that there is none.
    - Show the user the proposed value for each record, each alternative and what it rests on, and every place where the rules don't decide. Then show the research entries in full before writing them. A re-evaluation replaces the earlier entries on its question (see `research/README.md`).
    - A paper the corpus holds under a key ending in z, y or x has no entry in the reference store. Add one under the next free letter, from the reference as the paper itself prints it, and cite that key. Take the fields from the title page with `corpus page image`, record in `notes:` each field the copy doesn't print and where it came from, and check by DOI and title that the work isn't in the store under another key.
    - Match an author and year that a paper cites to a store key only after reading that paper's own reference-list entry. One author often has two works in one year.
    - Every work that an entry names in prose needs an entry in the reference store. Check before showing the entry, and add the store entry or leave the name out.
    - The proposal shows everything that will change: each record's values, its reference notes, any variant removed, and each stage removed with the rule that allows the removal quoted.
    - List the species whose stages would fall outside a record's proposed range. Until their own papers are read, each takes the unit's stages with `period.resolution: unit`, unless the user chooses otherwise.

11. **Ask about committing.** At a natural stopping point, ask the user whether to have the corpus session commit the new extractions. Don't run git in the corpus.

## Starting from new papers

The user may start with papers and not a unit: "I just added x, y and z". Work out which units they bear on, and show the user that list with the reason for each before running anything.

- **Units whose extractions cite the paper.** Run `corpus extract cited-by --key K` for each new key. It lists the subjects and papers whose stored statements cite it.
- **Units the paper names.** Run `npm run -s unit-names -- --flat > scratch/research/unit-names.json`, then `corpus find --names scratch/research/unit-names.json --keys new-keys.txt --only-cited`. `npm run -s unit-names` maps each name back to its registry record.

For each unit the user chooses, start at step 1. The new paper may be a defining paper.

## Resuming a run

A run can stop for days at the step 4 gate. To pick it up:

- Read the gate file and the context sources in the unit's scratch folder to see what was asked for and why.
- Check with `corpus lookup --reference` which of the requested papers have arrived.
- Run step 1 again, since the record's cited keys may have changed.
- Read again every stored read of the `unit-definition` question that `corpus extract find` reports as stale, and compare as described under the next heading.
- Treat a context the user hasn't approved as a draft, then continue from step 3.

## When a repair makes reads stale

A repair to a paper's text in the corpus makes its stored reads stale, including reads for units that are already finished.

- Read the paper again with the same question, subject, context and depth.
- Compare the new statements with those of the read it replaced: `corpus extract find` with `--with-replaced` returns both. Report only statements that differ in age, subject or act. A quote that starts or ends at a different word isn't a difference.
- When the corpus session reports that a recheck has turned quotes from found to not found, check whether any of them is quoted in a research entry or a record, and tell the user which.

## When a result is wrong

- A statement that misreports the paper: `corpus extract strike --key K --id ID --statement N --reason "…"`. The quote is remembered, and a later read that returns it arrives already struck.
- An extraction that is wrong as a whole: `corpus extract evict --key K --id ID --reason "…"`, then run it again.
- A defect in the paper's copy, such as missing pages or a bad scan: tell the corpus session. Don't work around it.

Give the reason as a full sentence. It's what the next session reads.

## What this skill doesn't do

- It doesn't read papers longer than the reader can take, or a book held as chapters. `corpus find` names the chapters to read.
- It doesn't change a question. A change to a question file needs a new version number, makes every earlier extraction stale, and is proposed to the user first.
