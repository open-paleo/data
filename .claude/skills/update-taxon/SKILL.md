---
name: update-taxon
description: Update an existing genus, or any of its species, from a paper about it, such as a redescription, an emended diagnosis or a newly reported specimen. Has the paper read whole with research-taxon, compares what it prints with the record under rules/taxa.md, and changes only the values the paper supports. Not for adding a genus (intake-genus) or a species (intake-species).
user-invocable: true
argument-hint: "<Genus> [species] [DOI, key or issue]"
allowed-tools: Bash Read Write Edit Agent AskUserQuestion Skill
---

# Update Taxon

Change an existing record from a paper about it, with hard stops so the user keeps review control. The rules that decide each value are in [`rules/`](../../../rules/README.md): [`taxa.md`](../../../rules/taxa.md) for status, authority, diagnosis, specimens and when an existing value may be replaced, [`ages.md`](../../../rules/ages.md#species) for a species' age, [`names.md`](../../../rules/names.md) for etymology and pronunciation, and [`research/methods.md`](../../../research/methods.md) for location and specimen numbers. This skill is the procedure; where it and a rule seem to differ, the rule governs.

Never establish what a paper contains by searching it. Papers are read whole through the `research-taxon` skill, and every check of a paper's text goes through a `corpus` command. Run those as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`. Don't read, grep or cat files in the corpus.

## Step 1 — Scope

The arguments give the genus, a species if the update concerns one other than the type species, and the paper: a DOI, a store key, or an issue that names it. If the paper is missing, ask for it.

Create a worktree as the Git Workflow in `CLAUDE.md` describes, and work on it by its full path.

Check:

- The genus record exists at `genera/<Letter>/<Genus>.yml`, and the species, if one is named, is in its `species`. If the genus doesn't exist, propose `intake-genus`; if the species doesn't, propose `intake-species`.
- Run `npm run research -- genera/<Letter>/<Genus>.yml` and read the record's research notes.

Tell the user what the paper is, from its title and abstract, and which values it could bear on: the diagnosis, the type material, the holotype's number or locality, a referred specimen, the appearance, the age, the placement or the status. A change to status, synonymy or placement is a revision, which a single paper doesn't bring about ([`rules/taxa.md`](../../../rules/taxa.md#revisions)). If the paper proposes one, say so now: the update then records the paper as one side of a `dispute`, or waits.

## Step 2 — The paper

1. **Find it in the corpus.** Run `corpus lookup --doi <DOI>`, or `corpus lookup --reference "<citation>"` for a paper with no DOI. A paper with no store entry yet has a corpus key ending in z, y or x. It is read under that key and cited under a new store key with the next free letter (CONTRIBUTING, "Reference Keys and Years").
2. **Check it is the paper.** Run `corpus find --names names.json --keys keys.txt --only-cited`, with the genus, the species and any earlier combination in `names.json`. A paper that never prints the name has landed under the wrong key: stop and ask.
3. **Supplements.** Run `corpus supplements --key <corpus key>`. A redescription often gives its measurements or specimen list in a supplement.
4. **Gate.** If the corpus doesn't hold the paper, or a supplement the paper relies on, give the user the full reference and ask whether it can be obtained. Wait until the user says intake is done.

## Step 3 — Read

Run the `research-taxon` skill, with the taxon the update concerns as its subject. For an update, its full-depth list is the new paper, the record's `erected_in` and `described_in`, and the papers cited for the values in question. At research-taxon's reading-list gate, tell the user that the list is limited this way, and ask before reading the rest of the literature. Read the rest when the paper changes the diagnosis or bears on validity, since a verdict elsewhere can decide those.

If the paper gives a new etymology or pronunciation, also run `research-naming`. If it moves the type horizon to a unit that `stratigraphy/` doesn't hold, or holds with no `stages`, ask whether to run `research-unit` for it.

## Step 4 — Compare and write

1. **Read the research notes.** Run `npm run research -- <path>` for every unit and store entry the changed values will name. Don't adopt a value that contradicts a note's Conclusion or repeats one of its Ruled out readings: show it to the user with the note.
2. **Compare value by value.** For each value the paper bears on, set out the current value, what the paper prints (quoted, with its page), the rule that decides it, and the change, if any. The rules that most often decide an update:
   - **Diagnosis.** An existing diagnosis is replaced only by an emended one ([Which diagnosis](../../../rules/taxa.md#which-diagnosis)). Write it in the form [`taxa.md`](../../../rules/taxa.md#what-goes-in-diagnostic_features) gives, and keep it where the record has it, on the genus or on the species.
   - **Type material.** Replace `material` only by a more specific account of the same specimen, or to correct an error. A redescription based on referred material changes the diagnosis but never `material` ([Type specimen](../../../rules/taxa.md#type-specimen)).
   - **A new specimen.** A referred specimen goes in `notable_specimens` only for a reason given in [Notable specimens](../../../rules/taxa.md#notable-specimens).
   - **Appearance.** `appearance.evidence: direct` needs body covering preserved with the genus's own specimens, and the paper that reports it ([Values set by convention](../../../rules/taxa.md#values-set-by-convention)). A feature such as a crest takes a tag from the `appearance` vocabulary in `schema.yml`.
   - **`described_in`.** Set it on a species when the paper redescribes its type material or gives it an updated diagnosis ([Authorities](../../../rules/taxa.md#authorities)). `erected_in` never changes for a redescription.
   - **Narrative.** Change it only where the paper contradicts it, not to mention that the paper exists.
3. **References.** Add a pointer to the paper in the genus's `references`, with a note on what it contributes to this taxon. Where it has no store entry, write `references/<letter>/<key>.yml` with the fields in this order: `id`, `authors`, `year`, `title`, `journal`, `volume`, `issue`, `pages`, `publisher`, `doi`. Add no `url` that only repeats the DOI.
4. **Research entries.** Where the update settled a question that wasn't obvious, or rejected a candidate reading, draft an entry for the genus's research file in the form `research/README.md` gives. Generate its `## References` section with `npm run research -- --references <file>`; never type it.
5. **Gate.** Show the user the comparison, the diff of the genus file, each store entry and each research entry in full. Replacing an existing diagnosis needs the user's explicit approval. **Hard stop.**

## Step 5 — Validate

Write the approved changes in the worktree, and add each source word an etymology quotes to `dictionaries/etymology-roots.txt`. Then:

```
npm run validate
npm run build
git restore dist/
npm run generate-dictionary && npm run spellcheck
git restore dictionaries/taxonomy.txt
```

Validation must report 0 errors and 0 warnings, and the spellcheck no unknown words. If either doesn't, show the output and ask whether to fix in place or revert.

Check every quotation the changed files hold with `npm run audit-quotations -- <files>`. It finds a paper the corpus still holds under a z, y or x key from the store entry's DOI. For a paper it reports as not in the corpus that the corpus does hold, pipe the quotations to `corpus quote check --key <corpus key>`. Settle any quotation not found before committing, and show any change that makes to the approved record.

## Step 6 — Commit

Stage the genus file, every store entry created for it, the research file and any dictionary change, by explicit path. Confirm with `git status` that nothing else is staged and `dist/` isn't. Show the staged diff and the message:

```
<Genus>: <what changed> from <key>

<A short paragraph in narrative citation form: what the paper reports
and which values it changed.>

Part of #<issue>.
```

Leave out the last line when no issue asked for the update. End the message with the co-author line the session's commit instructions give. **Hard stop.** Commit only after the user approves.

## Step 7 — Push

1. When the user says to push, follow the Git Workflow in `CLAUDE.md`: rebase on `origin/main`, validate and spellcheck again, push with `git push origin HEAD:main`, and fast-forward the main checkout.
2. Send the corpus session the outcome: the commit, the store key minted for any paper it holds under a z, y or x key, and anything noticed about its copy. Ask the user whether to have the corpus session commit the new extractions.
3. Ask whether to remove the worktree.

## Problems

- **A wrong copy in the corpus** (missing pages, the wrong paper, an abstract only): tell the corpus session. Don't work around it.
- **A wrong `erected_in` or `described_in`** is a data problem: correct it in this update with the user's approval, or file an issue.
- **Push rejected**: rebase on `origin/main`, validate and push again. If the rebase conflicts, stop and ask.
