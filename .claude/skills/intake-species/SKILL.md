---
name: intake-species
description: Run the per-species intake pipeline. Adds a non-type species to an existing genus YAML. Bootstraps a species-level seed from PBDB and the cached genus Wikipedia article, waits for the papers to reach the corpus, has them read whole with research-taxon and research-naming, writes the species block under rules/taxa.md into a proposed genus YAML, then promotes, commits and closes.
user-invocable: true
argument-hint: "<Genus> <species> [issue]"
allowed-tools: Bash Read Write Edit Agent AskUserQuestion Skill
---

# Intake Species

Add one **non-type species** to an **existing genus record**, with hard stops between stages so the user keeps review control. Use `intake-genus` instead when the genus has no record. The rules that decide the species block's values are in [`rules/`](../../../rules/README.md): [`taxa.md`](../../../rules/taxa.md) for status, diagnosis and type material, [`ages.md`](../../../rules/ages.md#species) for the species' age, [`names.md`](../../../rules/names.md) for etymology and pronunciation, and [`research/methods.md`](../../../research/methods.md) for location and specimen numbers. This skill is the procedure; where it and a rule seem to differ, the rule governs.

Never establish what a paper contains by searching it. Papers are read whole through the `research-taxon` and `research-naming` skills, and every check of a paper's text goes through a `corpus` command. Run those as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. Don't read, grep or cat files in the corpus.

The arguments hold the genus and the epithet (`Pinacosaurus hilwitnorum`), and an issue number if a third token is numeric. If they are missing, ask which species to add.

## Step 1 — Confirm scope

Create a worktree as the Git Workflow in `CLAUDE.md` describes, and run every command in this skill from it. `staging/` is gitignored and not linked, so the staged files live in that worktree; give the user their full paths. Read the issue with `gh issue view <N>` if there is one.

Check:

- The genus record exists at `genera/<Letter>/<Genus>.yml`. If not, propose `intake-genus` instead.
- The species isn't already in its `species`. If it is, stop.

Tell the user the genus's parent and type species, and what the issue and the cached Wikipedia article give for the new species, so the placement can be checked. Run `npm run research -- genera/<Letter>/<Genus>.yml` and read the genus's research notes.

State which outcome in [`rules/taxa.md`](../../../rules/taxa.md#status) you expect, and what would change it. Two outcomes add no species block, and are raised now: a junior synonym of a species already in the genus, which goes in that species' `synonyms`; and a species that belongs in a different genus, which goes to that genus, or to `intake-genus` if it has no record.

## Step 2 — Bootstrap

```
npm run intake-species-bootstrap -- <Genus> <species> --issue <N>
```

This writes, under `staging/intake-species/<Genus>-<species>/`, `bootstrap.species.yml` (a species block seeded from PBDB, often sparse for new taxa), `genus-current.yml` (a snapshot of the genus record) and `papers-needed.md`. It caches the genus's Wikipedia article at `$OPEN_PALEO_WD_DIR/wikipedia/<Genus>.json` as a source of leads.

Read the files and tell the user what PBDB seeded and what it didn't, the "Fields left unseeded" list, the proposed describing-paper key, whether that key already names a store entry, and any sibling entries listed under it.

### Verify the proposed key

1. Compare the author and year with the issue and the cached Wikipedia article, which usually has a section on each species.
2. If the key already names a store entry, confirm the entry's title is this species' describing paper, not another paper by the same author and year.
3. For a species first named in another genus, the describing paper is still the one that named it. It becomes `erected_in`, and the original binomial goes in `erected_as` ([`rules/taxa.md`](../../../rules/taxa.md#authorities)). List the paper that moved it as a further paper.

If the key is wrong, correct it in `papers-needed.md` and give the reason on the line above its checkbox.

## Step 3 — The papers

1. **Find the describing paper in the corpus.** Run `corpus lookup --doi <DOI>`, or `corpus lookup --reference "<citation>"` for a paper with no DOI. A held paper with no store entry yet has a corpus key ending in z, y or x; it is read under that key and cited under the store key, as `intake-genus` describes under Citation keys.
2. **Check it is the paper.** Run `corpus find --names names.json --keys keys.txt --only-cited`, with the binomial and the bare epithet in `names.json`, since a paper that names a species often abbreviates the genus after first mention. A paper that never prints the name has landed under the wrong key: stop and ask. Confirm the holotype number with `corpus quote check --key <corpus key>`.
3. **Find the other papers.** Run `corpus find --names names.json` without `--keys`, and `corpus supplements --key <corpus key>`.
4. **Gate: the papers not held.** List for the user the papers the corpus doesn't hold, with the full reference and why each matters, and ask whether they can be obtained. When any is to be added, wait until the user says intake is done. A species with a long nomenclatural history often turns on a paper that is neither the description nor the recombination.

## Step 4 — Read

1. Run the `research-taxon` skill with the species as its subject. It reads the papers whole, follows the works they cite for validity, diagnosis and type, and stops to show the user the statements.
2. Run the `research-naming` skill for the genus record. It collects what the papers print about every name in it, the new epithet included, and stops to show the user.
3. If the type horizon is a unit that `stratigraphy/` doesn't hold, or holds with no `stages`, ask the user whether to run `research-unit` for it.

If a lead would decide validity, list the leads for the user and offer a second round of papers. **Hard stop** when you offer one.

## Step 5 — Write the species block

1. **Read the research notes.** Run `npm run research -- <path>` for every unit the species block will name and every store entry it will cite. Don't adopt a value that contradicts a note's Conclusion or repeats one of its Ruled out readings: show it to the user with the note.
2. **Write `staging/intake-species/<Genus>-<species>/genus-proposed.yml`**: a copy of `genus-current.yml` with the new species block added after the existing species, and the new pointers added to `references`. Write the block from `bootstrap.species.yml` and the stored statements, value by value, under the rules listed at the top. The seeded `status: valid` is a placeholder, and every other seeded value is replaced or confirmed from a statement.
3. **The rest of the genus record.** If the genus's `narrative` calls the genus monotypic, revise it. Check each character of the genus's diagnosis against the new species ([When a species is added](../../../rules/taxa.md#when-a-species-is-added)), and show the user each one you propose to move or remove.
4. **Store entries.** For each paper with no store entry, write `references/<letter>/<key>.yml` with the fields in this order: `id`, `authors`, `year`, `title`, `journal`, `volume`, `issue`, `pages`, `publisher`, `doi`. Add no `url` that only repeats the DOI. A store entry's own `notes` hold facts about the work itself; what the paper contributes to this species goes in the `notes` of the genus's pointer.
5. **Research entries.** Where the intake settled a question that wasn't obvious, or rejected a candidate reading, draft an entry for the genus's research file in the form `research/README.md` gives. Generate its `## References` section with `npm run research -- --references <file>`; never type it.
6. **Gate.** Show the user the diff between `genus-current.yml` and `genus-proposed.yml`, each store entry, and each research entry in full. For `status`, quote the verdict that decided it. Name every seed you replaced and every supplementary paper dropped because it reports nothing about the species. **Hard stop.**

## Step 6 — Promote and validate

```
bash .claude/skills/intake-species/promote.sh <Genus> <species>
```

This replaces `genera/<Letter>/<Genus>.yml` with `genus-proposed.yml`. Write the approved research entries and store entries, and add each source word an etymology quotes to `dictionaries/etymology-roots.txt`. Then:

```
npm run validate
npm run build
git restore dist/
npm run generate-dictionary && npm run spellcheck
git restore dictionaries/taxonomy.txt
```

Validation must report 0 errors and 0 warnings, and the spellcheck no unknown words. If either doesn't, show the output and ask whether to fix in place or revert (`git restore genera/<Letter>/<Genus>.yml`).

Check every quotation the changed files hold with `npm run audit-quotations -- <files>`. It finds a paper the corpus still holds under a z, y or x key from the store entry's DOI. For a paper it reports as not in the corpus that the corpus does hold, pipe the quotations to `corpus quote check --key <corpus key>`. Settle any quotation not found before committing, and show any change that makes to the approved record.

## Step 7 — Commit

Stage the genus file, every store entry created for it, the research file and any dictionary change, by explicit path. Confirm with `git status` that nothing else is staged and `dist/` isn't. Show the staged diff and the message:

```
<Genus> <species>: add species from <describing key>

<A short paragraph in narrative citation form: who named the species on
which specimen, from which unit and region, and any taxonomic history,
such as a recombination.>

Part of #<issue>.
```

End it with the co-author line the session's commit instructions give. **Hard stop.** Commit only after the user approves.

## Step 8 — Push and close

1. When the user says to push, follow the Git Workflow in `CLAUDE.md` up to the push: rebase on `origin/main`, then validate and spellcheck again.
2. `commit_sha=$(git rev-parse --short HEAD)`, then `git push origin HEAD:main` and `git -C ../data merge --ff-only origin/main`.
3. `bash .claude/skills/intake-species/close-issue.sh <Genus> <species> <issue> <commit_sha>`, then confirm the issue closed with `gh issue view <issue> --json state`.
4. Send the corpus session the outcome: the commit, the store key minted for any paper it holds under a z, y or x key, and anything noticed about its copy. Ask the user whether to have the corpus session commit the new extractions.
5. Ask whether to publish now. The Build workflow publishes once a day at 05:00 UTC. On a yes, run `gh workflow run build.yml --ref main`. If more intakes are queued, one build after the last publishes them all.

## Step 9 — Clean up

`rm -rf staging/intake-species/<Genus>-<species>`. Give the user the commit SHA and the issue URL, and ask whether to remove the worktree or take up another species.

## Failure handling

- **Bootstrap fails** (network down, PBDB unavailable): retry once, then show the error. Don't go on to Step 3.
- **A reader fails**: `corpus extract run` reports it in its JSON. Show the error and ask whether to run it again. A paper refused for damaged table pages isn't run again as it stands: ask the user whether to have it repaired first or read as it is.
- **Validation fails after promote**: revert with `git restore genera/<Letter>/<Genus>.yml`, show the errors, and ask how to proceed.
- **Push rejected**: rebase on `origin/main`, validate and push again. If the rebase conflicts, stop and ask.
