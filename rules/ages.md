# Ages

These rules cover how we work out the age of a rock unit, and of a species, from the literature. On a unit they govern `period`, `stages` and `dispute`. On a species they govern `period` (its epochs, `stage` and `resolution`) and `dispute`.

Papers rarely agree exactly on a unit's age, and many of them repeat an age from an earlier paper. So we don't choose the best age. We record the full range that the literature supports, and most of these rules are there to help you tell an age that the authors worked out themselves from an age that they repeat.

To date a unit, work through steps 1 to 8 in order. At each step we set some statements aside. Whatever remains at step 7 is combined into the unit's age. To date a species, start at [Species](#species).

## Terms

- **Statement.** Any place where a paper gives an age for the unit, in the paper's own words. For example, "a Cenomanian age … about 93 million years ago".
- **Claim.** An age that the authors conclude themselves for this unit, in a paper that studies the unit. A claim belongs to the authors who first made it, and a paper that repeats it makes no claim of its own. For example, the authors who set out a list of spores and pollen from the Zuoyun, and conclude from it that the Zuoyun is Albian, claim that the Zuoyun is Albian.
- **Relayed age.** An age that the authors took from someone else's work. It's the other work's claim, so it doesn't count until we've read that work and found the same age there. For example, "marine intercalations indicating a Bathonian age", followed by a citation.
- **Label.** An age attached to a unit's name in passing, in a paper that doesn't study the unit. For example, "the Aptian Dinosaur Beds" in a paper about a sauropod from Tanzania.
- **Limit.** A statement that the unit can be no older than some age (a maximum age) or no younger (a minimum age). A limit isn't the age at which the unit formed. For example, "pre-Aptian", "Maastrichtian or older", or a maximum depositional age from detrital zircons.
- **Superseded.** A claim is superseded when a later published work rejects it by name, or overturns it by re-examining the same evidence. For example, Calvo (1999) gives up the Cenomanian that Calvo (1991) gave the Candeleros.
- **Union.** Every stage that at least one claim gives, plus any stages between them. For example, if one paper dates a unit as Cenomanian and another as Cenomanian–Turonian, the union is both stages.
- **Dispute.** Two claims about the same beds that can't both be right, where neither is superseded. For example, one paper dates a quarry as Albian and another dates the same quarry as Campanian.
- **Slip.** A misprint or a passing error that the same paper contradicts elsewhere. For example, "Wessex Formation (Berriasian)" in a paper whose own bibliography has "Wessex Formation (Barremian)".
- **Queried stage.** A stage printed with a question mark. For example, "?Lower Santonian" or "Barremian?".
- **Research entry.** A dated entry in the unit's file under `research/`, where we record our reasoning. It's separate from the `notes:` fields in the data files, which are published and stay short.

## The fields

- `period` is required. It lists the epoch or epochs the unit spans, oldest first, using the names in the `periods` vocabulary in `schema.yml`.
- `stages` is optional and narrows `period`. It lists the stages the unit spans, oldest first and with no gaps. Each stage has to fall in one of the unit's epochs, and validation checks that it does.
- If `stages` is empty or missing, no source dates the unit to a stage. It doesn't mean that the unit is undated.
- Both fields hold the union of the claims. We don't choose between claims. If one paper dates a unit as Cenomanian and another dates it as Cenomanian–Turonian, the unit spans both stages. A newer, narrower age is added to the older claims and doesn't replace them, unless it supersedes them (see [step 6](#6-which-claims-are-superseded)).

## 1. List the statements

- List every statement of the unit's age in the unit's sources, and quote each one in the paper's own words.
- Trace each statement back to the paper that first made the claim, and count each claim once.
  - A paper that repeats a claim adds nothing to it.
  - Example: the twelve Albian statements for *Jiangshanosaurus* all go back to one rubidium–strontium date ([research entry](../research/genera/J/Jiangshanosaurus.md)).
- **Relayed ages.** A paper relays an age when it takes the age from someone else's work.
  - A relayed age counts only once you've read the original and found the age there.
  - Until then you can mention the relayed age in the research entry, but it contributes no stage.
- **Cited or argued.** If the authors cite another work for an age, treat the age as relayed. If they argue for the age themselves, it's their own claim, even when some of their evidence comes from other works.
  - To argue for an age, the authors have to set out the evidence in the paper and draw the age from it themselves.
  - A clause that credits both the evidence and the age to a cited work relays the age.
  - Example of a relayed age: for the [Isalo III](../research/stratigraphy/i/isalo-iii.md), the authors write "marine intercalations indicating a Bathonian age" and follow it with a citation.
  - Example of the authors' own claim: the [Zuoyun](../stratigraphy/z/zuoyun.yml)'s Albian. The authors set out a list of spores and pollen from an earlier analysis, and draw the Albian from it themselves.
- **The same age without the citation.** Some papers cite a work for the unit's age in one place and repeat the age with no citation in another, such as the abstract. The repeated age is relayed too.
  - The wording doesn't have to match exactly. Example: Gallina and colleagues (2021) give the [Bajada Colorada](../stratigraphy/b/bajada-colorada.yml) as "late Berriasian–Valanginian" with citations, and as "Berriasian–Valanginian" with none in the abstract. The second repeats the first.
  - If the uncited age names a stage that the cited age doesn't, the uncited age is the authors' own claim.
- **What a citation covers.** A citation placed directly after an age is a citation for the age, unless it's clear from the sentence that it's for something else, such as a locality, a taxon or a zone.
  - "See [work] for discussion of the age" is also a citation for the age.
- **The original doesn't give the age.** If you read the original and it doesn't give the unit that age, the relayed age doesn't count.
  - Example: a paper gives the [Candeleros](../research/stratigraphy/c/candeleros.md) as "Cenomanian–Turonian" and cites a work that gives that age to the subgroup the Candeleros belongs to.
- **Relayed ranges.** A phrase such as "has been reported to range from…" combines ages from several works. Trace each end of the range to its original before that end contributes a stage.
  - Example: a paper on the [Djadokhta](../research/stratigraphy/d/djadokhta.md) lists earlier views as "Cenomanian to Early Maastrichtian", and the same paper determines a Campanian age itself.
- For how far you can rely on a thesis, a personal communication, a reference work, an edited book or a slip, see [evidence](evidence.md).

## 2. Which statements date the unit?

Set aside every statement that isn't about the age of this unit. None of the following dates the unit:

- **Another unit's age.** The age of a different unit, such as a correlative or a unit of the same name elsewhere.
  - The exception is where the authors themselves give this unit an age from the other unit's age.
- **The unit as it was once defined.** An age given before the unit was split, restricted or redrawn, unless the dated rock or fossils lie in the unit as we define it now.
  - We define the unit as the stratigraphic registry does. A member that the registry records under another parent is outside the unit.
  - Where the registry doesn't settle the question, go by the latest paper that defines or revises the unit.
  - If some of the old unit's rock is now outside the unit, a source that doesn't identify the part a fossil came from doesn't date this unit.
  - Example: for the [Kirtland](../research/stratigraphy/k/kirtland.md), the registry records the Naashoibito under the Ojo Alamo, and Ford (2000) names no member.
- **Beds the source doesn't firmly assign.** Where a paper maps the dated beds undivided with a neighboring unit, or notes that its boundary conflicts with another worker's, the claim adds no stage until a source that draws the boundary places those beds in the unit.
  - Record it on the **Open** line of the research entry.
  - Example: Fassett and Hinds (1971) find the top of the [Kirtland](../research/stratigraphy/k/kirtland.md) Paleocene on Mesa Portales, in rocks they map undivided with the Fruitland.
- **One age for several units together.** A table or map legend with one age for several units, a sentence with one age for two named formations, or an age for "these deposits as a whole".
  - An age like this dates none of the units individually.
  - A table cell that gives each unit its own age does date each unit.
  - Example: the "Aalenian to earliest Callovian" cited for the [Inferior Oolite](../stratigraphy/i/inferior-oolite.yml) is given for two groups together.
- **Beds that aren't named as the unit.** A statement about beds or an interval that it doesn't name as the unit, when the same paper dates the unit by name.
  - Go by the statement that names the unit.
  - If the paper never dates the unit by name, the statement counts where the paper identifies the beds as the unit.
- **A parent's range repeated for a child.** A range that a paper gives a child unit while citing the parent's source is a statement about the parent.
  - Example: [Puesto Antigual](../research/stratigraphy/p/puesto-antigual.md) was given the range of the whole La Amarga.
- **A title.** The title of a cited paper.
- **Your own correlation.** Any age that you reach by correlating units yourself.
- **A biozone, a fauna or a taxon.** The range of a biozone, or the age of a fauna or a taxon that is also known from other units.
  - Where the authors themselves place the unit, or part of it, in a stage, that does count.
  - Example: the [Niobrara Chalk](../stratigraphy/n/niobrara-chalk.yml)'s Turonian came from a zone that begins before the rock does.
- **A member's age**, when another source gives the whole unit a stage (see [Parents and children](#parents-and-children)).

### Parts of a unit

- An age for part of a unit counts as a claim about the unit, because the unit includes rock of that age.
  - A part is a locality, a horizon, a dated ash bed inside the unit, a section, or an informal division such as "the lower part".
  - An age for one part doesn't date the rest of the unit, and doesn't remove a stage from the rest.
  - Example: the lower part of the [Shaximiao](../research/stratigraphy/s/shaximiao.md) is dated as Oxfordian.
- If the authors date the whole unit from samples in one part, the age is the whole unit's.
  - Example: Jia and colleagues (2024) date the whole [Zuoyun](../stratigraphy/z/zuoyun.yml) as Albian from spores and pollen sampled in its middle and upper parts, and their fossil comes from its base.
- **A locality that another paper places in the unit.** An age belongs to the rock it was measured in, whatever unit the dating paper named.
  - If a later paper places a locality or its beds in this unit, an age that another paper gives that locality or those beds counts here. It counts whether the dating paper named another unit or no unit.
  - If the dating paper placed the locality in another unit, the age no longer counts for that other unit.
  - The paper that places the locality has to name the locality or the beds. Matching fossils or rock types yourself is your own correlation.
  - A locality placed in a named member is dated with the member (see [Parents and children](#parents-and-children)).
  - Example: Maidment and colleagues (2020) placed the *Spicomellus* locality in the El Mers II, and their 2021 paper moves it to the [El Mers III](../stratigraphy/e/el-mers-iii.yml).
- **A part that one paper calls a formation.** If one paper calls a part of the unit a formation and other papers don't, treat it as a part of the unit, unless the registry gives it a record of its own.
  - Example: "Isalo IIIb", in the [Isalo III](../research/stratigraphy/i/isalo-iii.md).

## 3. Which statements are claims?

A statement that dates the unit is a claim only if the age is the authors' own and the authors commit to it.

- **Studied or mentioned.** Test each statement, and not only the paper as a whole. A statement is the authors' claim if both of these are true:
  - The paper gives no citation for the age anywhere.
  - The statement belongs to the paper's study of the unit.
- **What a study is.** A paper studies the unit where the authors describe or re-examine rocks or fossils from the unit, or discuss the unit's geology.
  - One sentence that gives the authors' own identification of a fossil they examined is enough.
  - An opinion on the relationships of a named taxon isn't an identification. A review whose authors don't state that they examined the specimen gives an opinion.
  - A regional synthesis that places the unit, or a locality in the unit, in the authors' own stratigraphic scheme discusses the unit's geology.
  - Where the paper studies the unit, statements in the abstract, introduction and conclusions count too.
- **What isn't a study.** In each of these an age is a label and doesn't count, however it's worded:
  - A list, a table, a comparison or a mention of other finds.
  - A history of earlier finds or of earlier work.
  - A specimen that the authors haven't examined, such as a lost specimen.
  - The scoring of a taxon in a matrix.
  - A paper that mentions fossils its authors describe elsewhere.
- Examples of labels and claims:
  - "The Aptian [Dinosaur Beds](../research/stratigraphy/d/dinosaur-beds.md)", in a paper on a Tanzanian sauropod, is a label.
  - The [Jinhua](../research/stratigraphy/j/jinhua.md)'s Coniacian rested on a single label with no source, and we removed it.
  - Carrano and colleagues (2012) mention a lost tooth from the [Inferior Oolite](../stratigraphy/i/inferior-oolite.yml), and the age they give with it is a label. The same paper identifies bones from the [Kimmeridge Clay](../stratigraphy/k/kimmeridge-clay.yml), and the age it gives there is a claim.
- **The authors' own table.** A stage that the defining or describing authors give the unit in their own stratigraphic table or chart is a claim, as long as nothing they write contradicts it.
  - A table or figure that compiles or relays other works' ages gives labels.
  - Examples: the [Cullín Grande](../research/stratigraphy/c/cullín-grande.md)'s Albian counts. The [Walloon Coal Measures](../research/stratigraphy/w/walloon-coal-measures.md)' Aalenian comes from a compiled table and doesn't count.
- **Confidence words.** An age that the authors hedge with a confidence word is still a claim. The confidence words are "probably", "likely", "tentatively", "roughly", "presumably", "we suggest", "provisionally", "apparently" and "may be regarded as", and the conditional in a language such as Spanish ("tendría").
  - Example: the [Shawan](../research/stratigraphy/s/shawan.md)'s "probably Hettangian".
- **Possibility words.** An age given only as "possibly", "perhaps", "may", "might", "could" or "cannot be excluded" isn't a claim.
  - This includes a stage named as a possible extension of the range the authors commit to: "may extend down to Santonian", "to the Hauterivian or possibly Aptian".
  - Examples: the [Lameta](../research/stratigraphy/l/lameta.md)'s Santonian and the [Tendaguru](../research/stratigraphy/t/tendaguru.md)'s Aptian.
- **Queried stages.** A queried stage inside the range the authors commit to is part of their claim, and the stage counts: "Carnian to Rhaetian (?)" for the [Gruhalde](../research/stratigraphy/g/gruhalde.md), "(Tithonian?) Berriasian to Valanginian", "?Lower Santonian".
  - A queried stage at the end of a range counts.
  - A single queried stage ("Barremian?") counts when the paper gives no other age.
- **The paper's own supplement.** The supplement is part of the paper. An age that the paper sends you to the supplement for counts once you've read the supplement.
- **Figures.** A stage can come from a figure, or from the caption the authors printed with it.
  - Someone else's description of the figure isn't enough.
  - If the figure is missing from your copy, treat it as unread and write that in the research entry.
- **A paper that contradicts itself.** If neither statement is a plain misprint, both count. A plain misprint is a slip (see [evidence](evidence.md)).
  - Where a paper places one locality in two units, go by the paper's own description of the locality's position (the section, the beds above and below) over a summary sentence.
- **The whole paper.** Read the whole paper. A stage that the paper states outright for the unit, anywhere in the paper, counts.
  - A confidence word or a queried stage doesn't turn a limit, a relayed age or another unit's age into a claim.
- **Epochs.** These tests apply to epochs too. For each epoch in `period` that has no matching stage, find the claim behind it.
  - If there's no claim, remove the epoch and write why in the research entry.
  - Examples: the [Las Leoneras](../research/stratigraphy/l/las-leoneras.md)'s Late Triassic was only a possibility, and we removed it. The [Wangshi](../research/stratigraphy/w/wangshi.md)'s epoch had a claim behind it, and we kept it as a dispute.
- **A unit with no claim at all.** Where no claim gives the unit an epoch and the unit has no dated parent, `period` holds the epochs that relayed ages or reference works give, and `stages` stays empty.
  - Write in the unit's research entry that no claim supports `period`, and name in its **Open** line the works that would settle the age.
  - Examples: the [Mirambell](../stratigraphy/m/mirambell.yml)'s ages are all relayed. The [Arnstadt](../research/stratigraphy/a/arnstadt.md) is dated only in a synopsis.

## 4. Ages and limits

A limit is the oldest or the youngest age that a unit can have. It isn't the age at which the unit formed, so a limit alone never contributes a stage.

- **Dates that are limits.** A maximum depositional age from detrital zircons, or the date of a lava flow above or below the unit, is a limit.
  - Don't add a stage from a limit like this yourself.
  - A stage counts only where the authors conclude, as their own view, that the unit was deposited in that stage.
  - A stage that the authors give only to the number, or to a maximum, doesn't count.
  - Where a paper makes both kinds of statement, follow its conclusions.
  - Example: a dinosaur tooth from the [Hasandong](../research/stratigraphy/h/hasandong.md) was dated at 115 ± 10 Ma. That is the age of diagenesis, which follows burial, so it's a minimum age and adds no stage.
- **Statements that give only a limit.** A statement that gives only a limit contributes no stage, whether the limit comes from fossils, a date or neighboring units.
  - "Pre-Aptian" and "older than the Aptian" rule out the Aptian.
  - "No older than the Aptian" leaves the Aptian possible and rules out anything older.
  - Examples: the [Alto Shale](../research/stratigraphy/a/alto-shale.md)'s "Maastrichtian or older" and the [Lakota](../research/stratigraphy/l/lakota.md)'s "pre-Aptian".
  - Where a limit conflicts with the conclusion of the same paper, follow the conclusion. The limit then makes no `dispute`, either with the paper's own age or with any other claim.
- **Relayed limits.** A limit that a paper takes from someone else's work is relayed, and counts only once you've read the original.
  - Until then you can mention the limit in the research entry.
- **Limits you draw yourself.** The age of the unit above or below isn't a limit on this unit unless a source states that it is.
  - The exception is the order of beds inside one unit. A maximum age for the lower beds is also a maximum age for the beds that the sources place above them.
- **Where a limit applies.** A limit applies to the beds it was measured in. A maximum age also applies to the beds above them in the same unit, and a minimum age to the beds below them.
  - A limit from one area makes no `dispute` with a claim from beds elsewhere, unless a source ties the two together.
  - Example: the [Candeleros](../research/stratigraphy/c/candeleros.md)'s maximum age from zircons comes from the north, and Calvo's fossils from the south.
- **An age inside the limits.** Where the authors state an age inside the limits as their own view, the age counts.
  - Where the authors give the unit's age as the span between a maximum and a minimum age ("constrained to 145–136 Ma"), the span counts. The two ends may be dates from other units.
  - The stages are the ones the authors name, and not the stages of the two dates.
  - Example: the [Candeleros](../research/stratigraphy/c/candeleros.md), "in the Cenomanian–Turonian".
  - Don't combine limits into a span yourself, whether they come from one source or from two.

## 5. Which stages does a claim give?

### Stages named in words

- **Ranges.** A stated range covers every stage inside it: "Coniacian–Campanian" includes the Santonian.
  - A slash between two stages ("Upper Bathonian/Callovian") is a range.
- **Either-or.** A plain either-or between two ages ("Kimmeridgian or Neocomian") means that the authors haven't decided. It contributes both ages and every stage between them.
- **Impossible order.** A range printed in an impossible order contributes no stage, because the author didn't check it against a chart. Quote a phrase like this as printed. The rule covers two cases:
  - A range written youngest first ("Albian–Aptian").
  - A boundary hedge whose two stages aren't adjacent ("late Barremian or earliest Albian", with the whole Aptian between them). The wording implies a boundary that the two stages don't share.
- **Only an epoch.** A source that names only an epoch gives `period` alone.
  - The exception is a source that places the boundary between two epochs inside the unit, as with the end of the Cretaceous within the Scollard Formation. The beds just above that boundary belong to the first stage of the later epoch, so we record that stage.
  - A span alone ("late Campanian to Paleocene") isn't enough, because the unit may have a gap at the boundary.
  - Example: the top formation of the [Yezo](../research/stratigraphy/y/yezo.md) Group reaches the Paleocene, but no source places the end of the Cretaceous inside it, so the group's stages stop at the Maastrichtian.
  - Example: the [Prince Creek](../research/stratigraphy/p/prince-creek.md) is given as "Campanian to Paleocene", and coal beds near its top are dated early Paleocene from pollen. Neither names a stage, so they give the Paleocene alone. Its Danian comes from a drill core, where the end of the Cretaceous was found inside sands that a later paper places in the formation.
- **A stage boundary inside the unit.** A source that places a stage boundary inside the unit gives both of the stages it names.
  - Where the source names only the stage on one side ("the base of the Aptian passes through the unit"), record the older stage as well. The unit reaches below the boundary, and the source doesn't state how far.
  - Don't treat that older stage as the unit's oldest. If another source dates the unit older still, keep those stages too.
  - Example: Kerth and Hailwood (1988) place the base of the Aptian at least 25–30 m below the top of the Shepherd's Chine Member of the [Vectis](../research/stratigraphy/v/vectis.md), so the Vectis is Barremian and Aptian.

### Numbers

- **The chart we use.** We use the stage boundaries of the International Chronostratigraphic Chart v2024/12, from the International Commission on Stratigraphy (ICS). They are the base ages listed in `schema.yml`.
  - Papers date rocks against whichever chart was current when they were written, and some boundaries have moved since. The base of the Barremian is 126.5 million years ago (Ma) in the Geologic Time Scale 2020 (GTS2020) but 125.77 Ma in the current ICS chart, so "126 million years old" is Barremian on one chart and Hauterivian on the other.
  - When you place a number in a stage, use the current chart and write in the research entry that you did.
  - A number with no stage named gives the stage on the current chart, placed by its central value.
- **The number explains the stage.** Most of the time a paper names a stage and the number is only there to help the reader ("a Cenomanian age ... about 93 million years ago"). Go by the stage the paper names, even if the number falls in a neighboring stage on today's chart, and mention the difference in the research entry.
  - The stage was usually worked out from fossils, magnetic reversals or the units above and below, and that evidence doesn't change when a chart does.
- **The stage was looked up from the number.** Where the authors had a radiometric date and looked up the stage on the chart of the day, go by the number, and write in the research entry that the paper's stage came from an older chart. "122 Ma (early Aptian)" was right in 1999, but 122 Ma is late Barremian on today's chart.
  - Example: many localities in the Morrison are labeled "early Tithonian" from charts that put the base of the Tithonian at 150.8 Ma or about 152 Ma. The current chart puts it at 149.2 Ma, so a locality dated at 150–151 Ma is Kimmeridgian ([Morrison Tithonian labels](../research/topics/morrison-tithonian-labels.md)).
  - Where the stage rests on the date and also on other evidence the paper discusses, such as fossils or position, go by the stage the authors name, as you would for a number that explains the stage.
  - Example: Hunt and Lucas (1992) give the lower [Kirtland](../research/stratigraphy/k/kirtland.md) as early Maastrichtian from radiometric dates, palynology and its position between dated strata, so we go by the Maastrichtian they name.
  - Where a paper gives two stages for one date on two time scales and prints no date, the paper gives no stage.
- **Albian at 97–99.5 Ma.** A measured date of roughly 97–99.5 Ma that a paper describes as Albian, or as "at the Albian–Cenomanian boundary", is labeled from an old chart. Place the date in the Cenomanian, whose base is at 100.5 Ma.
  - A number that was estimated by attaching an age to a biostratigraphic level keeps that level's stage.
  - Trace the number to the source that produced it before you move it to another stage.
  - A unit with a bed of its own dated older than 100.5 Ma keeps the Albian.
  - Examples: we moved the [Mussentuchit](../research/stratigraphy/m/mussentuchit.md)'s date to the Cenomanian. The [Terra Cotta Clay](../research/stratigraphy/t/terra-cotta-clay.md)'s number is an estimate, so it keeps the Albian. *Abydosaurus* has a maximum age of 104.46 Ma below it and the Dakota at 101.4 Ma above it.
- **Uncertainties.** Place a date by its central value, and write in the research entry if the error range reaches into the next stage.
  - Example: the date for the [Lujiatun](../research/stratigraphy/l/lujiatun.md) is 0.015 million years above the current base of the Barremian.
- **Recalibrated dates.** Use the newer figure and mention the older one.
  - Where two recalibrations of one date disagree, or a later paper rejects a recalibration, give each in the research entry. If they fall in different stages, both stages count.
  - Watch for old boundary ages quoted as dates. A range that ends at "65.5 Ma" uses an older age for the end of the Cretaceous (66.0 Ma today), and doesn't date the rock.

### Regional and obsolete stages

- **Converting a stage.** Convert regional and obsolete stages (Neocomian, Senonian, Rhaetic, Volgian, land-vertebrate faunachrons, North American land mammal ages) using the GTS2020 period chapters, or a published regional correlation where the GTS2020 chapters give none.
  - Quote the conversion. Never convert from memory.
  - Cite the correlation on the unit, and put one sentence about the conversion in the `notes:` of the paper whose stage you converted.
  - If the unit already has international stages and the regional term is only quoted, add a conversion only when it changes the result.
- **A name that once covered a different interval.** A stage name with an international meaning may have been used for a different interval, as "Kimmeridgian" is in the British sense.
  - Convert the stage if the paper or GTS2020 states that the usage differs. Otherwise take the name in today's sense.
- **A correlation that has since moved.** Before stage boundaries were tied to dates, a stage name used outside Europe recorded a correlation with European rock, and some of those correlations have moved. The name hasn't changed its meaning, so no paper notes a difference in usage.
  - A paper shows that its correlation differs from today's where its own chart or text places in the same stage another unit that a source you've read dates, from evidence it sets out, to a different stage.
  - Both halves have to come from sources. The paper places the other unit, and a source dates it. Don't date the other unit yourself.
  - Convert the stage with a published correlation if there is one. If there's none, the stage adds nothing. Quote what the paper printed in the research entry, and name the unit that shows the difference.
  - A regional age that the paper gives in its text still counts, and is converted like any other regional stage.
  - A stage that the paper gives with nothing to test it against is taken in today's sense.
  - Example: Reeside (1924) draws the [Fruitland](../research/stratigraphy/f/fruitland.md) opposite the "Maestrichtian" on a chart that also puts the Pictured Cliffs Sandstone and the upper Lewis Shale there. Newman (1987) dates those two late Campanian from ammonite and pollen zones, so the chart adds no stage.
- **Land-vertebrate faunachrons.** Convert a faunachron with the calibration that the paper itself gives. Where the paper gives none, use the calibration of the scheme the paper follows:
  - GTS2020, for papers that use Lucas's faunachrons.
  - Martz and Parker (2017), for papers that use the faunachrons as Martz and Parker revised them.
- The two calibrations disagree, so never mix them.

## 6. Which claims are superseded?

- An older claim is superseded, and its stages are removed, only where a published work supersedes it. That work may be by the same authors or by others. It can supersede the claim in two ways:
  - **Rejection.** The work names the claim, or the paper that made it, and either states that the age is wrong or chooses another age against it. Words such as "rather than", "not", "contra", "instead of" and "younger than previously proposed" show a choice. Giving a different age after mentioning the older one isn't a rejection.
  - **Re-examination.** The work re-examines the evidence behind the claim, such as the same fossils or the same samples, and finds a different age.
- **Naming and rejecting can be in different sentences.** "Previous studies" that the work cites for the older age count as named.
  - A work that rejects an age "in the literature" names only the works it cites there.
- **The same author with a different age.** A later paper by the same author supersedes the older claim only in one of the two ways above. An author who gives a new age without mentioning the old one hasn't revised it.
- **What is removed.** Only the stages and beds that the work rejects are removed.
  - If the work rejects a claim for part of the unit, the claim stays for the rest. A single range given for the whole unit stays whole.
  - When authors narrow their own range, only the stages they give up are removed.
  - Examples: the claim for the [Shaximiao](../research/stratigraphy/s/shaximiao.md) is rejected for the lower part only. For the [Candeleros](../research/stratigraphy/c/candeleros.md), Calvo (1999) gives up the Cenomanian that Calvo (1991) gave.
- **What isn't a rejection.** None of these supersedes a claim:
  - Rejecting another conclusion of the same paper.
  - Rejecting one part of the paper's evidence while the rest still supports the age.
  - A label.
  - A relayed rejection.
  - The claim being older, or resting on a weaker kind of evidence.
  - "Now regarded as…", unless the work names the claim or its author.
  - Reporting that the claim hasn't been accepted, without calling it wrong.
  - Preferring another age on data that the work doesn't present.
- Example: Fassett and Steiner (1997) doubt that the vertebrates can fix the age of the [Kirtland](../research/stratigraphy/k/kirtland.md), but they report Hunt and Lucas's early Maastrichtian without calling it wrong. That isn't a rejection.
- Example: Dai and colleagues (2020) write that Wang and colleagues' (2018) Oxfordian for the lower [Shaximiao](../research/stratigraphy/s/shaximiao.md) "has not been widely accepted", and prefer a Middle Jurassic age on dates they haven't published. That isn't a rejection either.
- **What to write.** Quote the sentence that supersedes the claim in the research entry. Keep the superseded claim in its own paper's `notes:`.
  - Examples: the [Iren Dabasu](../research/stratigraphy/i/iren-dabasu.md) keeps a claim that no source supersedes. Hicks and colleagues (1999) reject the [Bayanshiree](../research/stratigraphy/b/bayanshiree.md)'s early Campanian, which came from Jerzykiewicz and Russell (1991).
- **Volcanic dates from below.** Where a dated ash or lava at the base of the unit, or at the top of the unit beneath it, shows that the unit can be no older than a given age, a stage that ends before that age doesn't count. This holds even when a claim from fossils or palynology includes the stage.
  - Record the claim in its paper's `notes:`.
  - The date only removes stages. A limit never adds one.
- No other limit removes a stage, including a date from above the unit (see [Dispute](#8-dispute)).

## 7. Union

- Record every stage that is left after steps 2 to 6.
- Record the range without a break, even across a hiatus or between two claims that don't meet. The stages in the gap aren't a claim that the unit has rock of those ages. Name the gap in the research entry.
- `period` holds the epochs that the stages fall in, and any epochs that the sources name.

## 8. Dispute

- Claims that don't overlap are a `dispute` where they date the same beds, so that they can't both be right, and neither is superseded.
- None of these is a `dispute`:
  - Ages for different parts of a unit.
  - Claims that overlap.
  - A difference finer than a stage.
- Where claims for the same fauna or the same beds differ between localities, and a paper proposes that the unit is older in one place than in another without testing it, the claims are still a `dispute`. Record the proposal under **Open** in the research entry.
  - Example: Wang and colleagues (2018) give the lower [Shaximiao](../research/stratigraphy/s/shaximiao.md) and its fauna as Oxfordian at Zigong, and Dai and colleagues (2022) give it as Bajocian at Yunyang and suggest that the formation "may be laterally diachronous".
- The same test applies where a source names an epoch that doesn't contain the epochs of the unit's stages. Don't resolve the conflict by choosing a side.
- Where a limit rules out a stage that another source gives, record the disagreement as a `dispute`, unless step 6 removes the stage.
- A relayed age or a relayed limit makes no `dispute` until you've read the original. Mention it in the research entry.
  - Example: Averianov and colleagues (2021) write that the [Murtoi](../research/stratigraphy/m/murtoi.md) "has traditionally been dated as Berriasian–Hauterivian". That made no `dispute` with the Barremian–Aptian from its vertebrates until we read Skoblo and Lyamina (2001), who give the formation that age.
- **Writing the `dispute` summary.** Open by naming the limit that is disputed and its age: "The older, Santonian, limit is disputed", not "The older limit is contested".
  - Give what each named paper states. Don't write that no paper rejects, dates or supports something ("no later paper rejects either"), because we may not have the paper that does.
  - In a research entry, limit a statement like that to the papers read: "neither is rejected in the papers read".

## Reasons to re-evaluate the age of a unit

A unit's age is settled only for the sources and the names we had when we worked it out. Go through the steps again when any of these happens:

- A name for the unit is added, removed or changed. Papers may date the unit's rocks under a name we didn't look for.
- A paper moves rocks into the unit or out of it.
- We get a paper that we cited but hadn't read. This matters most for the original behind a relayed age.
- A new paper dates the unit, or rejects an age we use.
- A paper we've already read is replaced by a better copy.
- The rules in this file change.

If the stages stay the same afterwards, write in the research entry what changed and that the age still stands.

## Parents and children

- **Date a parent from its own sources.** Never date a parent from its children in the registry. The registry holds only the units that our records name, so its children are a sample of the parent's children, and the union of a sample isn't the parent's span.
- **Where a group or formation gets its stages.** Use the first of these that gives a stage:
  1. A source that dates the group or formation as a whole.
  2. A source that dates every member it lists for the group or formation. Ages for samples or localities count as the age of the member they lie in.
  3. The union of the ages of every member that a published scheme lists, with each member's age taken from a source on that member. Name the scheme and each source in the research entry.
- Don't go on to a later option when an earlier one gives a stage. A source that gives only an epoch for the whole unit adds to `period`, and you still go on to the next option for the stages.
- **How to apply the three options.**
  - "Member" here means any named unit inside the parent, such as a formation inside a group, whether or not the registry records it.
  - An age for an unnamed part counts under any of the three (see [step 2](#2-which-statements-date-the-unit)).
  - A locality or horizon that the source places in a named member is dated with the member, even where the source also names the parent ("Packard Shale Formation, Cabullona Group; Campanian").
  - One age for several members together counts for the parent only where the source states that those members make up the whole parent.
- **Check a child against its parent.** Don't use a child to widen its parent. A child whose stages fall outside the parent's stages is a problem to resolve by reading: either the child's age or the parent's sources are wrong or incomplete.
  - For a bed nested in its parent's record, validation makes this check.
- **A unit that no source dates directly** gets its parent's `period`, but not its parent's `stages`.
  - The only exception is a member or bed whose parent is dated to a single stage. It gets that stage, because no other stage is possible.
  - Example: the Carnosaur Bed and the Sauropod Bed of the [Lameta](../research/stratigraphy/l/lameta.md).

## Species

- **The type horizon.** A species' `period` is the age of the horizon its type specimen came from. It doesn't cover every horizon the species is known from.
  - Referred material from older or younger beds goes in `location.notes`, and doesn't widen the stages.
  - Example: the holotype of *Heterodontosaurus* came from the lower [Clarens](../research/stratigraphy/c/clarens.md), and a referred skull came from the Upper Elliot beneath it. The species is dated by the Clarens.
- **Horizon or formation.** Sort the statements into those that date the type horizon and those that date the formation as a whole. Where a source dates the horizon, use the statements about the horizon, and never the unit's range.
  - Example: for [*Oryctodromeus*](../research/genera/O/Oryctodromeus.md), every Albian statement is about the Blackleaf broadly, while the describing paper dates "this portion of the formation" as Cenomanian.
- **Statements about the horizon that differ.** Record their union, under the same rules as a unit's `stages`. An older claim is removed only if it's superseded, and two claims that can't both be right are a `dispute`.
  - The unit's range adds nothing to a dated horizon.
- **No source dates the horizon.** Record the unit's `stages`. If the unit spans more than one stage, also set `period.resolution: unit`.
  - `unit` means that nobody has dated the species itself, so its age is the unit's. Validation checks that a species marked `unit` has exactly its unit's stages.
- **Inside the unit's range.** A species' age has to fall within its unit's range, with two exceptions. Mark each one in `period.resolution` and explain it in `location.notes`:
  - `reworked`: a type specimen reworked from older beds gets the age of the older beds.
  - `horizon`: a type specimen whose bed is uncertain gets the stages of every bed it may have come from.
- Validation reports any other species whose epochs or stages fall outside its unit's.
  - Example: *Craterosaurus*, reworked into the Potton Nodule Bed (see [Woburn Sands](../research/stratigraphy/w/woburn-sands.md)).
- **A unit with no stages.** Where the species' unit has no `stages`, validation checks the species' stages against the nearest parent that has them. A bed or member lies inside its parent even when no source dates it.
