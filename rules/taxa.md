# Taxa

These rules cover when a genus or species is added or revised, and how we work out its record from the literature. On a genus they govern `status`, `erected_in`, `synonyms`, `diagnostic_features`, `notable_specimens`, `references`, `diet`, `locomotion` and `appearance.integument`. On a species they govern `status`, `erected_in`, `erected_as`, `described_in`, `synonyms`, `diagnostic_features`, and the `material`, `nickname` and `former_ids` of its `type_specimen`. Other values have rules of their own:

| Value | Rules |
|---|---|
| A species' `period` | [ages.md](ages.md#species) |
| `etymology` and `pronunciation` | [names.md](names.md) |
| `location`, `type_specimen.specimen_id`, `institution` | [research/methods.md](../research/methods.md) and [CONTRIBUTING.md](../CONTRIBUTING.md#institution-registry) |
| `parent` and `placement` | [CONTRIBUTING.md](../CONTRIBUTING.md#how-genera-are-placed-in-the-tree) |
| How far you can rely on a source | [evidence.md](evidence.md) |

## Terms

- **Describing paper.** The paper that names the taxon and designates its type. For a species first named under another genus, it's the paper that named the species, not the one that moved it.
- **Seed.** A value taken from PBDB, Wikipedia or Wikidata before any paper is read. The intake bootstrap writes seeds.
- **Verdict.** A paper's own statement on whether the taxon is valid, in the paper's words.
- **Autapomorphy.** A character that the paper presents as found in this taxon alone. Papers usually mark them, with an asterisk or the word itself. A character counts as one without the mark when the paper calls it unique to the taxon in other words. A character that the paper calls unique only among the species of the genus doesn't count, because another genus may have it. It's a combination character. The same goes for a character that the paper calls unique only within the genus's own subfamily or a similar small group, where it gives a wider group for others ([*Apatosaurus*](../research/genera/A/Apatosaurus.md)). Where a diagnosis marks its autapomorphies with a symbol, the symbols decide, even if the text of the paper calls an unmarked character unique ([*Abdarainurus*](../research/genera/A/Abdarainurus.md)).
- **Combination character.** Any other character in a diagnosis. It diagnoses the taxon only together with the others, whether the paper describes a unique combination or leaves the character unmarked.
- **Emended diagnosis.** A diagnosis that a later paper publishes in place of an earlier one.

## Sources

- **A value comes from a paper that has been read.** A seed is a lead to which paper to read and what to check in it. It is never the source of a value, and keeping a seeded value needs the same source as adding it ([methods](../research/methods.md#a-stored-value-has-no-standing-a-new-one-lacks)).
  - Seeds go wrong in known ways. A catalog number often carries an older institution code or the number from before the specimen was renumbered, and a series of numbers is cut to its first. A type collection's stages are often wider than the papers support, and a size can be wrong by a large factor.
  - Example: the seed for *Jiangzhousaurus* gave the holotype as CIP V0004-1, which the paper prints once, against CIP V0004-01 in its type designation ([research entry](../research/genera/J/Jiangzhousaurus.md)).
- **Read the paper, not a search of it.** Finding the taxon's name or a phrase in a paper, in a database or a search of the PDF, shows that the paper is worth reading. It doesn't show what the paper concludes about the taxon, and not finding something doesn't show that the paper leaves it out.
- **A paper cited about the taxon is a lead until it's read.** Papers the describing paper or a revision cite for the taxon's validity or diagnosis are read before the record is settled. The paper that settles a genus's validity is sometimes a redescription that only the in-text citations of other papers lead to, as for [*Delapparentia*](../research/genera/D/Delapparentia.md).
- **Cite only papers that report something about the taxon.** A paper that turns out not to mention the taxon, or to report nothing about it, is removed from `references`. A citation reads as support for the record, so a citation of a paper that is silent on the taxon claims support that doesn't exist.

## Adding a new taxon

A validly published genus or species is added with the `status` its verdicts support (see [Status](#status)), however recently it was named. A nomen dubium call or a dispute over its validity decides its status, and is no reason to leave it out. For example, *Labocania aguillonae* is recorded as a nomen dubium and *Lambeosaurus clavinitialis* as disputed. A name that the weight of opinion sinks goes in the senior taxon's `synonyms` instead.

A taxon is held in two cases:

- **Its material is inadequate, and only its own authors have assessed it.** Inadequate material is an isolated tooth, a single indeterminate element, a scrappy holotype, or a type specimen that may mix several animals. With no independent verdict, the taxon would be recorded as `valid` on its authors' word alone. It is held until other workers assess it or better material appears. Once assessed, it is added however poor its material.
- **Adding it would adopt a revision that hasn't been accepted.** It then follows [Revisions](#revisions). For example, adding *Allosaurus anax* would mean treating *Saurophaganax* as a nomen dubium.

Not yet having its paper is no reason to leave a taxon out of the intake list.

## Revisions

A revision changes a taxon that is already named: a reclassification, a species split, a synonymization, a recombination (moving a species into another genus), a genus merge, or a resurrection from synonymy. A revision is adopted only once there is broad consensus in the field that it is well supported. Until then the existing arrangement stands.

- **A single paper is not enough.** One study proposing a revision doesn't bring about a change. We look for the proposal to be accepted, cited approvingly or adopted by later analyses.
- **Active debates are documented, not resolved.** When a revision is genuinely controversial, with credible researchers on both sides, the existing arrangement is kept and the competing views go in the record's `dispute`, with `status: disputed` where the taxon's own validity is in question. The record describes the state of the field and doesn't pick a winner.
- **Clear errors are corrected at once.** A taxon misplaced by a data-entry mistake, or by a classification the field has long since moved past, can be corrected without waiting for new publications.

The reason: Open Paleo is a reference dataset, not a journal, and those who use it depend on it being stable. A tree whose revisions change with every new preprint is less useful than one that follows the settled understanding of the field, even if that understanding lags the newest work by a few years, while genuinely new animals are still added as they are described.

## Status

The `status` of a genus or species is one of `valid`, `disputed`, `nomen dubium` and `nomen nudum`. Work it out from the verdicts, quoted in their papers' own words. A summary of a verdict loses its hedges: a paper can adopt a synonymy "for working purposes" while it calls the question open, as Varricchio and colleagues (2025) do for [*Latenivenatrix*](../genera/L/Latenivenatrix.yml).

- **Valid.** The taxon is diagnosable, and current work treats it as distinct.
  - A describing paper that names the taxon and diagnoses it gives no verdict beyond that. The taxon is valid until a later paper contests it.
- **Disputed.** Published work has no consensus on the taxon's own validity.
  - A disagreement over placement, age, monophyly or referred material doesn't make a taxon disputed.
  - A single reassessment that no later work has adopted doesn't either, when other work has assessed the taxon and treated it as valid.
- **Nomen dubium.** The name was validly published, but its type material can't diagnose it. The record stays in `genera/`, with no `diagnostic_features`.
  - Example: [*Ostafrikasaurus*](../genera/O/Ostafrikasaurus.yml), a nomen dubium at Theropoda incertae sedis.
- **Nomen nudum.** The name never met the requirements of the zoological code for publication.

`status` follows the weight of opinion. A taxon most workers treat as valid stays `valid` despite a dissenting minority, and a nomen dubium stays one despite a lone defense. When the question is whether two names are one taxon, the senior name stays `valid`, since it survives either way, and only the junior is `disputed`.

When only one independent paper has assessed a taxon, and no later paper answers it, that paper's verdict decides the `status`. Once other work has assessed the taxon and treated it as valid, a lone reassessment doesn't change it.

Two outcomes produce no record of their own:

- **A junior synonym** is listed in the senior taxon's `synonyms` (see [Synonyms](#synonyms)).
- **A nomen nudum** is listed in the `synonyms` of the taxon its material was later published as, typed `nomen nudum`, `nomen ex dissertatione` or `nomen manuscriptum`. A nomen nudum whose material no published taxon holds gets no record.

## Authorities

Species authorities follow the zoological code: a species keeps the author and year of the paper that named it, whichever genus it now sits in.

- **A species' `erected_in` is the paper that named the species.** When the species was named in another genus, that binomial goes in `erected_as`, and the authority is cited in parentheses: *Dromiceiomimus brevitertius* (Parks, 1926), named as *Struthiomimus brevetertius*.
  - A later paper that describes the species never becomes its `erected_in`. That paper is its `described_in`.
  - A name that the paper credits to only some of its authors, or to someone else, still takes that paper, and the reference note gives the credit (*Psittacosaurus sibiricus*, credited to Voronkevich and Averianov within Leshchinskiy and colleagues 2000).
- **A species' `described_in` is a later work that redescribes or rediagnoses it.** It points to a paper, published after the one that named the species, that redescribes its type material or gives it an updated diagnosis.
  - The naming paper doesn't qualify, nor does an account of the specimen published before it was named, or a paper that only mentions, compares or scores the species. Without one, leave `described_in` out.
- **An epithet changed within its genus keeps the original authority.** A corrected patronym ending or a change to agree with the genus's gender doesn't change who named the species (ICZN Art. 33.2.2, 34.2.1).
  - Record the spelling the naming paper printed as a species synonym typed `emended spelling`, with the emending work in its `reason`.
  - `erected_as` is only for a species named in another genus. When that species' epithet was also changed, `erected_as` gives it as printed.
- **A genus erected for an existing species takes its own `erected_in`.** When the type species was named in another genus, the genus-level `erected_in` is the paper that erected the genus (Russell 1972 for *Dromiceiomimus*).
  - That is usually a later paper, but it is the type species' own paper when that paper names the species in one genus and also proposes the current one, as Owen (1874) does for *Bothriospondylus robustus* and *Marmarospondylus*. The field is still set, so the record shows the genus was erected there.
  - Otherwise the genus authority is the type species' `erected_in`, and the genus-level field is left out.
- **A corrected misspelling keeps the original authority.** The rule for genus and species names is the one for family-group names ([CONTRIBUTING.md](../CONTRIBUTING.md#how-genera-are-placed-in-the-tree)): `erected_in` stays the paper that first published the name, and the original spelling is listed under `synonyms`.

## Synonyms

Synonyms are listed on the taxon they sink into.

- **A genus name goes in the genus's `synonyms`; a species name goes in its species' `synonyms`.** This holds even if the genus has only one species.
  - For example, *Sterrholophus* is listed for the genus *Triceratops*, and *Telmatosaurus dolloi* for the species *Orthomerus dolloi*.
  - A species name never goes in a genus's `synonyms`, even when the genus it was named in is sunk. The rules below decide where it goes.
- **A synonym's `name` is the name alone.** Its `reason` names who erected the name and who sank or replaced it, each with a year.
  - For example, *Stygimoloch* on *Pachycephalosaurus*: "Erected by Galton and Sues (1983) for Stygimoloch spinifer. Horner and Goodwin (2009) treat its specimens as subadults of Pachycephalosaurus."
- **A sunk genus brings its type species.** When a genus is listed in another genus's `synonyms`, its type species is listed in the `synonyms` of the species it sinks into.
  - For example, *Becklespinax* on *Altispinax* brings *Acrocanthosaurus altispinax* on *A. dunkeri*, and *Ammosaurus* on *Anchisaurus* brings *Anchisaurus major* on *A. polyzelus*.
  - When the sunk genus was erected for the valid species itself, its type species is another combination of that species, typed `reassigned`. For example, *Torilion dawsoni* on *Barilium dawsoni*.
- **A doubted sinking is listed, typed `possible subjective`.** This applies when a species name is sunk into a species the record holds, other work doubts the referral, and the weight of opinion doesn't keep the name as a valid taxon of its own (see [Status](#status)). The name is listed under that species, with both readings in its `reason`.
  - For example, *Teyuwasu barberenai* on *Staurikosaurus pricei*, *Hongshanosaurus houi* on *Psittacosaurus lujiatunensis* and *Diracodon laticeps* on *Stegosaurus stenops*.
- **A species that the weight of opinion doesn't sink into a held species is not a synonym.** It gets a species block of its own in the genus it was named in, as a nomen dubium, or a genus record of its own when that genus isn't held. A nomen nudum follows [Status](#status) instead.
  - For example, *Euskelosaurus africanus* and *Hypsirhophus seeleyanus* have species blocks, and *Rhodanosaurus* and *Longosaurus* have records, each with its type species a nomen dubium.
  - A referral to a genus doesn't place a species in one of its species. For example, van Heerden (1979) refers *Orosaurus capensis* to *Euskelosaurus* without sinking it into *E. browni*.
  - A synonym entry listed in the wrong place is removed in the same commit that adds the block or record, so the name is never missing from the dataset.
- **A type species replaced by an ICZN Opinion stays a species of its genus.** Unless the Opinion suppresses the name, it keeps a species block of its own and is not a synonym of the new type species. A name the Commission suppresses is listed as `nomen rejectum`.
  - For example, Opinions 1947 and 2320 set aside the type fixations of *Iguanodon* and *Stegosaurus* without suppressing *I. anglicus* or *S. armatus*. *Tylosteus*, which the Commission rejected, is listed on *Pachycephalosaurus*.
- **`synonyms` lists names that sink into this taxon, never the reverse.** A paper that sinks this taxon into another is evidence for its `status` and `dispute`.
- **The original combination goes in `erected_as`, not in `synonyms`.** A species named in another genus records that binomial once, in `erected_as`. Any other combination the species has carried is a species synonym typed `reassigned`.
  - For example, *Hanssuesia sternbergi*, named as *Troodon sternbergi*, lists only *Stegoceras sternbergi*.
  - A sunk species' other combinations in use are listed beside it under the valid species, typed `reassigned`. For example, *Gryposaurus incurvimanus* is listed beside *Kritosaurus incurvimanus* on *Gryposaurus notabilis*, and *Ammosaurus major* beside *Anchisaurus major* on *A. polyzelus*.
  - A combination of a species held elsewhere is listed on that species. For example, *Euskelosaurus capensis* is listed on *Orosaurus capensis*, not on *Euskelosaurus*.

## Diagnosis

### Which diagnosis

- Start from the most recent emended diagnosis.
- An existing `diagnostic_features` is replaced only when a paper publishes an emended diagnosis. Single characters may also leave a genus when a species is added ([below](#when-a-species-is-added)).
- Where one paper retains the taxon and another sinks it:
  - Drop a character that the paper retaining the taxon itself rejects. Example: [*Uteodon*](../genera/U/Uteodon.yml) lost its occipital-condyle character, because the braincase that carried it was reassigned to *Dryosaurus*.
  - Keep a character that only the sinking paper rejects. Rejecting the characters is the sinking paper's case, so adopting its rejections while keeping the taxon contradicts itself. Example: [*Oxalaia*](../genera/O/Oxalaia.yml) keeps the two characters that Smyth and colleagues (2020) reject and Sales and Schultz (2017) retain, and drops the one that Sales and Schultz reject.
  - Keep a character that the sinking paper couldn't evaluate. Example: [*Latenivenatrix*](../genera/L/Latenivenatrix.yml) keeps its three pubic characters, because Cullen and colleagues (2021) record that they couldn't assess them.
- **No formal diagnosis can be used.** Every formal diagnosis of a taxon may be out of date, or rest on specimens since moved to another taxon. Then take the characters by which the most recent study of the type specimen sets the taxon apart, as one combination entry. A character is an autapomorphy only if that study presents it as one. The research entry states that no formal diagnosis was used, and why. Example: [*Oviraptor*](../research/genera/O/Oviraptor.md).
- **A character that a later paper finds in another taxon.** When a paper that keeps the taxon reports one of its autapomorphies in another taxon, the character is no longer unique, and it becomes a combination character. The paper has to report the same condition, not only something similar. For example, *Abrictosaurus* keeps its parallel-sided maxillary crowns only in combination ([research entry](../research/genera/A/Abrictosaurus.md)), and *Aardonyx* keeps its large biceps scar as an autapomorphy ([research entry](../research/genera/A/Aardonyx.md)).
- **A list of autapomorphies that isn't a diagnosis.** A study of a whole group may list the autapomorphies of each taxon, often in an appendix, without presenting the list as a new diagnosis. It adds to the diagnosis and doesn't replace it. Take only the characters the study calls unique. Leave out those that come from its phylogenetic analysis, since they change with the tree. A single autapomorphy that a later paper adds to a taxon is treated the same way. Examples: [*Abydosaurus*](../research/genera/A/Abydosaurus.md) and [*Acrocanthosaurus*](../research/genera/A/Acrocanthosaurus.md).
- **A slip in a diagnosis.** Where the diagnosis contradicts the paper's own measurement or description, go by the measurement and write why in the research entry ([evidence](evidence.md#slips)). Example: the diagnosis of [*Jiangzhousaurus*](../research/genera/J/Jiangzhousaurus.md) prints its length ratio the wrong way round.

### Genus or species

A nomen dubium has no diagnosis, so it doesn't count as a species here.

- **In a genus with one species, the diagnosis goes on the genus.** This holds even when the paper prints it only under the species' name. It isn't repeated on the species. For example, *Iguanodon* carries the diagnosis that Verdú and colleagues (2017) give for *I. bernissartensis*, because its other species, *I. anglicus*, is a nomen dubium.
- **In a genus whose type species is a nomen dubium, the genus has no diagnosis.** Each other species carries its own, even when only one can be diagnosed, as *Hypsibema missouriensis* does.
- **In a genus with several species, each diagnosis goes at the rank the paper gives it.**
  - A diagnosis of the genus goes on the genus. So does one that the paper gives for both, with a line such as "as for the type species" under the genus or "as for the genus" under the type species.
  - A diagnosis of a species goes on that species, the type species included. For example, *Triceratops*, *T. horridus* and *T. prorsus* each carry the diagnosis that Mallon and colleagues (2025) give them.
  - A paper that diagnoses the type species and doesn't mention a diagnosis of the genus leaves the genus's diagnosis as it was.
- **A character is listed at one rank only.** One that is on the genus isn't repeated on a species.
- **An empty field makes no claim.** On a type species it means that nothing is recorded beyond the genus's diagnosis, not that the two are identical. On a genus it means that no diagnosis of the genus is recorded.

#### When a species is added

A genus's diagnosis has to hold for all its species. When a genus gains a second species or a later one, and the paper emends the genus's diagnosis, the emended diagnosis replaces the old one. When it doesn't, check each character on the genus against what the paper prints about the new species:

- **The new species lacks it, or the paper uses it to tell the two apart.** Move it to the type species. If other species of the genus share it, raise it with the user. A character that is part of a "Unique combination of" entry leaves that entry.
- **The paper emends the type species' diagnosis and leaves the character out or rejects it.** Remove it if the genus's diagnosis was the type species' own. If a paper diagnosed the genus itself, remove it only when the new paper rejects it for the genus.
- **The paper doesn't say whether the new species has it.** Leave it on the genus.

The research entry lists each character that was moved or removed, with the statement that supports it, and each one left on the genus that is unconfirmed for the new species.

### What goes in `diagnostic_features`

- Give each autapomorphy as its own entry.
  - Don't label it as an autapomorphy, since a separate entry already means that. Where the paper hedges, with a word such as "putative", "possible" or "potential", end the entry with "(putative autapomorphy)", so that a tentative character doesn't read as a firm one. Example: [*Velociraptor*](../genera/V/Velociraptor.yml).
- Give the combination characters together as one entry, beginning with the phrase "Unique combination of". A combination character listed on its own reads as an autapomorphy, which the paper doesn't claim. The exception is a diagnosis with only one combination character, which is given as its own entry without the phrase, because one character isn't a combination. Where that entry stands beside autapomorphies, end it with "(not unique)", so that it doesn't read as one. Example: [*Adelolophus*](../genera/A/Adelolophus.yml).
  - Example: [*Jiangzhousaurus*](../genera/J/Jiangzhousaurus.yml) has two autapomorphies and one combination entry with the other four characters.
- Each entry has to stand on its own. A reader who doesn't know the other taxa should be able to picture the feature.
- Don't begin an entry with a rank or a species name in brackets. Where an entry's scope needs stating, give it in words: "In the type species, …".
  - On a genus, don't compare with another taxon ("differs from X in", "unlike Y", "as in Z").
  - On a species, the field gives what sets the species apart from the rest of its genus, and the comparison is with the type species unless the entry names another. On the type species, a comparison always names the other species. Add a contrast in parentheses only where the entry would otherwise be ambiguous: "Fused parietals (paired in the type species)". Don't compare with species of other genera.
- Leave out characters that the whole clade shares.
- A character seen only in a paratype or a referred specimen is still included, since the paper diagnoses the taxon with it.
- A nomen dubium has no `diagnostic_features`.

## Specimens

### Type specimen

- `type_specimen.material` lists what the type specimen preserves, and nothing from a paratype or a referred specimen.
  - It describes the bones in words. It holds no catalog numbers, no locality and no collector, and a bare specimen number is never a `material`.
  - Where a later paper redescribes the type specimen, `material` follows the more specific account. Otherwise it follows the naming paper.
  - An existing `material` is replaced only by a more specific account of the same specimen, or to correct an error.
- A redescription based on referred material can change the diagnosis, but never `material`. Its new specimen may belong in `notable_specimens`, for a reason given under [Notable specimens](#notable-specimens).
- A type specimen known by a nickname, such as "Happy" for the holotype of *Haplocanthosaurus delfsi*, takes it in `type_specimen.nickname`, as a notable specimen takes its `nickname`: the bare name, without quotation marks. Cite the source of the nickname in the genus's `references`, with a note that gives it as the source.

### Miscited numbers

Where the literature gives a specimen a catalog number it never carried, `specimen_id` holds the number the specimen carries, and `former_ids` lists the cited number with `reason: miscited`, so that it can still be looked up.

- Use it only where the wrong number prevails in print or stands in a type designation. A single misprint goes in the research note.
- The test is whether a search for the number alone would find the specimen. The right number under the wrong register letter, or with a suffix the catalog lacks, is found by its digits and isn't miscited: the *Hylaeosaurus* holotype `NHMUK PV OR 3775` is often printed as R3775, and a search for 3775 finds it. A number with other digits is never found, as 3741 never finds the Maidstone *Mantellisaurus*, `NHMUK PV OR 3791`.
- `from_id` is the number as cited, in the house form; `to_id` is one of the block's `specimen_id` values; `source` is the work that documents the right number.

### Notable specimens

- `notable_specimens` is a short list of material other than the type specimens, each listed for a reason of its own: a famous referred skeleton, the most complete individual known, a specimen with gut contents.
- Being a type specimen or a paratype is no reason by itself to list a specimen. A type specimen is never listed, and validation rejects an entry whose catalog numbers all belong to a type specimen in the same record. A paratype is listed only for a reason of the kind above.
- An entry may share a number with the type when it also lists other specimens, as when bones once catalogued with the type were later separated from it as referred material.

## Values set by convention

`diet`, `locomotion` and `appearance.integument` describe the living animal, and most papers don't state them. Where no paper read for the genus states one, we fill it from the genus's place in the tree. Use the first row that matches the genus's `parent` or one of the clades above it in `tree.yml`. A paper that states the value for this genus, or for a family that includes it, overrides the table, and is cited for it in the genus's `references`.

A genus outside Dinosauria matches no row in these tables. Its `diet`, `locomotion` and `appearance.integument` are recorded only from a paper that states them, and are left out otherwise.

### `appearance.integument`

| If the genus is in | `integument` | `evidence` |
|---|---|---|
| Thyreophora | `armored` | `inferred` |
| Tyrannosauroidea, Megaraptora or Compsognathidae, or Coelurosauria with no finer clade | `unknown` | none |
| any other Coelurosauria | `feathered` | `inferred` |
| any other Theropoda, Sauropodomorpha or Ornithischia | `scaled` | `inferred` |
| Dinosauria with no finer clade | `unknown` | none |

- `evidence: direct` is for body covering preserved with this genus's own specimens, such as skin impressions, feathers or osteoderms, and needs the paper that reports it.
- Tyrannosauroids, megaraptorans and compsognathids are `unknown` because both feathers and scaly skin are preserved in the group, so neither can be inferred for a genus that preserves none.

### `diet`

| If the genus is in | `diet` |
|---|---|
| Theropoda | `carnivore` |
| Sauropodomorpha or Ornithischia | `herbivore` |

Some theropods and early sauropodomorphs ate plants or a mixed diet. Record `herbivore`, `omnivore`, `insectivore` or `piscivore` only from a paper that gives it for the genus or a family that includes it.

### `locomotion`

| If the genus is in | `locomotion` |
|---|---|
| Sauropoda, Thyreophora or Euceratopsia | `quadrupedal` |
| Styracosterna | `facultative` |
| Theropoda, or any other Sauropodomorpha or Ornithischia | `bipedal` |

Some sauropodomorphs outside Sauropoda, and some early thyreophorans, are described as facultative quadrupeds or as bipeds. Record that only from a paper that gives it for the genus or a family that includes it.
