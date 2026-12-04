---
name: update-genus
description: Backfill paper-derived fields (species.type_specimen.material, diagnostic_features) on an EXISTING genus YAML from its describing paper in the local corpus. Use when the user wants to fill missing material/diagnosis for one or more genera that already exist in genera/, or to re-extract after a corpus paper was added/fixed. Not for creating new genera (use intake-genus for that).
user-invocable: true
argument-hint: "<Genus> [citation_key]"
allowed-tools: Bash Read Write Edit Glob Grep Agent
---

# Update Genus

Fill paper-derived fields on an **existing** genus from a paper already
in the local corpus (`$OPEN_PALEO_CORPUS/markdown/<key>.md`). Scope:
`species.type_specimen.material` and top-level `diagnostic_features` (the same
fields the per-letter backfill handles). The apply script never overwrites an
existing value; see "When the record is already filled" for replacing one.

The split between **extract** (LLM, produces a reviewable JSON) and
**apply** (deterministic, string-level YAML edit) is deliberate — review
the extraction before applying.

## When to use which entry point

- **One or a few genera** (the common case now that bulk backfill is
  done): build a custom prompt per genus pointing at the correct
  markdown (below).
- **A whole letter** at once: `npm run build-extraction-prompts -- --letter X`
  writes `scratch/extraction-prompts-X.jsonl` (one ready prompt per
  queued genus, keyed off each genus's describing paper — `described_in`
  if set, else `erected_in`). Dispatch each row's `prompt` to a Sonnet
  agent.

## Authority model: erected_in vs described_in

Each species carries **`erected_in`**, the paper that named it, and may carry
**`described_in`**, a later redescription or updated diagnosis (CONTRIBUTING).
`build-extraction-prompts` targets `described_in` if set, else `erected_in`.
When the naming paper uses another binomial (`erected_as`), tell the agent so
in the prompt ("treated as *Megalosaurus bredai* in this paper").

The `described_in` target must resolve to a **reference-store** entry
(`references/<letter>/<key>.yml`) and be cited in the genus's
`references:` list as an `{id, notes?}` pointer. If that descriptive
paper is not yet in the store, create its `references/<letter>/<key>.yml`
(canonical fields; no DOI-pointer `url`, no `notes`) and add the pointer
to the genus's `references:` before validating — and stage the new store
file together with the genus file when committing.

## Per-genus flow

1. **Pick the source paper.** Read the genus YAML; choose the markdown
   key — the species's `described_in` if set, else its `erected_in`.
   Confirm `$OPEN_PALEO_CORPUS/markdown/<key>.md`
   exists and is substantive (not an abstract/fragment). If it is
   missing or wrong, stop and tell the user. A bad local copy is
   reported to the local corpus, not in a GitHub issue.

   Run `npm run research -- genera/<Letter>/<Genus>.yml` and read the
   output, `rules/` and `research/methods.md` before reviewing the extraction (the
   agent itself reads only the paper). A specimen note can show that the
   recorded number is a field number or that a compilation's form was
   rejected.

2. **Dispatch a Sonnet extraction agent** that reads ONLY that markdown
   and writes JSON to `scratch/extractions/<Letter>/<Genus>.json` with
   this schema (it is gitignored scratch):
   ```
   {"genus","species","described_in","holotype_material":"≤200 chars, drop
    catalog numbers","diagnostic_features":["3–6 autapomorphy bullets"],
    "binomial_in_paper","paper_quality":"primary|review|popular|translation|other",
    "notes"}
   ```
   Tell it: do NOT invent; `null`/`[]` when absent; focus only on the
   target taxon if the paper covers several; write an `EXTRACTION FAILED`
   sentinel if the markdown is empty/boilerplate.

3. **Review** the extraction:
   - The recorded `specimen_id` is the number the describing paper gives
     as the holotype, not a paratype's or a referred specimen's. If it
     differs, stop and raise it. Material describes that specimen; trim
     any embedded catalog numbers and locality/collector tails; null a
     value that is only a bare specimen number.
   - Diagnosis bullets are autapomorphies, not clade-shared traits;
     condense to 3–6; American English (e.g. armour→armor).
   - Spot-read the markdown if anything looks off.
   - Nothing contradicts a research note's Conclusion or repeats a Ruled
     out reading. If it does, raise it with the user rather than applying.

4. **Spellcheck the JSONs before apply** (catches typos + AE early):
   ```
   npm run spellcheck-extractions -- --letter X
   ```
   Fix `suspicious` shapes in the JSON; add genuine `likely terms` to
   `dictionaries/paleo-vocab.txt`, then `npm run generate-dictionary`.

5. **Strip specimen IDs, then apply** (strip edits JSONs, so it runs
   BEFORE apply):
   ```
   npm run strip-specimen-ids -- --letter X            # dry-run
   npm run strip-specimen-ids -- --letter X --apply
   npm run apply-paper-fields -- --letter X            # dry-run
   npm run apply-paper-fields -- --letter X --apply
   ```
   Apply skips `review`/`popular` quality, sentinels, and already-filled
   fields.

6. **Validate & lint:** `npm run validate` (0 errors; no new warnings),
   `npm run lint`. Run `npm run audit-quotations` on the files touched,
   and settle any quotation it can't find before showing the diff. Then
   show the diff and wait for the user before committing.

## When the record is already filled

- If the species has a `described_in`, extract from it and from the naming
  paper, in separate agents. Use the amended diagnosis, and keep the naming
  paper's holotype and locality where the redescription doesn't refine them.
- Replace `material` only with a more specific account of the same specimen, or
  to correct an error, and say so when showing the diff. Replace
  `diagnostic_features` only when a paper publishes an amended diagnosis, and
  only once the user approves it.
- Edit a narrative only where the redescription contradicts it, not to mention
  that the redescription exists.
- Don't prefix a feature with its rank or species in brackets. Where a scope
  needs stating, write it in words ("In the type species, …").

## Notes

- Extraction artifacts under `scratch/extractions/` and the
  `extraction-*`/`extracted-*` files are gitignored scratch.
- Corpus-quality problems (missing, wrong or abstract-only markdown) are
  reported to the local corpus, not in a GitHub issue. A wrong
  `described_in` or `erected_in` is a data problem: correct it or file an
  issue.
- `erected_in` is the species authority — do not repoint it to a
  descriptive paper. Record a differing descriptive source as
  `described_in`, which falls back to `erected_in` when omitted.
