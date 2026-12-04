# Ages

These rules decide `period`, `stages` and `dispute` on units, and `period` (epochs, `stage` and `resolution`) and `dispute` on species. To date a unit, work through the sections in order, from "List the statements" to "Dispute". Each statement of age either leaves at one of the steps or ends up in the union. To date a species, start at [Species](#species).

## The fields

- `period` is required: the epoch or epochs the unit spans, oldest first, from the `periods` vocabulary in `schema.yml`. Validation checks each stage against `period`.
- `stages` is optional and refines `period`: the stages the unit spans, oldest first and contiguous, each stage inside an epoch of the unit. An empty or absent `stages` means no source gives the age at stage resolution. An empty `stages` does not mean the unit is undated.
- Both fields hold the union of what the sources publish: a bound, not a choice between readings. If paper A dates a unit Cenomanian and paper B dates the unit Cenomanian–Turonian, the unit spans both stages. A newer, narrower dating adds to the older readings and does not replace those readings.

## 1. List the statements

- List each statement of the unit's age in the unit's sources, in each paper's own words.
- Trace each statement to the original source and count each original once. A relayed statement adds nothing to the original reading. Case: the twelve Albian statements for *Jiangshanosaurus* all descend from one Rb-Sr date ([note](../research/genera/J/Jiangshanosaurus.md)).
- **Relayed ages.** A paper relays an age when the paper takes the age from someone else's work. A relayed age counts only once you have read the original work and found the age there. Until then, the note may mention the relayed age, and the age adds no stage.
- **Cited or argued.** An age with a citation behind the age is considered relayed. An age the authors argue for is the authors' own, even if some of the evidence is cited. To argue for an age, the authors set out the evidence in the paper and draw the age from that evidence themselves. A clause that credits both the evidence and the age to a cited work relays the age. Cases:
  - Relayed: the [Isalo III](../research/stratigraphy/i/isalo-iii.md)'s "marine intercalations indicating a Bathonian age", followed by a citation.
  - The authors' own: the [Zuoyun](../stratigraphy/z/zuoyun.yml)'s Albian, drawn from a list of spores and pollen.
- **The same age without the citation.** Some papers cite a work for the unit's age in one place and repeat the age without a citation in another, such as the abstract. The repeated age is also relayed. The wording need not match exactly: "Berriasian–Valanginian" repeats a cited "late Berriasian–Valanginian". If the uncited age names a stage that the cited age lacks, the uncited age is the authors' own. Case: [Bajada Colorada](../stratigraphy/b/bajada-colorada.yml).
- **What a citation covers.** A citation directly after an age covers the age, unless the sentence shows that the citation is for something else, such as a locality, a taxon or a zone. "See [work] for discussion of the age" also counts as a citation for the age.
- **When the original work doesn't give the age**, the relayed age adds nothing. Case: the [Candeleros](../research/stratigraphy/c/candeleros.md)'s "Cenomanian–Turonian", cited to a work that gives the age to the subgroup.
- **Relayed ranges.** "Has been reported to range from…" combines ages from several works. Trace each end of the range to the original work before the end adds a stage. Case: the [Djadokhta](../research/stratigraphy/d/djadokhta.md)'s "Cenomanian to Early Maastrichtian" lists earlier views, and the same paper determines a Campanian age.
- What a thesis, a personal communication, a reference work, an edited book or a slip can support is decided by the rules in [evidence](evidence.md).

## 2. Which statements date the unit?

The following do not date the unit:

- The age of a different unit (a correlative, or a unit of the same name elsewhere), unless the authors themselves give the unit an age from the other unit's age.
- The age of the unit as defined before a split, restriction or redrawing, unless the dated rock or fossils lie in the unit as defined here. "As defined here" means as the registry defines the unit: a member recorded under another parent is outside the unit. Where the registry does not say, the latest work that defines or revises the unit decides. If some of the old unit's rock is now outside, a source that does not say which part the fossil came from does not date this unit. Case: the [Kirtland](../research/stratigraphy/k/kirtland.md), with the Naashoibito under the Ojo Alamo, and Ford (2000), who gives no member.
- An age for several units together: a table or map legend with one age for several units, a sentence with one age for two named formations, or "these deposits as a whole". Such an age dates none of the units singly. A cell that gives each unit its own age dates each. Case: the [Inferior Oolite](../stratigraphy/i/inferior-oolite.yml)'s "Aalenian to earliest Callovian", given for two groups together.
- A statement about beds or an interval that the statement does not name as the unit, when the same paper dates the unit by name. The named statement decides. If the paper never dates the unit by name, the statement counts where the paper identifies the beds as the unit. Case: the [Mulichinco](../stratigraphy/m/mulichinco.yml) in Weaver (1931).
- A parent's range repeated for a child, citing the parent's source. The range is a statement about the parent. Case: [Puesto Antigual](../research/stratigraphy/p/puesto-antigual.md), given the range of the whole La Amarga.
- The title of a cited paper.
- Any age reached by your own correlation.
- The range of a biozone, or the age of a fauna or a taxon known from other units too. The authors' placement of the unit, or of part of the unit, in a stage does count. Case: the [Niobrara Chalk](../stratigraphy/n/niobrara-chalk.yml)'s Turonian, from a zone that begins before the rock does.
- The age of a member, when another source dates the whole unit (see [Parents and children](#parents-and-children)).

**Parts of a unit.** An age for part of a unit counts as a reading of the unit, because the unit includes rock of that age. A part is a site, a horizon, a dated ash bed inside the unit, a section, or an informal division such as "the lower part". An age for one part says nothing about the rest of the unit, and takes no stage away from the rest. Case: [Shaximiao](../research/stratigraphy/s/shaximiao.md), whose lower part is dated Oxfordian.

If the authors date the whole unit from samples in one part, the age is the whole unit's. Case: [Zuoyun](../stratigraphy/z/zuoyun.yml).

**A locality moved to another unit.** The age follows the rock. If a later work places a locality or its beds in this unit, an age given to the locality under the old unit counts here, and no longer counts there. Case: the [El Mers III](../stratigraphy/e/el-mers-iii.yml).

**A part that one paper calls a formation** is a part of the unit unless the registry gives the part its own record. Case: the [Isalo III](../research/stratigraphy/i/isalo-iii.md)'s "Isalo IIIb".

## 3. Which statements are readings?

- **Studied or mentioned.** Test each statement, not only the paper. A statement is the authors' reading if the paper gives no citation for the age anywhere, and the statement belongs to the paper's study of the unit. A paper studies the unit where the authors describe or re-examine rocks or fossils from the unit, or discuss the unit's geology. One sentence that gives the authors' own identification of a fossil is enough. Where the paper studies the unit, the abstract, introduction and conclusions count too.
- **What is not a study.** An age is a passing label, and adds nothing, whatever the wording, in each of these:
  - a list, a table, a comparison or a mention of other finds;
  - a history of earlier finds or of earlier work;
  - a specimen that the authors have not examined, such as a lost specimen;
  - the scoring of a taxon in a matrix;
  - a paper that mentions fossils its authors describe elsewhere.

  Cases: "the Aptian [Dinosaur Beds](../research/stratigraphy/d/dinosaur-beds.md)" in a paper on a Tanzanian sauropod; the [Jinhua](../research/stratigraphy/j/jinhua.md) and the [Bajo de la Carpa](../research/stratigraphy/b/bajo-de-la-carpa.md); a lost tooth from the [Inferior Oolite](../stratigraphy/i/inferior-oolite.yml) in Carrano and colleagues (2012). The same paper identifies bones from the [Kimmeridge Clay](../stratigraphy/k/kimmeridge-clay.yml), and the age there is a reading.
- **The authors' own table.** A stage that the defining or describing authors give the unit in the authors' own stratigraphic table or chart is a reading when nothing the authors write contradicts the stage. A table or figure that compiles or relays other works' ages is a label. Cases: the [Cullín Grande](../research/stratigraphy/c/cullín-grande.md)'s Albian counts; the [Walloon Coal Measures](../research/stratigraphy/w/walloon-coal-measures.md) Aalenian, from a compiled table, does not.
- **Confidence words.** "Probably", "likely", "tentatively", "roughly", "presumably" and "we suggest" leave an age a reading. "Provisionally", "apparently", "may be regarded as" and the conditional of a language such as Spanish ("tendría") also leave an age a reading. Case: the [Shawan](../research/stratigraphy/s/shawan.md)'s "probably Hettangian".
- **Possibility words.** An age given only as "possibly", "perhaps", "may", "might", "could" or "cannot be excluded" is not a reading. That includes a stage named as a possible extension of the range the authors commit to: "may extend down to Santonian", "to the Hauterivian or possibly Aptian". Cases: the [Lameta](../research/stratigraphy/l/lameta.md)'s Santonian, the [Tendaguru](../research/stratigraphy/t/tendaguru.md)'s Aptian.
- **Queries.** A query on a stage inside the range the authors commit to is part of the authors' dating, and the stage counts: "Carnian to Rhaetian (?)", "(Tithonian?) Berriasian to Valanginian", "?Lower Santonian". A query on the last stage of a range counts, and so does a single queried stage ("Barremian?") when the paper gives no other age. Case: [Gruhalde](../research/stratigraphy/g/gruhalde.md).
- **The paper's own supplement** is part of the paper. An age that points to the supplement counts once you have read the supplement.
- **Figures.** A stage can come from a figure itself, or from the caption the authors printed. A description of a figure by someone else is not enough. If the figure is missing from the copy you have, treat the figure as unread and say so in the note.
- **A paper that contradicts itself.** If neither statement is a plain misprint, each statement counts. A plain misprint is a slip (see [evidence](evidence.md)).
- Read the whole paper's statement: a stage that the paper states outright for the unit, anywhere in the paper, stands. Neither a confidence word nor a query turns a bound, a relay or another unit's age into a reading.
- The tests above apply to epochs too. For each epoch in `period` with no matching stage, find the reading behind the epoch. If no reading exists, drop the epoch and say why in the note. Cases: the [Las Leoneras](../research/stratigraphy/l/las-leoneras.md)'s Late Triassic, a possibility, was dropped; the [Wangshi](../research/stratigraphy/w/wangshi.md)'s reading was kept, as a dispute.

## 4. Ages and limits

- A maximum depositional age from detrital zircons, or the date of a lava flow above or below the unit, tells you how old or young the unit can be, not when the unit formed. Do not add a stage from such a limit yourself. A stage counts only where the authors conclude, as the authors' own view, that the unit was deposited in the stage. A stage given only to the number, or to a maximum, does not count. Where a paper gives both kinds of statement, follow the paper's conclusions. Case: [Hasandong](../research/stratigraphy/h/hasandong.md).
- A statement that gives only a limit adds no stage, whether the limit rests on fossils, a date or neighboring units. "Pre-Aptian" and "older than the Aptian" rule out the Aptian; "no older than the Aptian" leaves the Aptian possible and rules out what is older. Cases: the [Alto Shale](../research/stratigraphy/a/alto-shale.md)'s "Maastrichtian or older"; the [Lakota](../research/stratigraphy/l/lakota.md)'s "pre-Aptian". Where a limit conflicts with the conclusion of the paper that gives the limit, follow the conclusion. The limit then makes no `dispute` with the paper's own age or with any other reading.
- **Relayed limits.** A limit that a paper takes from someone else's work is considered relayed, and counts only once you have read the original work. Until then, the note may mention the limit. Case: [Chorrillo](../stratigraphy/c/chorrillo.yml).
- **Limits you draw yourself.** The age of the unit above or below is not a limit on this unit unless a source says so. The exception is superposition inside one unit: a floor for the lower beds is also a floor for the beds that the sources place above them. Case: [Shaximiao](../research/stratigraphy/s/shaximiao.md).
- **Where a limit applies.** A limit applies to the beds that gave the limit, and to the beds above (a floor) or below (a ceiling) in the same unit. A limit from one area makes no `dispute` with a reading from beds elsewhere, unless a source ties the two. Case: the [Candeleros](../research/stratigraphy/c/candeleros.md)'s zircon maximum, from the north, and Calvo's fossils, from the south.
- Where the authors state an age inside the limits as the authors' own view, the age counts. Where the authors give the unit's age as the span between a floor and a ceiling ("constrained to 145–136 Ma"), the span counts. The ends may be dates from other units, and the stages are the ones the authors name, not the stages of the two dates. Case: the [Candeleros](../research/stratigraphy/c/candeleros.md), "in the Cenomanian–Turonian". Do not join limits yourself, whether from a single source or from two.

## 5. Which stages does a reading give?

**Stages named in words**

- A stated range covers every stage inside the range: "Coniacian–Campanian" includes the Santonian. A slash between two stages ("Upper Bathonian/Callovian") is a range.
- A plain either-or between two readings ("Kimmeridgian or Neocomian") is a paper's own undecided dating, and contributes both readings and every stage between the two.
- A range printed in impossible order adds no stage, because the author did not check the range against a chart. The rule covers a range written youngest first ("Albian–Aptian"), and a boundary hedge whose two stages are not adjacent ("late Barremian or earliest Albian", with the whole Aptian between): the wording claims a boundary the stages do not share. Quote such a phrase as printed.
- A source that names only an epoch gives `period` alone. The exception is a source that places the boundary between two epochs inside the unit, as with the end of the Cretaceous within the Scollard Formation: the beds just above that boundary belong to the first stage of the later epoch, so the unit takes that stage. A span alone ("late Campanian to Paleocene") is not enough, because the unit may have a gap at the boundary. Cases: [Prince Creek](../research/stratigraphy/p/prince-creek.md), [Yezo](../research/stratigraphy/y/yezo.md).
- A source that says a stage boundary falls inside the unit gives both stages the source names. Where the source names only the stage on one side ("the base of the Aptian passes through the unit"), the unit takes the older stage as a minimum extent: the unit reaches below the boundary, and the source doesn't say how far. Neither close the list at the older stage, nor cut short a range that another source carries deeper. Case: [Vectis](../research/stratigraphy/v/vectis.md).

**Numbers**

- We use the stage boundaries of the ICS International Chronostratigraphic Chart v2024/12, which are the base ages listed in `schema.yml`. Papers date rocks against whichever chart was current when they were written, and some boundaries have moved since: the base of the Barremian is 126.5 million years ago in GTS2020 but 125.77 in the current ICS chart, so "126 million years old" means Barremian on one chart and Hauterivian on the other. When you place a number on a stage, use the current chart and say so in the note. A number with no stage named gives the stage on the current chart, placed by the central value.
- **The number explains the stage.** Most of the time a paper names a stage and the number is only there to help the reader ("a Cenomanian age ... about 93 million years ago"). Go by the stage the paper names, even if the number falls in a neighboring stage on today's chart, and mention the difference in the note. The stage was usually worked out from fossils, magnetic reversals or the units above and below, and that evidence does not change when a chart does. Case: [Morrison Tithonian labels](../research/topics/morrison-tithonian-labels.md).
- **The stage was looked up from the number.** Where the paper had a radiometric date and looked up the stage on the chart of the day, go by the number, and say in the note that the paper's stage came from an older chart. "122 Ma (early Aptian)" was right in 1999, but 122 million years ago is late Barremian on today's chart. Where the stage rests on the date and on other evidence the paper discusses, such as fossils or position, go by the stage the authors name, as for a number that explains the stage. Where a paper gives two stages for one date on two time scales and prints no date, the paper gives no stage. Case: [Kirtland](../research/stratigraphy/k/kirtland.md).
- **Albian at 97–99.5 Ma.** A measured date of roughly 97–99.5 Ma described as Albian, or as "at the Albian–Cenomanian boundary", is an old-chart label; place the date in the Cenomanian, whose base is at 100.5 Ma. A number estimated by hanging an age on a biostratigraphic level carries the level's stage. Trace the number to the source that produced it before re-placing the number. A unit whose own bed is dated older than 100.5 Ma keeps the Albian. Cases: [Mussentuchit](../research/stratigraphy/m/mussentuchit.md), re-placed; [Terra Cotta Clay](../research/stratigraphy/t/terra-cotta-clay.md), an estimate; *Abydosaurus*, a maximum of 104.46 Ma below and Dakota at 101.4 Ma above.
- **Uncertainties.** Place a date by the central value, and say in the note if the error range reaches into the next stage. Case: [Lujiatun](../research/stratigraphy/l/lujiatun.md), 0.015 Myr above the current base of the Barremian.
- **Recalibrated dates.** Use the newer figure and mention the older figure. Watch for old boundary ages quoted as dates: a range ending at "65.5 Ma" is using an older age for the end of the Cretaceous (66.0 today), not dating the rock.

**Regional and obsolete stages**

- Convert regional and obsolete stages (Neocomian, Senonian, Rhaetic, Volgian, land-vertebrate faunachrons, North American land mammal ages) using the GTS2020 period chapters, or a published regional correlation where the GTS2020 chapters give none. Quote the conversion; never convert from memory. Cite the correlation on the unit, and put the sentence about the conversion in the note on the paper being converted. If the unit already has international stages and the regional term is just quoted, a conversion is only worth adding when the conversion changes the result.
- A stage name with an international meaning can have had another extent, as "Kimmeridgian" in the British sense does. Convert the stage if the paper or GTS2020 says that the usage differs. Otherwise take the name in today's sense.
- A land-vertebrate faunachron is converted with the calibration the paper itself gives. Where the paper gives none, use the calibration of the scheme the paper follows: GTS2020 for papers using Lucas's faunachrons, Martz and Parker (2017) for papers using the faunachrons as Martz and Parker revised them. The two calibrations disagree, so never mix the two.

## 6. Which readings still stand?

- An older reading is superseded, and leaves the stages, only where a published work says so. The work may be by the same authors or others. The work supersedes the reading in one of two ways:
  - **Rejection.** The work names the reading, or the work that gave the reading, and says the age is wrong or chooses another age against the reading. Words such as "rather than", "not", "contra", "instead of" and "younger than previously proposed" show a choice. Giving a different age after mentioning the older age is not a rejection.
  - **Re-examination.** The work re-examines the evidence behind the reading, such as the same fossils or the same samples, and finds a different age.
- **Naming and rejecting may be in different sentences.** "Previous studies" that the work cites for the older age are named. A work that rejects an age "in the literature" names only the works cited there.
- **The same author with a different age.** A different age in a later paper by the same author supersedes the older reading only under the two ways above. Silence doesn't revise anything.
- **What leaves.** Only the stages and beds that the work rejects leave. If the work rejects a reading for part of the unit, the reading stays for the rest, and a single range for the whole unit stays whole. When authors narrow their own range, only the stages they give up leave. Cases: [Shaximiao](../research/stratigraphy/s/shaximiao.md), rejected for the lower part; the [Candeleros](../research/stratigraphy/c/candeleros.md), where Calvo (1999) gives up the Cenomanian given in Calvo (1991).
- **What doesn't reject.** Rejecting another conclusion of the work, rejecting one part of the work's evidence while the rest still supports the age, a passing label, and a relayed rejection. Case: Fassett and Steiner (1997) on the [Kirtland](../research/stratigraphy/k/kirtland.md).
- A reading is not superseded for being older, or for resting on a weaker kind of evidence.
- Quote the sentence that supersedes the reading. "Now regarded as…" supersedes a reading only where the work names the reading or the author of the reading. The reference notes keep the superseded reading. Cases: the [Iren Dabasu](../research/stratigraphy/i/iren-dabasu.md) keeps a reading that no source says is superseded; Hicks and colleagues (1999) reject the [Bayanshiree](../research/stratigraphy/b/bayanshiree.md)'s early Campanian, from Jerzykiewicz and Russell (1991).
- **Volcanic dates from below.** Where a dated ash or lava at the base of the unit, or at the top of the underlying unit, shows that the unit can be no older than a given age, a stage read from fossils that ends before that age does not count, even when a faunal or palynological reading includes the stage. The reference note records the reading. The date only removes stages: a limit adds none.
- No other limit removes a stage, not even a date from above the unit (see [Dispute](#8-dispute)).

## 7. Union

- Record every stage that steps 2 to 6 leave. A range runs unbroken across a hiatus or between two readings that don't meet, and the stages in the gap are not a claim that the unit has rocks of those ages. The reference note names the gap.
- `period` is the epochs the stages fall in, and the epochs the sources name.

## 8. Dispute

- Readings that don't overlap are a `dispute` where the readings date the same beds, so that both cannot be right, and neither reading is superseded. Ages for different parts of a unit, readings that overlap, and a difference finer than a stage are not.
- The test above also applies where an epoch named by a source does not contain the epochs of the unit's stages. Do not resolve the conflict by choosing a side.
- Where a limit rules out a stage that another source gives, record the disagreement as a `dispute`, except where step 6 removes the stage.
- A relayed age, or a relayed limit, makes no `dispute` until you have read the original work. The note mentions the relayed age. Case: the [Murtoi](../stratigraphy/m/murtoi.yml)'s "Berriasian–Hauterivian".

## Parents and children

- A parent is dated from sources on the parent, never from the children recorded here. The registry holds only the units our records name, so the registry's children are a sample of the parent's children, and the union of the sample says nothing about the parent's span.
- A group or formation takes its age from the first of these that exists, and a lower kind is not used when a higher kind exists:
  1. A source that dates the group or formation as a whole.
  2. A source that dates the group or formation by way of the members.
  3. The union of the ages of every member a published scheme lists, each member's age from a source on the member, with the note naming the scheme and each source.

  An age for an unnamed part counts with any of the three (see [step 2](#2-which-statements-date-the-unit)).
- A child is checked against its parent, not used to widen the parent. A child whose stages fall outside the parent's stages is a finding to resolve by reading: either the child's dating or the parent's sources are wrong or incomplete. For a nested bed the validator makes this check. Cases: [Tiantai](../research/stratigraphy/t/tiantai.md), [Ganzhou](../research/stratigraphy/g/ganzhou.md).
- A unit that no source dates directly takes the parent's `period`, but not the parent's `stages`. The only exception is a member or bed whose parent is dated to a single stage. The member or bed takes the parent's stage, because no other date is possible at stage resolution. Case: the Carnosaur Bed and Sauropod Bed of the [Lameta](../research/stratigraphy/l/lameta.md).

## Species

- A species' `period` describes the horizon the type specimen came from, not every horizon the species is known from. Referred material from older or younger beds goes in the location notes, and does not widen the stages. Case: *Heterodontosaurus* (see [Clarens](../research/stratigraphy/c/clarens.md)).
- Sort each statement by whether the statement dates the type horizon or the formation as a whole. Where a source dates the horizon, use the horizon statements and never take the unit's range instead. Case: for [*Oryctodromeus*](../research/genera/O/Oryctodromeus.md) every Albian statement concerns the Blackleaf broadly, while the describing paper dates "this portion of the formation" as Cenomanian.
- Where the statements about the horizon differ, the record takes the union of the statements, under the same rules as a unit's `stages`: an older statement leaves only if superseded, and two statements that can't both be right are a `dispute`. The unit's range adds nothing to a dated horizon.
- Where no source dates the horizon, the record takes the unit's `stages`; if the unit spans more than one stage, the record also takes `period.resolution: unit`.
- A record's own age falls within the unit's range. Two kinds of record may reach outside the unit's range, and each kind is marked in `period.resolution` and explained in the location notes: a type specimen reworked from older beds (`reworked`) takes the age of the older beds, and a type specimen whose bed is uncertain (`horizon`) takes the stages of every bed the specimen may have come from. Validation reports any other record whose epochs or stages fall outside the unit's. Case: *Craterosaurus*, reworked into the Potton Nodule Bed (see [Woburn Sands](../research/stratigraphy/w/woburn-sands.md)).
- Where the record's unit has no `stages`, the record's stages are checked against the nearest dated unit above the record's unit: a bed or member lies inside the parent even when no source dates the bed or member.
