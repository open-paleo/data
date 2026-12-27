---
name: intake-genus
description: Run the per-genus intake pipeline for an explicit genus name. Bootstraps a stub from PBDB/Wikipedia/Wikidata, waits for the papers to reach the corpus, has them read whole with research-taxon and research-naming, writes the record under rules/taxa.md, then promotes, commits and closes. Use when adding a new genus that is ready (its paper or ICZN ruling exists). Requires the genus name, and its GitHub intake issue number for closing.
user-invocable: true
argument-hint: "<Genus> [issue]"
allowed-tools: Bash Read Write Edit Agent AskUserQuestion Skill
---

# Intake Genus

Add one new genus, with hard stops between stages so the user keeps review control. The rules that decide the record's values are in [`rules/`](../../../rules/README.md): [`taxa.md`](../../../rules/taxa.md) for status, diagnosis, type material and the values set by convention, [`ages.md`](../../../rules/ages.md#species) for the species' age, [`names.md`](../../../rules/names.md) for etymology and pronunciation, and [`research/methods.md`](../../../research/methods.md) for location and specimen numbers. This skill is the procedure; where it and a rule seem to differ, the rule governs.

Never establish what a paper contains by searching it. Papers are read whole through the `research-taxon` and `research-naming` skills, and every check of a paper's text goes through a `corpus` command. Run those as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. Don't read, grep or cat files in the corpus.

## Step 1 — Identify the genus

The genus name and the issue number come from the arguments. If the genus is missing, ask for it and stop. Read the issue with `gh issue view <N>`: its body usually gives the describing paper's citation and DOI.

Tell the user which genus is about to be processed, then create a worktree as the Git Workflow in `CLAUDE.md` describes, and run every command in this skill from it. `staging/` is gitignored and not linked, so the staged files live in that worktree; give the user their full paths.

## Step 2 — Bootstrap

```
npm run intake-bootstrap -- <Genus> --notes "<the issue body's citation>"
```

This writes `staging/intake/<Genus>/bootstrap.yml` (seeds from PBDB, Wikipedia and Wikidata), `papers-needed.md` (the describing paper's proposed key, any sibling entries, and the fields it left unseeded) and `notes.md`. Where PBDB or Crossref resolved the describing paper, it also stages the paper's store entry under `staging/intake/<Genus>/references/`, which `promote.sh` copies into the store with the genus.

Read both files and tell the user:

- how many fields the bootstrap seeded, and the "Fields left unseeded" list;
- the proposed key, and whether it already names a store entry.

### Verify the proposed key

The bootstrap reuses a store key whose DOI matches, and keeps whole surnames. Check the rest yourself:

1. Compare the key with the issue's author and year. PBDB sometimes tracks a homonym, not the type: it gave Marsh as the authority for *Titanosaurus*, which is Lydekker's.
2. Read the sibling entries the checklist lists. For a paper with no DOI, one of them is often the paper being sought: *Wuerhosaurus* proposed `dong1973b` beside `dong1973a`, which is the paper wanted.
3. A year that only PBDB gives may be wrong, and the literature may be split, as for *Ostafrikasaurus* (2012 and 2013). Confirm it against the paper.
4. A nineteenth- or early twentieth-century name may first appear in a short notice a year or more before the full paper: Huxley's 1866 note, not his 1867 paper, named *Euskelosaurus*.

If the key is wrong, correct it in `papers-needed.md` and give the reason on the line above its checkbox. A key that names a different paper by the same author and year takes the next free letter (see Citation keys below).

### State the provisional outcome

Tell the user which outcome in [`rules/taxa.md`](../../../rules/taxa.md#status) you expect, and what would change it. If you expect a junior synonym or a nomen nudum carried on another genus, or a name that gets no record, raise it now: none of them produces a file here, so reading papers for one is wasted work.

## Step 3 — The papers

1. **Find the describing paper in the corpus.** Run `corpus lookup --doi <DOI>`, or `corpus lookup --reference "<citation>"` for a paper with no DOI. A held paper with no store entry yet has a corpus key ending in z, y or x. It is read under that key and cited under the store key (see Citation keys).
2. **Check it is the paper.** Run `corpus find --names names.json --keys keys.txt --only-cited`, with the genus and type species in `names.json` and the corpus key in `keys.txt`. A paper that never prints the name has landed under the wrong key: stop and ask. Confirm the holotype number with `corpus quote check --key <corpus key>`.
3. **Find the other papers.** Run `corpus find --names names.json` without `--keys`. It lists every held paper that prints the name, which is how a paper that comments on a new taxon's validity turns up. Run `corpus supplements --key <corpus key>` for the paper's supplements.
4. **Gate: the papers not held.** List for the user the papers the corpus doesn't hold, with the full reference and why each matters, and ask whether they can be obtained. When any is to be added, wait until the user says intake is done. The bootstrap's `papers-needed.md` is the checklist for this.

### When the describing paper can't be obtained

If the describing paper is in a hard-to-reach venue, such as a Soviet-era journal, a pre-digital Comptes Rendus or a lost conference abstract, raise it before going further. The user decides for each paper, every time:

1. try to obtain it;
2. build a record without it: each value from a published work that was read and is cited, `diagnostic_features` empty unless such a work gives a diagnosis, `type_specimen` left out unless one identifies it, and the gap noted in the intake issue;
3. defer the genus.

Never invent a specimen number, a character or a claim to fill the gap. An earlier answer doesn't carry over to a different paper.

## Step 4 — Read

1. Run the `research-taxon` skill for the genus. It reads the papers whole, follows the works they cite for validity, diagnosis and type, and stops to show the user the statements.
2. Run the `research-naming` skill for the genus. It stops to show the user what the papers print about the names.
3. If the type horizon is a unit that `stratigraphy/` doesn't hold, or holds with no `stages`, ask the user whether to run `research-unit` for it before the record is dated.

A work cited about the taxon that the corpus doesn't hold is a lead. If one would decide validity or carries the current diagnosis, list the leads for the user and offer a second round of papers. **Hard stop** when you offer one.

## Step 5 — Write the record

1. **Read the research notes.** Run `npm run research -- <path>` for every unit the record will name in `location` and every store entry it will cite. Don't adopt a value that contradicts a note's Conclusion or repeats one of its Ruled out readings: show it to the user with the note.
2. **Write `staging/intake/<Genus>/final.yml`** from `bootstrap.yml` and the stored statements, value by value, under the rules listed at the top. Every seeded value is replaced or confirmed from a statement; delete one that no statement supports. Fill `diet`, `locomotion` and `appearance` by [the conventions in `rules/taxa.md`](../../../rules/taxa.md#values-set-by-convention) unless a statement decides them.
3. **Store entries.** For each paper the record cites with no store entry, write `references/<letter>/<key>.yml` with the fields in this order: `id`, `authors`, `year`, `title`, `journal`, `volume`, `issue`, `pages`, `publisher`, `doi`. Take them from the paper and Crossref. Add no `url` that only repeats the DOI. A store entry's own `notes` hold facts about the work itself and are not published; what the paper contributes to this genus goes in the `notes` of the genus's pointer.
4. **Research entries.** Where the intake settled a question that wasn't obvious, or rejected a candidate reading, draft an entry for `research/genera/<Letter>/<Genus>.md` in the form `research/README.md` gives. Generate its `## References` section with `npm run research -- --references <file>`; never type it.
5. **Gate.** Show the user `final.yml`, each store entry, and each research entry in full. For `status`, quote the verdict that decided it. Name every seed you replaced, every value set by convention, and every supplementary paper dropped because it reports nothing about the genus. **Hard stop.**

## Step 6 — Promote and validate

```
bash .claude/skills/intake-genus/promote.sh <Genus>
```

This copies `final.yml` to `genera/<Letter>/<Genus>.yml`, with any store entry the bootstrap staged. It refuses to overwrite an existing file. Write the approved research entries and store entries, and add each source word an etymology quotes to `dictionaries/etymology-roots.txt`. Then:

```
npm run validate
npm run build
git restore dist/
npm run generate-dictionary && npm run spellcheck
git restore dictionaries/taxonomy.txt
```

Validation must report 0 errors and 0 warnings, and the spellcheck no unknown words. If either doesn't, show the output and ask whether to fix in place or revert.

Check every quotation the new files hold with `npm run audit-quotations -- <files>`. It finds a paper the corpus still holds under a z, y or x key from the store entry's DOI. For a paper it reports as not in the corpus that the corpus does hold, pipe the quotations to `corpus quote check --key <corpus key>`. Settle any quotation not found before committing, and show any change that makes to the approved record.

## Step 7 — Commit

Stage the genus file, every store entry created for it, the research file and any dictionary change, by explicit path. Confirm with `git status` that nothing else is staged and `dist/` isn't. Show the staged diff and the message:

```
<Genus>: intake from <describing key>

<A short paragraph in narrative citation form: who named the genus and
species on which specimen, from which unit and region, the age it takes,
and its placement.>

Part of #<issue>.
```

End it with the co-author line the session's commit instructions give. **Hard stop.** Commit only after the user approves.

## Step 8 — Push and close

1. When the user says to push, follow the Git Workflow in `CLAUDE.md` up to the push: rebase on `origin/main`, then validate and spellcheck again.
2. `commit_sha=$(git rev-parse --short HEAD)`, then `git push origin HEAD:main` and `git -C ../data merge --ff-only origin/main`.
3. `bash .claude/skills/intake-genus/close-issue.sh <Genus> <issue> <commit_sha>`. It comments, removes the intake sub-label and closes the issue.
4. Send the corpus session the outcome: the commit, the store key minted for any paper it holds under a z, y or x key, and anything noticed about its copy. Ask the user whether to have the corpus session commit the new extractions.
5. Ask whether to publish now. The Build workflow publishes once a day at 05:00 UTC. On a yes, run `gh workflow run build.yml --ref main`. If more intakes are queued, one build after the last publishes them all.

## Step 9 — Clean up

`rm -rf staging/intake/<Genus>`. Give the user the commit SHA and the issue URL, and ask whether to remove the worktree.

## Citation keys

Keys are `<author><year><letter>`, and append-only: a collision gives the **new** paper the next free letter, and nothing existing is renamed. When a key collides, correct it in `papers-needed.md`, and check that the new store entry and the record's `references` and `erected_in` use it.

A paper the corpus holds under a key ending in z, y or x has no store entry. Cite it under a new store key with the next free letter, and keep reading it under its corpus key until the corpus renames it.

Never rename files in the corpus. The corpus session renames them when it picks up the rebuilt `references.bib`.

## Failure handling

- **Bootstrap fails** (network down, PBDB unavailable): retry once, then show the error. Don't go on to Step 3.
- **A reader fails**: `corpus extract run` reports it in its JSON. Show the error and ask whether to run it again. A paper refused for damaged table pages isn't run again as it stands: ask the user whether to have it repaired first or read as it is.
- **Validation fails after promote**: leave the file in place, show the errors, and ask whether to fix in place or revert (`git restore` and `rm` of the new files).
- **Push rejected**: rebase on `origin/main`, validate and push again. If the rebase conflicts, stop and ask.
