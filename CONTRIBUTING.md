# Contributing to Open Paleo

Thank you for your interest in contributing to Open Paleo. This is a community-maintained scientific dataset, and every contribution — whether a new genus, a corrected classification, or a better description — makes the dataset more complete and more useful.

## How to Contribute

To contribute, open a pull request that edits the YAML data files directly. Automated validation checks every change before it can be merged. See the schema and existing entries under `genera/` and `clades/` for the expected shape, and `references/` for the citation store.

## Scientific Rigor

This is a scientific dataset. All taxonomic data must meet the following standards:

- **All data must be backed by published scientific literature.** Every addition or change to taxonomy, species status, or clade definitions must include at least one reference to a peer-reviewed paper, monograph, or established scientific database. Personal opinions, blog posts, social media, and an LLM's recall of the literature are not acceptable sources; see [AI and LLM Use](README.md#ai-and-llm-use).
- **Follow broad consensus, not the latest paper.** A placement or revision is adopted once the field has taken it up, not when a single new analysis proposes it. See [Taxonomic Disputes and Consensus](#taxonomic-disputes-and-consensus) and [How genera are placed in the tree](#how-genera-are-placed-in-the-tree).
- **Record live debates honestly.** A disagreement that is still live in the literature, over a taxon's validity, placement or age, goes in the record's `dispute:` block with the sources on each side. When a taxon's `status` is `disputed` is set out in [`rules/taxa.md`](rules/taxa.md#status). Do not present one side of an active debate as settled fact. A superseded synonymy, a replacement name or a verdict later work repeats is history: it goes in the reference notes. Open the summary on the first position and who holds it, and keep any account of the placement to a clause.

## Flagged Publication Sources

Open Paleo maintains a list of publishers and journals that warrant additional scrutiny before being cited, stored in [`flagged-sources.yml`](./flagged-sources.yml). The list mirrors the Standalone Publishers and Standalone Journals from [Beall's List](https://beallslist.net/) — filtered to paleontology's scientific neighborhood — plus a small number of community-added sources (e.g. MDPI) that are no longer on Beall's active list but remain contested.

Flagged sources are **not banned**. When a reference cites a flagged publisher or journal, the validator emits a warning and the PR automation posts a comment asking the reviewer to confirm that the specific citation is acceptable (widely cited, peer-reviewed in practice, no red flags in the paper itself). Many individual papers from flagged publishers are perfectly sound — the flag signals "look more carefully," not "reject."

**Proposing additions or removals.** Open a PR that edits `flagged-sources.yml` with a brief justification — link to the relevant Beall's update, community discussion, or retraction notice. Additions to the `open_paleo_additions:` blocks should carry a `reason:` field. Periodic re-syncs with the upstream Beall's List are done manually by maintainers.

## Taxonomic Disputes and Consensus

Open Paleo maintains a single phylogenetic tree. We do not maintain competing trees or alternative placements within the data itself.

When a newly described taxon is added, and when a revision of a named one is adopted, are set out in [`rules/taxa.md`](rules/taxa.md#adding-a-new-taxon). The consensus policy governs revisions; it is not a barrier to adding newly described taxa.

If you believe a **revision** has reached consensus and should be reflected in Open Paleo, [open an issue](../../issues/new) with references showing community adoption — not just the original proposal.

## How genera are placed in the tree

Every genus in `genera/` sits at a `parent:` clade that reflects the
**least-inclusive placement the published literature agrees on** — no more
precise than the sources support. The tree was assembled by a systematic,
source-first pass over every genus; the principles below govern both that pass
and any future placement change.

- **Trace every placement to a primary source.** A genus's parent and any
  `dispute:` note must derive from an inspected phylogenetic analysis,
  redescription, or naming paper — never from recall or from an unsourced prior
  tree.
- **Place at the least-inclusive *uncontested* clade.** When analyses disagree
  between clades A and B, the genus is parented at the lowest clade both accept
  (often an *incertae sedis* position within a backbone node such as `Tetanurae`
  or `Neosauropoda`), and the finer disagreement is recorded in a `dispute:`
  block rather than resolved by picking a side.
- **An unflagged parent means outside its subclades.** `parent: X` with no
  `placement` says the genus is inside X *and outside every named subclade of
  X*, as the agreed analyses recover it: a basal member of X. When membership
  in X is agreed but the genus's position relative to X's subclades is not, set
  `placement: incertae sedis`. The rule above picks X; the flag records whether
  the agreement goes any further. A nomen dubium parented at the broadest node
  its material supports therefore carries the flag.
- **The children of a clade are unordered.** The tree holds only named clades,
  as in a taxobox; it has no unnamed nodes. Listing several subclades and
  genera under one clade says nothing about which of them are closest to each
  other. Finer relationships within a clade go in `dispute:` prose and
  reference notes, not in the tree.
- **Adding a subclade is a claim about its parent's genera.** Under the rule
  above, a new clade under X places every unflagged genus at X outside it. When
  adding one, review the genera directly under X: move its members into the new
  clade, and flag any whose side of it is unknown.
- **Weigh independent analyses, not papers.** A reused matrix is one data point;
  recency, taxon and character sampling, and dedicated-versus-incidental scope
  all matter. A single new study is *reflected* in a dispute, but only *adopted*
  as the parent once it has stood unchallenged and been taken up by later work
  (see [revisions](rules/taxa.md#revisions)).
- **A reference work is not a side of a dispute.** An encyclopedia, field guide
  or edited compendium reports a position rather than testing it, and may
  predate the papers that matter. Cite primary works for every position, above
  all the one `parent` takes. Leave a reference work out of a summary unless it
  adds something they don't, such as how a name is used. Where one reports its
  own analysis, definition or diagnosis, whether throughout or in a single
  chapter, it is a primary work for that.
- **Clades earn their place.** A named clade is kept only where it is a useful,
  currently-used node containing at least one genus; monotypic and empty clades
  are collapsed into the level above, and so is a tribe unless it holds several
  genera and current work uses it. A clade whose own higher position is contested
  carries that dispute once, in its `clades/` file, not smeared across its
  members. Use is judged from current work. An analysis published before a clade
  was named is not evidence against it, and a valid clade is never dropped
  because its naming paper is hard to find.
- **Every clade gives its `rank`.** A family-group name's ending fixes its rank
  (ICZN Article 29.2): -oidea superfamily, -idae family, -inae subfamily, -ini
  tribe. Every other clade is `unranked`, including names once used at a
  Linnaean rank such as Stegosauria or Ceratopsia. The validator checks the
  rank against the name.
- **Nomina dubia and untested taxa are placed conservatively.** They are
  parented at the broadest node their material supports, with `placement:
  incertae sedis` where their position among its subclades is unknown. They
  get a `dispute:` block only for a live disagreement, such as rival
  placements. Being undiagnosable is not one unless someone argues the name
  is valid, and a passing "may be valid" is not an argument.

Clade authorities are recorded as `erected_in` (the nomenclatural-act paper)
and, where different, `described_in` (the authoritative diagnostic source), both
taken from the literature rather than from a taxobox.

- **Family-group names follow coordination.** For a superfamily, family,
  subfamily or tribe, `erected_in` is the paper that first established the name
  at any of those ranks: Stromer's Spinosauridae is the authority for
  Spinosaurinae, and Powell's Saltasaurinae for Saltasauridae and
  Saltasauroidea. An unranked clade has no coordination; its `erected_in` must
  use the name itself. A name taken from an unranked clade by changing only its
  suffix keeps that clade's authority (Microraptorinae, from Senter and
  colleagues' 2004 Microraptoria).
- **A corrected misspelling keeps the original authority.** For a name the
  ICZN governs (a family-group name, a genus or a species), correcting an
  incorrect original spelling is a justified emendation, and the corrected
  name "retains the authorship and date of the original spelling" (Art.
  33.2.2): `erected_in` stays the paper that first published the name, and the
  original spelling is listed under `synonyms`. A name the Code does not
  govern, above the family group or unranked, credits the paper that
  published its current spelling. A misprint corrected later is not a new
  spelling: the name keeps the paper that printed it (Ceratosauria, printed
  "Cerastosauria" in Marsh 1884).
- **`described_in` gives a definition or a diagnosis.** It points to a paper
  that defines the clade or diagnoses it. A paper that only recovers the clade,
  tests its membership or applies a definition published elsewhere does not
  qualify; without a qualifying paper, leave `described_in` out. If a
  definition first appeared only in an online database, `described_in` is the
  first printed, peer-reviewed paper that publishes it (Brusatte and Sereno
  2008 for Carcharodontosauridae).

Genus and species authorities (`erected_in`, `erected_as` and `described_in`) are set out in [`rules/taxa.md`](rules/taxa.md#authorities), and the taxon a synonym is listed on in its [Synonyms](rules/taxa.md#synonyms) section.

## Neutrality and Good Faith

- **No nomenclatural advocacy.** This project records the state of published taxonomy — it does not take sides in naming disputes. Do not use contributions to promote or suppress a particular name, author, or taxonomic opinion. If you have a personal stake in a naming dispute, disclose it. An argument that a name is a homonym, unavailable or in need of an ICZN case is not recorded until the Commission rules or usage settles. A case before the Commission goes in `iczn_cases`. A live debate over a taxon's validity goes in `dispute:` as usual, and may mention such an argument where it is part of that debate.
- **No personal attacks or grudges.** Disagreements about taxonomy are welcome — they are a normal part of science. Disagreements about people are not. Do not use issues, PRs, or commit messages to disparage researchers, authors, or other contributors.
- **Assume good faith.** If a contribution contains an error, assume it was an honest mistake. Correct it with a reference, not a lecture.

## Contribution Quality Standards

- **One change per issue/PR.** Add one genus, correct one taxonomy. This keeps review manageable and git history clean. Batch contributions (e.g., "add 50 genera") should be discussed in an issue first.
- **Fill in as much as you can.** The more complete a contribution (location, formation, references, a narrative), the more useful it is. Partial contributions are accepted — someone else can fill in the gaps later — but do not submit empty shells.
- **Write narratives in your own words.** The build writes each genus's and unit's published description from its fields; a `narrative` adds context no field holds. Never copy or closely paraphrase another source: Wikipedia's text, for instance, is CC BY-SA 4.0 and cannot be published under this dataset's CC BY 4.0. Change a narrative only where a later paper contradicts it, not to mention that the paper exists.
- **Notes are published prose.** Every `notes` field in a genus, clade or stratigraphy record is in the published dataset, and consumers may show it beside the value it annotates: a citation, a location, a specimen number, a ruling. Hold it to the narrative standard (your own words, the citation rules, American English) and write it for a reader who sees only that value. Say what the cited work contributes, or why the value is what it is, in terms of the value itself ("the formation", "the holotype"), never "the record", a field name, or how we worked. Scope a claim that something is missing to the works cited ("none of the works cited dates the transfer"). A reference note may open on its verb, with the work as its subject ("Named the family."). A pointer that is there because the work is the authority needs a note only when something wants explaining: the name was printed at another rank or spelling, the work named the genus but not the species, or there is a nomenclatural complication. Every note ends with a period. Record text is plain: no markdown, HTML or wiki markup, so a name is never italicized. Validation enforces the ending and rejects talk of the record, of what was read, and of workflow outside quoted text. A reference-store entry's own `notes` are not published: they hold facts about the work itself (its language, its editions, the forms it is cited in) for maintainers, never what it contributes to a record, and the same rules apply to them.
- **Write for a general audience.** Narratives should be accessible to an interested non-specialist. Avoid unexplained jargon. Technical diagnostic features belong in the `diagnostic_features` field, not the description.
- **American English.** All editorial prose — `narrative`, `etymology`,
  `dispute`, `diagnostic_features`, `type_specimen.material`, `synonyms[].reason`,
  `references[].notes` — uses American spellings (color, center, behavior,
  meter, fiber, defense, catalog, analyze, paleontology, recognize, etc.).
  Proper-noun metadata — paper and book titles, journal names, publisher
  names, author names, institution names, place names — is preserved
  verbatim from the source, even when that means embedded British
  spellings (e.g. *Acta Palaeontologica Polonica*, Royal Tyrrell Museum
  of Palaeontology, Australian Opal Centre). The `American English`
  validation check enforces this on editorial fields and ignores
  metadata fields.
- **Etymology and pronunciation.** What an `etymology` may give, and how a
  `phonetic` value and an `ipa` are written, are in
  [`rules/names.md`](rules/names.md).
- **Citations and the reference store.** How a paper is cited in prose, and
  how an entry in `references/` is keyed, dated and filled in, are in
  [`rules/references.md`](rules/references.md).
- **English only.** All text content (descriptions, notes, commit messages, issues) should be in English for consistency.
- **Write about the literature, not the files.** Editorial prose states what
  sources say about a taxon or unit. It does not describe the dataset itself:
  not "recorded here", "the arrangement adopted here" or "this entry", but
  the placement and its source ("placed within Lithostrotia following
  Carballido and colleagues (2022)"). A claim that no source says something
  is scoped to the works cited ("none of the works cited for this taxon").
- **No gendered pronouns for people.** Name the person, use "they", or
  restructure the sentence, so prose never assigns a gender its source does
  not state. A quotation keeps its source's wording.
- **One dash style.** A dash in prose is a spaced em dash ( — ); a range
  takes an unspaced en dash (Aptian–Albian, 163–145 Ma).
- **`-like` compounds take a hyphen.** Write "bird-like", "blade-like",
  "cup-like", not "birdlike" or "cuplike". Established words that are not
  built that way (unlike, alike, lifelike) are unaffected, and a quotation
  or a title keeps its source's form.
- **A spelling cited as a spelling is quoted.** A misprint, an original
  spelling or a variant rendering that the prose mentions, rather than uses
  as a name, goes in double quotes: misprinted as "Cerastosauria", corrects
  the original spelling "Cinodon". It is the source's text, so the spelling
  and American English checks pass over it, while the same word anywhere
  else is still checked.

## Names and Language

Open Paleo is the core dataset, meant to be consumable by everyone, so its
**prose is American English**. Names are a different matter, and the rule is
not "translate everything":

> **Prose is English. Names are whatever the English-language literature calls
> them.**

Translating a name manufactures a form that appears in no paper and no
registry, which makes the data *harder* to reconcile, not easier. So the test
for any name is empirical rather than linguistic: **what do English-language
papers actually print?** When that is unclear, count how many papers in the
reference literature use each form — independent adoption, not raw
occurrences, so one paper repeating a name fifty times cannot outvote twenty
papers.

How that resolves per field:

| Field | Form | Why |
|---|---|---|
| `location.formation` | Whatever English-language papers print, which is usually a local proper noun with an English rank word (`Posidonia Shale`, `Solnhofen Limestone`) but is sometimes the native name outright (`Marnes de Dives`, `Obernkirchen Sandstein`) | The unit's name is set by its stratigraphic literature, not by us |
| `location.region` | An ISO 3166-2 code (`DE-BY`); the build resolves it to the English subdivision name | An external registry settles spelling, rank words and exonyms in one move |
| `institution` names | **Native form, never translated** (`Bayerische Staatssammlung für Paläontologie und Geologie`) | A registered entity name is not a description; the code is the key and the name is display text |
| Reference `title` | **Native form, with a bracketed English gloss** — `Gadrozavry Kazakhstana [Hadrosaurs of Kazakhstan]` | A title is a retrieval key: translate it away and the reader cannot find the paper. Brackets marking a supplied translation are the ISO 690 and Crossref convention |
| Descriptions, notes, dispute prose | American English | These are prose, not identifiers |

A formation in Mongolia takes the form in Benton and colleagues' (2000)
gazetteer where it lists one; the forms papers print are `variants`. A member,
or a formation the gazetteer doesn't list, takes the form the literature prints.

**Do not "fix" a native name to an English one without checking.** All eight
formation names in the dataset that carry a non-English rock-type word were
tested against the reference literature, and English-language papers use the
French or German form for **every one of them** — including cases where an
English rendering exists but is rarer (`Calcaires de Caen` 3 papers vs
`Caen Limestone` 2; `Marnes d'Auzas` 5 vs `Auzas Marls` 1). Beware false
positives when counting: "Blue Marls" turns up in two papers, but as a
description of Isle of Wight beds and as a different unit in the Aude —
neither is the Sisteron `Marnes bleues`.

Full translations of prose belong in downstream forks (`data-fr`, `data-es`,
`data-de`), which is precisely why the core carries identifiers rather than
glosses.

## Type Specimens and Notable Specimens

What a `type_specimen` block holds, when a catalog number is recorded as miscited, and what `notable_specimens` lists are set out in [`rules/taxa.md`](rules/taxa.md#specimens). How a specimen number is written is in [`research/methods.md`](research/methods.md).

## Institution Registry

Every `type_specimen.institution` value must be a key in
[`institutions.yaml`](./institutions.yaml).

The [Sabaj MASTER LIST](https://doi.org/10.1643/ASIHCODONS2020) (the
current version — see the `institutions.yaml` header for the one used in
the last full audit) is the **canonical authority** for which code
denotes which institution. Prefer Sabaj's current code for an
institution, and keep any superseded codes as `aliases` so existing
specimen-number prefixes still resolve. Two cases fall outside Sabaj and
are handled locally: (1) institutions **absent** from Sabaj (many
smaller or regional museums) — choose a sensible code from the describing
literature; and (2) **collisions**, where one code denotes two genuinely
different institutions — disambiguate with the ISO-suffix rule below
rather than adopting Sabaj's single owner.

When two institutions share an abbreviation, both entries are
disambiguated with an
ISO-3166-1 alpha-2 country suffix: `<CODE>-<ISO>` (e.g. `MCNA-AR` for
the Mendoza museum, `MCNA-ES` for the Vitoria-Gasteiz museum). No bare
key may remain when a collision exists — adding a new colliding entry
must also rename the existing one, in the same commit.

For within-country collisions, extend the suffix with a city or
institution-type fragment (e.g. hypothetical `MNCN-ES-MAD` vs
`MNCN-ES-BCN`). Colocate disambiguated entries in `institutions.yaml`
so the collision is visible at the source.

## Stratigraphic Registry

Every lithostratigraphic unit named in a record's `location` (`group`,
`formation`, `member`, `bed`) has an entry in
[`stratigraphy/`](./stratigraphy), one file per unit under a letter
directory, named after the unit. The `name` field is the unit's name with
the rank word dropped and any lithology word kept: `Morrison`,
`Navajo Sandstone`. Where two different units share a name, the key takes a
country suffix in parentheses.

Beds are the exception: a bed is listed in the `beds` of its nearest
containing unit, not in a file of its own. A bed's label usually means
something only within one section, quarry or numbering scheme (`83` is a
bed of one measured section at Langenberg, `L9` one of Stewart's numbered
plant debris beds in the Wessex), so it is identified by its parent plus its
name and is printed exactly as the literature gives it. A nested bed takes
the same fields as any entry except `rank` and `parent`, which its position
implies. A record's `bed` resolves among the beds of its member, or of its
formation or group where it names no member. A bed that no source places in a
larger unit keeps a file of its own, with `rank: bed` and no `parent`.

An entry records what the primary literature says about the unit. Every value
cites the paper it came from, and the reference note quotes that paper's own
words, in English translation where the paper is not written in English:

- `rank`: supergroup, group, subgroup, formation, member or bed. Omitted when
  no source states one.
- `informal`: true when the unit was established informally.
- `parent`: the containing unit. Containment is stored only on the child.
- `lithology`: optional. What the unit is made of, as a short phrase that
  completes "It consists mainly of …" ("red mudstone and fine-grained
  sandstone"), in your own words. Take it from a paper that describes the
  whole unit, cite that paper, and end its reference note with "Source of the
  lithology." Do not quote the description; the paper is the source.
- `variants`: other names papers print for the unit, including another
  romanization or a spelling replaced by an orthographic reform. Not
  typographic differences (spacing, hyphens, case, diacritics), misspellings,
  rank words, rank claims or our own translations.
- `period` and `stages`: the unit's age, decided by the rules in
  [`rules/ages.md`](rules/ages.md).
- `narrative`: optional. The build writes every unit's description from its
  record (name, rank, parent, age, where species records place it, the units
  within it, its variants and the dinosaurs recorded from it), so it stays
  current as the record changes. A `narrative` is published after it, for
  context the record cannot hold, in your own words, never copied from
  another source.
- `dispute`: disagreement that is still live in the literature. A superseded
  name or dating is not a dispute; the older paper belongs in the reference
  notes.

## Process

- **Open a pull request** that edits the YAML data files directly, and make sure `npm run validate` and `npm run spellcheck` pass.
- **Do not modify `tree.yml` without discussion.** Changes to the clade hierarchy affect every genus in the affected subtree. Open an issue first to discuss the change and its justification.
- **Respect the review process.** Every PR runs automated validation, and PRs are reviewed by maintainers before merge — changes that affect the tree structure especially so. Do not pressure maintainers to merge faster.

## Local Development Setup

The [Development](README.md#development) section of the README gives the setup steps and the commands pull requests must pass. Running `npm run validate` and `npm run spellcheck` locally before submitting catches formatting errors, missing references, and schema violations early.

### Paper corpus and working directory

The maintainer-facing audit scripts (`audit-cited-papers` and `audit-quotations`) and the Claude Code skills under `.claude/skills/` read from a local paper corpus that is **not** stored in this repo. By default
they assume two sibling directories next to your `data/` checkout:

```
your-workspace/
├── data/                 (this repo)
├── corpus/               (paper corpus)
│   └── markdown/{citation_key}.md
└── open-paleo-wd/        (Claude working directory, e.g. Wikipedia cache)
    └── wikipedia/{Genus}.json
```

If you keep those directories elsewhere, export the corresponding
environment variables to override the defaults:

```bash
export OPEN_PALEO_CORPUS=/path/to/your/paper-corpus
export OPEN_PALEO_WD_DIR=/path/to/your/working-dir
```

The corpus variable's older name, `OPEN_PALEO_PAPERS_DIR`, is still accepted.

Most contributors will never need the corpus — it is only required
for the maintainer-driven intake and update flows.

## Recognition

Contributors are recognized in the following ways:

- **Git history** — Commits in your pull request keep your GitHub identity as their author.
- **CONTRIBUTORS.md** — All contributors are listed in the [CONTRIBUTORS.md](CONTRIBUTORS.md) file as the project grows.
- **Release notes** — When your additions are included in a tagged release, they are noted in the release changelog.

## Contributing to Scripts

If you are modifying the validation, build, or automation scripts
(everything in `scripts/`), see [scripts/CONTRIBUTING.md](scripts/CONTRIBUTING.md)
for TypeScript style guidelines, linting setup, and development workflow.

## Questions?

To report a value that does not match the published literature, use the [Report an error](../../issues/new?template=correction.yml) form. If something is unclear or you are unsure whether a contribution fits, [open an issue](../../issues/new). We are happy to help.
