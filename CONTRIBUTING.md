# Contributing to Open Paleo

Thank you for your interest in contributing to Open Paleo. This is a community-maintained scientific dataset, and every contribution — whether a new genus, a corrected classification, or a better description — makes the dataset more complete and more useful.

## How to Contribute

To contribute, open a pull request that edits the YAML data files directly. Automated validation checks every change before it can be merged. See the schema and existing entries under `genera/` and `clades/` for the expected shape, and `references/` for the citation store.

## Scientific Rigor

This is a scientific dataset. All taxonomic data must meet the following standards:

- **All data must be backed by published scientific literature.** Every addition or change to taxonomy, species status, or clade definitions must include at least one reference to a peer-reviewed paper, monograph, or established scientific database. Personal opinions, blog posts, social media, and an LLM's recall of the literature are not acceptable sources; see [AI and LLM Use](README.md#ai-and-llm-use).
- **Follow broad consensus, not the latest paper.** A placement or revision is adopted once the field has taken it up, not when a single new analysis proposes it. See [Taxonomic Disputes and Consensus](#taxonomic-disputes-and-consensus) and [How genera are placed in the tree](#how-genera-are-placed-in-the-tree).
- **Record live debates honestly.** A disagreement that is still live in the literature, over a taxon's validity, placement or age, goes in the record's `dispute:` block with the sources on each side. Use `status: disputed` only when the taxon's own validity lacks consensus; a contested placement alone does not make a taxon disputed. Do not present one side of an active debate as settled fact. A superseded synonymy, a replacement name or a verdict later work repeats is history: it goes in the reference notes. Open the summary on the first position and who holds it, and keep any account of the placement to a clause.

## Flagged Publication Sources

Open Paleo maintains a list of publishers and journals that warrant additional scrutiny before being cited, stored in [`flagged-sources.yml`](./flagged-sources.yml). The list mirrors the Standalone Publishers and Standalone Journals from [Beall's List](https://beallslist.net/) — filtered to paleontology's scientific neighborhood — plus a small number of community-added sources (e.g. MDPI) that are no longer on Beall's active list but remain contested.

Flagged sources are **not banned**. When a reference cites a flagged publisher or journal, the validator emits a warning and the PR automation posts a comment asking the reviewer to confirm that the specific citation is acceptable (widely cited, peer-reviewed in practice, no red flags in the paper itself). Many individual papers from flagged publishers are perfectly sound — the flag signals "look more carefully," not "reject."

**Proposing additions or removals.** Open a PR that edits `flagged-sources.yml` with a brief justification — link to the relevant Beall's update, community discussion, or retraction notice. Additions to the `open_paleo_additions:` blocks should carry a `reason:` field. Periodic re-syncs with the upstream Beall's List are done manually by maintainers.

## Taxonomic Disputes and Consensus

Open Paleo maintains a single phylogenetic tree. We do not maintain
competing trees or alternative placements within the data itself.

The consensus policy governs **taxonomic revisions** — changes to
taxa that already exist in the literature. It is **not** a barrier to
adding newly described taxa. The two cases are handled differently.

### Adding a newly described taxon

A validly published new genus or species is added on its own merits,
**even if it was named very recently**, provided both of the following
hold:

- **The material is adequate — not fragmentary.** A reasonably complete
  or otherwise diagnosable specimen qualifies. An isolated tooth, a
  single indeterminate element, or a scrappy holotype does not; such
  taxa are held until better material or corroboration appears.
- **It is not already contested.** If the describing paper has drawn a
  published rebuttal — a nomen-dubium call, or an argument that the taxon
  is a synonym, a juvenile, or a misidentified specimen of a known
  form — we hold it until that dispute resolves.

Recency by itself is never a reason to wait. A well-founded new species
on a good specimen is included even if it was described this year. Not yet
having its paper is no reason to wait either.

### Adopting a taxonomic revision

Changes to already-named taxa — reclassifications, species splits,
synonymizations, **recombinations** (moving a species into another
genus), genus merges, and resurrections from synonymy — are adopted
only once there is **broad consensus in the paleontological community**
that the change is well-supported. Until then the existing arrangement
stands.

In practice this means:

- **A single paper is not enough.** One study proposing a revision does
  not trigger a change. We look for the proposal to be accepted, cited
  approvingly, or adopted by subsequent analyses before updating.
- **Active debates are documented, not resolved.** When a revision is
  genuinely controversial — with credible researchers on both sides —
  we retain the existing arrangement and document the competing views in
  the record's `dispute:` block, with `status: disputed` where the taxon's
  own validity is in question. The data should describe the state of the
  field, not pick a winner.
- **`status` follows the weight of opinion.** A taxon most workers treat as
  valid stays `valid` despite a dissenting minority, and a nomen dubium stays
  one despite a lone defense. Disputes over age or referred material do not
  make a taxon `disputed`. When the question is whether two names are one
  taxon, the senior name stays `valid`, since it survives either way, and only
  the junior is `disputed`.
- **A nomen dubium carries no `diagnostic_features`,** because the status says
  its type material cannot be diagnosed.
- **Corrections to clear errors are fast-tracked.** If a taxon is
  demonstrably misplaced due to a data-entry mistake or an outdated
  classification the field has long since moved past, that can be
  corrected without waiting for new publications.

This policy exists because Open Paleo is a reference dataset, not a
journal. Consumers depend on it being stable and reliable. A tree whose
*revisions* change with every new preprint is less useful than one that
tracks the settled understanding of the field, even if that
understanding lags the cutting edge by a few years — while still
recording genuinely new animals as they are described.

If you believe a **revision** has reached consensus and should be
reflected in Open Paleo, [open an issue](../../issues/new) with
references showing community adoption — not just the original proposal.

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
  (see the consensus policy above).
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

Species authorities follow the ICZN: a species keeps the author and year of the
paper that named it, whichever genus it now sits in.

- **A species' `erected_in` is the paper that named the species.** When the
  species was named in another genus, that binomial goes in
  `erected_as`, and the authority is cited in parentheses:
  *Dromiceiomimus brevitertius* (Parks, 1926), named as *Struthiomimus
  brevetertius*. A name that the paper credits to only some of its authors, or
  to someone else, still takes that paper, and the reference note gives the
  credit (*Psittacosaurus sibiricus*, credited to Voronkevich and Averianov
  within Leshchinskiy and colleagues 2000).
- **A species' `described_in` is a later work that redescribes or rediagnoses
  it.** It points to a paper, published after the one that named the species,
  that redescribes its type material or gives it an updated diagnosis. The
  naming paper does not qualify, nor does an account of the specimen published
  before it was named, or a paper that only mentions, compares or scores the
  species. Without one, leave `described_in` out.
- **An epithet changed within its genus keeps the original authority.** A
  corrected patronym ending or a change to agree with the genus's gender does
  not change who named the species (ICZN Art. 33.2.2, 34.2.1). Record the
  spelling the naming paper printed as a species synonym typed `emended
  spelling`, with the emending work in its `reason`. `erected_as` is only for a
  species named in another genus; when that species's epithet was also
  changed, `erected_as` gives it as printed.
- **A genus erected for an existing species takes its own `erected_in`.** When
  the type species was named in another genus, the genus-level `erected_in` is
  the paper that erected the genus (Russell 1972 for *Dromiceiomimus*). That is
  usually a later paper, but it is the type species' own paper when that paper
  names the species in one genus and also proposes the current one, as Owen
  (1874) does for *Bothriospondylus robustus* and *Marmarospondylus*; the
  field is still set, so the record says the genus was erected there.
  Otherwise the genus authority is the type species' `erected_in`, and the
  genus-level field is left out.

Synonyms are listed on the taxon they sink into:

- **A genus name goes in the genus's `synonyms`; a species name goes in its
  species' `synonyms`.** *Sterrholophus* is listed for the genus *Triceratops*,
  and *Telmatosaurus dolloi* for the species *Orthomerus dolloi*, even if the
  genus has only one species. A synonym's `name` is the name alone; the author
  and year go in `reason`.
- **`synonyms` lists names that sink into this taxon, never the reverse.** A
  paper that sinks this taxon into another is evidence for its `status` and
  `dispute`.
- **The original combination goes in `erected_as`, not in `synonyms`.** A
  species named in another genus records that binomial once, in `erected_as`.
  Any other combination the species has carried is a species synonym typed
  `reassigned`: *Hanssuesia sternbergi*, named as *Troodon sternbergi*, lists
  only *Stegoceras sternbergi*.

## Neutrality and Good Faith

- **No nomenclatural advocacy.** This project records the state of published taxonomy — it does not take sides in naming disputes. Do not use contributions to promote or suppress a particular name, author, or taxonomic opinion. If you have a personal stake in a naming dispute, disclose it. An argument that a name is a homonym, unavailable or in need of an ICZN case is not recorded until the Commission rules or usage settles. A case before the Commission goes in `iczn_cases`. A live debate over a taxon's validity goes in `dispute:` as usual, and may mention such an argument where it is part of that debate.
- **No personal attacks or grudges.** Disagreements about taxonomy are welcome — they are a normal part of science. Disagreements about people are not. Do not use issues, PRs, or commit messages to disparage researchers, authors, or other contributors.
- **Assume good faith.** If a contribution contains an error, assume it was an honest mistake. Correct it with a reference, not a lecture.

## Contribution Quality Standards

- **One change per issue/PR.** Add one genus, correct one taxonomy. This keeps review manageable and git history clean. Batch contributions (e.g., "add 50 genera") should be discussed in an issue first.
- **Fill in as much as you can.** The more complete a contribution (location, formation, references, a narrative), the more useful it is. Partial contributions are accepted — someone else can fill in the gaps later — but do not submit empty shells.
- **Write narratives in your own words.** The build writes each genus's and unit's published description from its fields; a `narrative` adds context no field holds. Never copy or closely paraphrase another source: Wikipedia's text, for instance, is CC BY-SA 4.0 and cannot be published under this dataset's CC BY 4.0.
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
- **Pronunciation.** `phonetic` is hyphen-separated syllables in plain letters,
  with every stressed syllable in capitals, primary or secondary, and the rest
  lowercase (`MON-oh-LOF-oh-SOR-uhs`). The vowels are: a as in cat, ah as in
  father, ay as in bay, aw as in saw, ee as in feet, eh as in bed, i as in sit,
  ie or y as in eye, o as in hot, oh as in go, oo as in food, or as in for, uh
  as the vowel in "the", u as in cup. A value holds one form of the name, in
  letters and hyphens only; a one-syllable name needs no capitals.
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

## Inline Reference Format

When citing papers inside editorial prose (`narrative`, `etymology`,
`dispute`, `diagnostic_features`, `type_specimen.material`,
`synonyms[].reason`, `references[].notes`), use the paleo-journal
hybrid form:

- **Narrative**, when the author is the grammatical subject:
  - `Smith (1999)` — single author
  - `Smith and Jones (1999)` — two authors
  - `Smith and colleagues (1999)` — three or more
- **Parenthetical**, when the citation is an aside:
  - `(Smith, 1999)` — comma before the year
  - `(Smith and Jones, 1999)`
  - `(Smith and colleagues, 1999)`
- Use `and` (not `&`) between author names in both forms, and `and
  colleagues` (not `et al.` or `and others`) for three or more. A quotation
  keeps its source's own wording. An obvious misprint of a name or year may
  be corrected in square brackets when the source's own reference list, or
  its text elsewhere, gives the correct form ("Sickman[n] et al., 2018",
  "[Scarborough] (2000)"); a variant spelling is not a misprint, and goes in
  the store entry's `also_cited_as` instead.
- For lists inside a single set of parentheses, separate with `;` and
  drop the inner commas: `(Smith 1999; Jones 2000)`.
- Give authority+year only on first mention of each binomial in a
  description; subsequent mentions use the name alone.
- Binomial authority follows ICZN convention: `Genus species Author,
  Year` for the original combination, `Genus species (Author, Year)`
  when the species has been moved from its original genus.

The `Citation format` validation check flags `&` between capitalized
names, `(Author Year)` no-comma single-citation parentheticals, and `et al.`
or `and others (Year)` outside quotations.

## Reference Keys and Years

Full details for each paper live in `references/{letter}/{key}.yml`, one file
per paper, and records cite them by key. A key is the first author's surname
in lowercase, then the year, then a letter: `osborn1905a`, `royo-torres2020a`.

**Lowercasing the surname and removing its spaces are the only changes it
gets.** Every other character the author writes belongs in the key: diacritics
(`maryańska1975a`, `prieto-márquez2022b`), special letters such as `ł`, `ø`
and `æ` (`słowiak2020a`), hyphens (`pereda-suberbiola2009a`) and apostrophes
(`d'emic2012b`, `o'connor2005a`). A multi-word surname has its spaces removed
but keeps any hyphen it already carries (`geoffroysaint-hilaire1825a`,
`aranciagarolando2024a`). However many authors a paper has, only the first
one's surname goes in the key.

When the author is an organization rather than a person, the key is the
abbreviation it publishes under, not its name spelled out: `iczn2023a` for the
International Commission on Zoological Nomenclature, `rom2007a` for the Royal
Ontario Museum.

The `{letter}` directory is the key's first character folded to plain ASCII,
so `ősi2010a` files under `o/` and `słowiak2020a` under `s/`.

Letters are handed out in the order entries were added, so `a` is not
necessarily that author's first paper of the year.

Before adding an entry, check the store for the work by DOI and title, not only
by key: the same work may be filed under another year. A new work takes the next
free letter, and an existing key is never relettered to make room.

**Author names** are `Surname, F. M.`, separated by semicolons: surname first,
then initials with a space between them and no hyphen (`Sues, H. D.`,
`Lü, J. C.`), and a suffix last (`Jenkins, F. A., Jr.`). An organization is
written out in full.

A surname is spelled as the author spells it, accents included; a dropped
accent is an error. Whether it takes a hyphen or a space (`Pereda-Suberbiola`,
`González Riga`) is settled per person, from their own bylines, and where those
vary, from what the store and the literature use most. A transliterated name
follows the form the store already uses, or the one most used in English
(Nessov, not Nesov). So does a particle (`Huene, F. von`, `de Klerk, W. J.`).

**Journals** with a separate English edition are named with it in parentheses:
`Acta Geologica Sinica (English Edition)` for the Wiley-hosted translation, and
the bare title for the Chinese journal.

An entry describes one edition. A paper published in another language and also
in an English translation has two sets of titles, journals and pages: take them
all from the edition whose pages you read, and never mix them.

For the year itself:

> **Key by the year the work first became available to read, online release
> included. The `year` field inside the file is always that same year.**

There is no separate print year or citation year: an entry carries one year,
and the key and the `year` field never differ.

An accepted manuscript posted before copy editing and page composition (a
journal pre-proof) does not count; the year is the first release of the
typeset version.

Old papers often print the date they were read to a society, modern ones the
date they were accepted, and issue labels are unreliable in both directions.
Publication date is the only one available for every entry, and it is what
`erected_in` needs, since a name is not available until its paper is out.

A few examples. A paper released online in 2013 and printed in 2014 is keyed
2013. An article that appeared in May 2025, in an issue labeled 2024, is keyed
2025. Rauhut and Hungerbühler's review of European Triassic theropods carries
the 1998 cover date of *Gaia* 15, but the volume was not published until 2000,
so its key is `rauhut2000a`. Broom read a paper to the society in 1909 and it
asks to be cited as 1910, but it appeared in a collected volume that cannot
have been issued before 1912, so its key is `broom1912a`.

A paper that names taxa is keyed by the year its names became available
under the ICZN, because the build takes each taxon's authority year from the
entry. An online release counts only from 2012, and only for a work that
states its ZooBank registration (Article 8.5); before that, or without the
registration, the names date from the printed issue. Canale and colleagues'
*Skorpiovenator* paper went online in December 2008 and was printed in 2009,
so its key is `canale2009a`. Sánchez-Hernández and Benton's *Camarillasaurus*
paper went online in 2012 with no ZooBank registration and was printed in
2014, so its key is `sánchez-hernández2014a`.

Publishers and the wider literature often disagree about a year. A
publisher's label does not settle it, and neither does a count of citations:
**the year is still the year the work first became available.** How the
secondary literature cites a work is evidence of that, often the best there
is, because a volume dated one year and issued the next is cited under the
year it actually appeared. Count the citations in reference lists, where
author, year and title sit together; passing mentions in running text pick up
neighboring citations and will mislead you. Norman's *Hypselospinus* monograph
carries a 2014 volume date, but later papers overwhelmingly cite it as 2015,
which is read as the year the volume was issued, so its key is `norman2015a`.
Where the evidence does not settle when a work first appeared, leave the key
alone and correct the prose that disagrees with it instead.

If you do rename a key, **rewrite every sentence that cites it in the same
commit.** The old key is gone, not aliased. Grep `genera/` and `clades/` for
it, and check the prose of each record you find as well as its `references`
list — a citation left on the old year is the mismatch you were trying to fix.

A citation inside a quotation cannot be rewritten to match the key. When a
quoted source cites a work under a year, spelling or name other than the
entry's own, record that form in the store entry's `also_cited_as`, and the
citation check accepts it. Each form gives the `author`, the `year` or both,
and a field left out falls back to the entry's own:

```yaml
id: kocsis2013a
year: 2013
also_cited_as:
  - year: 2014                      # print year; online in 2013
```

The same field covers a variant transliteration (`author: Ratkevitch` on
`ratkevich1998a`), a second author named alone (`author: Miolano` on
`casamiquela1983a`), and an edited work cited by its title (`author:
Stratigraphic Dictionary` on `vereshchagin1979a`). Keep each form a pair as
printed, so the check never accepts a name with a year no source gave it.

A form may also give a `title`, for a work cited under a title other than its
own: a chapter whose volume's contents page words it differently from the
chapter's heading, for example (`title: Stratigraphic distribution of Niobrara
vertebrates` on `stewart1990a`). The `title` field of the entry keeps the
work's own wording.

`also_cited_as` is written to the built output with the rest of the entry,
so a consumer can match a citation in one of these forms to the reference.

## Books, Chapters and Series

A chapter in an edited volume names the volume in `book`, with its editors in
parentheses after the title, written like `authors` and followed by `ed.` or
`eds.`:

```yaml
book: "Mesozoic Vertebrate Life: New Research Inspired by the Paleontology of Philip J. Currie (Tanke, D. H.; Carpenter, K., eds.)"
publisher: "Indiana University Press, Bloomington"
pages: 237-242
```

Each part has its own field. The publisher goes in `publisher`, followed by
its city where known (`Indiana University Press, Bloomington`); a journal
article's publisher takes no city. A numbered series such as a museum bulletin
goes in `series`, with the number in `volume`; a volume issued in parts takes
the part number in `issue`, even when the book's title also names the part. A
chapter has no `journal`. A standalone book has a `title` and a `publisher` and
no `book`. Every chapter of one volume gives the volume in the same words.

A page range in `pages` takes a plain hyphen (`237-242`), never an en or em
dash, and the validator rejects any other dash.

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

A species' type specimen lives in its `type_specimen` block. `notable_specimens` is a short, curated list of other material, such as a famous referred skeleton, the most complete individual known, or a specimen with gut contents, and it never repeats a type specimen: every type specimen is notable for being one, so that alone is no reason to list it. Validation rejects a notable specimen whose catalog numbers all belong to a type specimen in the same record. An entry may share a number with the type when it also lists other specimens, as when bones once catalogued with the type were later separated from it as referred material.

A type specimen known by a nickname, such as "Happy" for the holotype of *Haplocanthosaurus delfsi*, takes it in `type_specimen.nickname`, as a notable specimen takes its `nickname`: the bare name, without quotation marks. Cite the source of the nickname in the genus `references`, with a note saying so.

Where the literature gives a specimen a catalog number it never carried, `specimen_id` holds the number the specimen carries, and `former_ids` lists the cited number with `reason: miscited` so that it can still be looked up. Use it only where the wrong number prevails in print or stands in a type designation; a single misprint goes in the research note. The test is whether a search for the number alone would find the specimen. The right number under the wrong register letter, or with a suffix the catalog lacks, is found by its digits and is not miscited: the *Hylaeosaurus* holotype `NHMUK PV OR 3775` is often printed as R3775, and a search for 3775 finds it. A number with other digits is never found, as 3741 never finds the Maidstone *Mantellisaurus*, `NHMUK PV OR 3791`. `from_id` is the number as cited, in the house form; `to_id` is one of the block's `specimen_id` values; `source` is the work that documents the right number.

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
- `period` and `stages`: the unit's age, described below.
- `narrative`: optional. The build writes every unit's description from its
  record (name, rank, parent, age, where species records place it, the units
  within it, its variants and the dinosaurs recorded from it), so it stays
  current as the record changes. A `narrative` is published after it, for
  context the record cannot hold, in your own words, never copied from
  another source.
- `dispute`: disagreement that is still live in the literature. A superseded
  name or dating is not a dispute; the older paper belongs in the reference
  notes.

### Age: `period` and `stages`

`period` is required: the epoch or epochs the unit spans, oldest first, from
the `periods` vocabulary in `schema.yml`. `stages` is optional and refines
it: the stages the unit spans, oldest first and contiguous, each one inside
one of the unit's epochs. A range runs unbroken across a hiatus or between two
readings that don't meet, and the stages between them are not a claim that the
unit has rocks of that age. The reference note names the gap. **An empty or
absent `stages` means no source gives the age at stage resolution. It does not
mean the unit is undated.**

Both fields hold the union of what the sources publish: a bound, not a choice
between readings. If one paper dates a unit Cenomanian and another
Cenomanian–Turonian, the unit spans both stages, and a newer, narrower dating
adds to the older readings rather than replacing them. An older reading is
superseded, and leaves the stages, only where a published work does one of
these: its own authors revise it; a later work names it, or the work that gave
it, and rejects it; or a later work re-examines the evidence it rests on and
finds a different age. Being older, or resting on a weaker kind of evidence, is
not enough. Readings that don't overlap are a `dispute` where they date the
same beds, so that both cannot be right, and neither is superseded. Ages for
different parts of a unit, readings that overlap, and a difference finer than a
stage are not. A stated range covers every stage inside it:
"Coniacian–Campanian" includes the Santonian.

- A source that names only an epoch gives `period` alone. The exception is
  a source that places the boundary between two epochs inside the unit, as
  with the end of the Cretaceous within the Scollard Formation: the beds just
  above that boundary belong to the first stage of the later epoch, so the
  unit takes that stage. A span alone ("late Campanian to Paleocene") is not
  enough, because the unit may have a gap at the boundary.
- A source that names stages gives `stages`, and `period` is the epochs those
  stages fall in.
- When the sources name both, both come from the literature. If the epochs the
  sources name do not contain the epochs of the unit's stages, that conflict is
  recorded as a `dispute` rather than resolved by choosing a side.
- A paper's own undecided dating between two readings ("Kimmeridgian or
  Neocomian") contributes every alternative it allows.
- A parent is dated from its own sources, never from the children recorded
  here. The registry holds only the units our records name, so the children
  it carries are a sample of the parent's, and their union says nothing about
  the parent's span. A group or formation takes its age from, in order of
  preference: a source that dates it directly; a source that dates it by way
  of its members; or, where neither exists, the union of the ages of every
  member a published scheme lists, each member's age from its own source, with
  the note naming the scheme and each of those sources.
- A child is checked against its parent, not used to widen it. A child whose
  stages fall outside its parent's is a finding to resolve by reading: either
  the child's dating or the parent's sources are wrong or incomplete. For a
  nested bed the validator makes this check.
- A unit that no source dates directly takes its parent's `period`, but not its
  `stages`. The one exception is a member or bed whose parent is dated to a
  single stage, which takes that stage.

These do not date a unit: the age of a different unit (a correlative, or a
unit of the same name elsewhere), unless the authors themselves give this unit
an age from it; the age of a unit as it was defined before it was split,
restricted or redrawn, unless the rock or fossils that were dated lie in the
unit as it is defined here; a taxon occurrence table that lists one age across
several units; a statement that dates several units together ("these deposits
as a whole"); the title of a cited paper; and any age reached by your own
correlation. A numeric age in millions of years dates a unit only as described
under [Reading ages on the chart](#reading-ages-on-the-chart).

Nor does the part of an age read from fossils that a volcanic date rules out.
Where a dated ash or lava at the base of the unit, or at the top of the unit
beneath it, shows that the unit can be no older than a given age, a stage that
ends before that age does not count, even when a faunal or palynological
reading includes it; the reference note records the reading. The date only
removes stages: as a limit, it adds none. A date from above the unit removes
nothing: where it conflicts with a stage, record the disagreement as a
`dispute`.

A range printed in impossible order does not date a unit either, because its
author did not check it against a chart. That covers a range written youngest
first ("Albian–Aptian"), and a boundary hedge whose two stages are not
adjacent ("late Barremian or earliest Albian", with the whole Aptian between):
the wording claims a boundary the stages do not share. Quote such a phrase as
printed, but do not let it add a stage. A plain either-or between two
readings ("Kimmeridgian or Neocomian") is different: it is a paper's own
undecided dating, and contributes both readings and every stage between them.

### Reading ages on the chart

We use the stage boundaries of the ICS International Chronostratigraphic
Chart v2024/12, which are the base ages listed in `schema.yml`. Papers date
rocks against whichever chart was current when they were written, and some
boundaries have moved since. The base of the Barremian, for example, is
126.5 million years ago in GTS2020 but 125.77 in the current ICS chart, so
"126 million years old" means Barremian on one chart and Hauterivian on the
other. When you place a numeric age on a stage, use the current chart and say
so in the note.

Most of the time a paper names a stage and the number is only there to help
the reader ("a Cenomanian age ... about 93 million years ago"). Go by the
stage the paper names, even if the number falls in a neighboring stage on
today's chart, and mention the difference in the note. The stage was usually
worked out from fossils, magnetic reversals or the units above and below, and
that evidence does not change when a chart does.

Sometimes it is the other way around: the paper had a radiometric date and
looked up its stage on the chart of its day. A paper that writes "122 Ma
(early Aptian)" was right in 1999, but 122 million years ago is late
Barremian on today's chart. In that case go by the number, and say in the
note that the paper's stage came from an older chart.

A few more cases come up often:

- **Uncertainties.** Place a date by its central value, and say in the note
  if its error range reaches into the next stage.
- **Recalibrated dates.** Radiometric dates are sometimes recalculated
  against newer standards. Use the newer figure and mention the older one.
  Also watch for old boundary ages quoted as if they were dates: a range
  ending at "65.5 Ma" is using an older age for the end of the Cretaceous
  (66.0 today), not dating the rock.
- **Limits are not ages.** A maximum depositional age from detrital zircons,
  or the date of a lava flow above or below the unit, tells you how old or
  young the unit can be, not when it formed. Do not add a stage from it
  yourself. A stage counts only where the authors conclude, in their own
  voice, that the unit was deposited then. A stage given to the number itself,
  or to a maximum, is not that, and where a paper says both, follow its
  conclusions. A floor and a ceiling make an age only where the authors give
  the unit's age as the span between them; do not join limits yourself, from
  one source or from two. If a limit rules out a stage that another source
  gives, record the disagreement as a `dispute`. The one exception is a stage
  read from fossils that a volcanic date from below rules out, which does not
  count (see [Age](#age-period-and-stages)).
- **Second-hand ages.** If a paper reports a date or a stage from someone
  else's work, read that original work before it adds a stage. Until then, the
  note can mention it as reported. An age with only a citation behind it is
  reported; one the authors argue for, on evidence they discuss, is their own.

Some papers date units only in regional or obsolete stages (Neocomian,
Senonian, Rhaetic, Volgian, land-vertebrate faunachrons, North American land
mammal ages). Convert these using the GTS2020 period chapters, or a published
regional correlation where those chapters give none, and quote the conversion
rather than doing it from memory. Cite the correlation on the unit, and put
the sentence about the conversion in the note on the paper being converted.
If the unit already has international stages and the regional term is just
quoted, a conversion is only worth adding when it changes the result.

A land-vertebrate faunachron is converted with the calibration the paper itself
gives. Where it gives none, use the calibration of the scheme it follows:
GTS2020 for papers using Lucas's faunachrons, Martz and Parker (2017) for those
using their revised ones. The two disagree, so never mix them.

Validation requires `period` on every entry and checks each stage against it.
A record's own age is a separate finding, and falls within its unit's range.
Where no source dates the type specimen's horizon, the record takes its unit's
`stages`; if the unit spans more than one stage, it also takes
`period.resolution: unit`. Where a source does date the horizon, never take the
unit's range instead. Where the statements about the horizon differ, the record
takes their union, under the same rules as a unit's `stages`: an older one
leaves only if it is superseded, and two that can't both be right are a
`dispute`. The unit's range adds nothing to a dated horizon. A species'
`period` and `stages` describe the horizon its type specimen came from, not
every horizon the species is known from. Referred material from older or
younger beds goes in the location notes, and it does not widen the stages. Two
kinds of record may reach outside their unit, and each says so in
`period.resolution` and explains why in the location notes: a type specimen
reworked from older beds (`reworked`) takes the age of the beds it was reworked
from, and a type whose bed is uncertain (`horizon`) takes the stages of every
bed it may have come from. Validation reports any other record whose epochs or
stages fall outside its unit's. Where the record's unit has no `stages`, its
stages are checked against the nearest dated unit above it: a bed or member
lies inside its parent even when no source dates the child itself.

## Process

- **Open a pull request** that edits the YAML data files directly, and make sure `npm run validate` and `npm run spellcheck` pass.
- **Do not modify `tree.yml` without discussion.** Changes to the clade hierarchy affect every genus in the affected subtree. Open an issue first to discuss the change and its justification.
- **Respect the review process.** Every PR runs automated validation, and PRs are reviewed by maintainers before merge — changes that affect the tree structure especially so. Do not pressure maintainers to merge faster.

## Local Development Setup

The [Development](README.md#development) section of the README gives the setup steps and the commands pull requests must pass. Running `npm run validate` and `npm run spellcheck` locally before submitting catches formatting errors, missing references, and schema violations early.

### Paper corpus and working directory

The maintainer-facing intake, backfill and audit scripts (the `intake-*` and `intake-species-*` scripts, `build-extraction-prompts`, `audit-cited-papers`, `audit-quotations` and `diagnostic-corpus-candidates`) and the Claude Code skills under `.claude/skills/` read from a local paper corpus that is **not** stored in this repo. By default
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
for the maintainer-driven intake and backfill flows.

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
