# Claude Code Instructions

## Code Style

All code in this repository — TypeScript (`scripts/`) and CommonJS workflow
scripts (`.github/scripts/`) — must follow the coding style defined in
[`scripts/CONTRIBUTING.md`](scripts/CONTRIBUTING.md).
Read it before writing or modifying any code.

Key rules that are easy to miss:

- **Allman brace style everywhere** — opening braces on their own line,
  including single-statement `if` bodies (no braceless one-liners)
- **Multi-line JSDoc** on all functions with `@param` and `@returns` tags
- **camelCase only** — no `SCREAMING_SNAKE_CASE` constants
- **Function names start with a verb** — `findResearchFile` not
  `researchFileFor`, `escapeBibText` not `bibText`; a boolean function
  reads as a question (`isCitationOfId`)
- **American spelling in code** — identifiers and comments too:
  `summarize`, `capitalize`, `catalog`, not `summarise`, `capitalise`,
  `catalogue`
- **`??` over `||`** for fallback values (nullish coalescing)
- **No abbreviated variable names** — `button` not `btn`, `element` not
  `el`, `option` not `opt`, `value` not `val`, `initialize` not `init`,
  etc. Applies everywhere including loop iterators and callback parameters
- **Collapse sequential guards into if/else** — when multiple `if` blocks
  each `return`/`continue`/`break`, chain them as `if`/`else if` instead
  of separate blocks
- **No `// ---` section dividers**
- **Exact dependency versions** — no `^` or `~` in `package.json`

ESLint enforces formatting for `scripts/` and `.github/scripts/`.
Always run `npm run lint` before considering code complete.

## Schema Changes

**Propose before building.** Never add or change a data field, a vocabulary or
the output contract, or write a CHANGELOG entry, without proposing it and
getting an explicit yes. Approval of a direction does not cover design
decisions made while implementing it. The steps that follow approval are in
[`docs/VERSIONING.md`](docs/VERSIONING.md).

## Git Workflow

**Do not stage, commit or push unless explicitly told to.** Always show
changes and wait for the user to say to commit/push.

**Change tracked files only in a worktree**, beside this checkout so that
`../corpus` resolves:

```
git fetch origin
git worktree add -b <topic> ../data-<topic> origin/main
ln -s ../data/node_modules ../data/scratch ../data-<topic>/
```

Keep the session in the main checkout and work on the worktree by its full
path; don't enter it.

Stage explicit paths. Never commit `dist/`; the Build workflow publishes it.
Committing never implies pushing. When told to push: restore generated files
(`dist/`, `dictionaries/taxonomy.txt`) and rebase on `origin/main`. Then
`npm run validate` must report 0 errors and 0 warnings, and
`npm run spellcheck`, after `npm run generate-dictionary`, must find no unknown
words. Push with `git push origin HEAD:main`.

After pushing, fast-forward the main checkout with
`git merge --ff-only origin/main`; if that fails, stop and say so. Don't stash;
worktrees share one stash list. Remove the worktree only after its work is
pushed and the user agrees.

## Generated Output and Work Tracking

**Everything generated goes in `scratch/`, and nothing in `scratch/` is ever
committed.** Reports, caches, extraction prompts, audit slices, triage
checklists — all of it is regenerable from the data plus the corpus, and the
whole directory is gitignored with no exceptions.

If something under `scratch/` turns out to be worth keeping, that is a signal
it belongs in a **GitHub issue**, not in the repository. Work items that run
long, need stopping points, or span more than a session or two are tracked as
issues; do not create a checked-in file to track them.

## Research Notes

`research/` holds the reasoning behind records: what the sources say, which
reading was adopted, and which readings were weighed and rejected. Its rules
and style guide are in [`research/README.md`](research/README.md).

- **Read before working on a record.** Run `npm run research -- <record path>`
  for every genus, clade, unit or reference-store entry in scope, and read
  [`rules/`](rules/README.md) and
  [`research/methods.md`](research/methods.md), whose rules decide record
  values across the dataset. `CONTRIBUTING.md` governs where it and
  `methods.md` differ. Do not re-propose a reading a note lists under
  **Ruled out** without new evidence; if the work reaches one, stop and raise
  it with the user.
- **Agents stay on the paper.** Extraction agents read only the paper, so
  their output reports what it says. Compare that output with the notes at
  the review gate, before anything is applied, not in the agent prompt.
- **Write after settling something.** When a session settles a question that
  was not obvious, or rejects a candidate reading, add a dated entry to the
  record's research file, or to a topic note when several records share the
  reasoning. Never change the substance of a committed entry; a
  later entry says what it supersedes. The exception is a full re-evaluation,
  which replaces the earlier entries on its question (see
  `research/README.md`). Corrections to locators, citation form
  and transcription are made in place (see `research/README.md`).

## Reading Papers

**Never establish what a paper contains by searching it.** A search hit shows that a paper is worth reading. It doesn't show what the paper states, and it can't show that a paper doesn't state something.

The corpus provides commands for this. Run them as `"${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"`.

- **Find** papers with `corpus find`. Its output is a reading list.
- **Read** a paper with `corpus extract run`, which gives a model the whole paper and one fixed question, and stores the answer. Use the stored extraction if one is current.
- **Check** the text around a statement with `corpus quote check --context`.
- Don't read, grep or cat files under the corpus's `markdown/` folder, and don't write into the corpus. Its commands do both.

Skills named `research-*` hold the procedure for one kind of question. To work out the age of a rock unit, use `research-unit`. To work out what a paper prints about a name (its etymology, who it honors, how it is said), use `research-naming`. To work out what the papers print about a genus or species (its type, diagnosis, status and placement), use `research-taxon`. At a natural stopping point, ask the user whether to have the corpus session commit new extractions.

The `update-genus` and `triage-papers` skills still read corpus files directly. Follow them as written until each is converted.

## Build & Verify

```
npm run build        # generates dist/ outputs
npm run lint         # checks scripts/ and .github/scripts/
npm run typecheck    # TypeScript type checking
npm run validate     # validates the dataset
```
