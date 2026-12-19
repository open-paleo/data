# References

These rules cover how we record a cited work and how we cite it. They govern every entry in the reference store, including its key, its `year`, `authors`, `journal`, `book`, `publisher`, `series`, `pages` and `also_cited_as`. They also govern the form a citation takes in editorial prose. Other questions about a source have rules of their own:

- How far you can rely on a thesis, a personal communication or a reference work is in [evidence.md](evidence.md).
- Which papers a genus cites in its `references` is in [taxa.md](taxa.md).

## Terms

- **Reference store.** The folder `references/`, which holds one file for each cited work, at `references/{letter}/{key}.yml`. A record cites a work by its key.
- **Key.** The name of an entry: the first author's surname in lowercase, then a year, then a letter, as in `osborn1905a` and `royo-torres2020a`.
- **Naming paper.** A work that publishes a new name for a taxon. A work that publishes a replacement for a preoccupied name is a naming paper too.
- **Available.** A name is available once it has been published in a way that meets the zoological code. The year a name became available is its authority year.
- **Editorial prose.** The text we write in `narrative`, `etymology`, `dispute`, `diagnostic_features`, `type_specimen.material`, `synonyms[].reason` and `references[].notes`.

## Keys

- **Lowercase the surname and remove its spaces. Make no other change.** Every other character the author writes belongs in the key:
  - Diacritics: `maryańska1975a`, `prieto-márquez2022b`.
  - Special letters such as `ł`, `ø` and `æ`: `słowiak2020a`.
  - Hyphens: `pereda-suberbiola2009a`.
  - Apostrophes: `d'emic2012b`, `o'connor2005a`.
- A surname of several words loses its spaces and keeps any hyphen it already has: `geoffroysaint-hilaire1825a`, `aranciagarolando2024a`.
- Only the first author's surname goes in the key, however many authors the work has.
- **An organization's key is the abbreviation it publishes under,** not its name spelled out: `iczn2023a` for the International Commission on Zoological Nomenclature, `rom2007a` for the Royal Ontario Museum.
- The `{letter}` folder is the key's first character without its diacritic, so `ősi2010a` is filed under `o/` and `słowiak2020a` under `s/`.
- **A new work takes the next free letter.** Letters are given in the order entries were added, so `a` isn't necessarily that author's first paper of the year. Never change the letter of an existing key to make room.
- **Before you add an entry, search the store for the work by DOI and by title,** not only by key. The same work may already be filed under another year.

## Years

An entry has one year. The key gives it and the `year` field gives it, and the two never differ. There is no separate print year or citation year.

Which year that is depends on whether the work is a naming paper. Decide that first.

### A naming paper

**A naming paper takes the year its names became available under the zoological code.** The build takes each taxon's authority year from the entry, so the entry has to give the year the code gives.

- **Before 2012, an online release doesn't count.** The names date from the printed issue.
  - Example: the paper by Canale and colleagues that names *Skorpiovenator* went online in December 2008 and was printed in 2009. Its key is `canale2009a`.
- **From 2012, an online release counts only if the work prints evidence that it was registered in ZooBank** (Article 8.5.3 of the code). Any one of these is evidence:
  - A sentence that the work is registered in ZooBank.
  - The ZooBank identifier (LSID) of the work.
  - The ZooBank identifier of a new name or nomenclatural act in the work.
- An identifier for a name alone is enough. The code's examples under Article 8.5.3 count "the registration number assigned to the work or to a new name or nomenclatural act introduced in the work".
  - Example: the addendum that names [*Jingiella*](../research/genera/J/Jingiella.md) went online in April 2024, in an issue labeled 2025. It prints identifiers for the genus and the species, and no identifier for the work. Its key is `ren2024b`.
- **Without that evidence, the names date from the printed issue.**
  - Example: the paper by Sánchez-Hernández and Benton that names *Camarillasaurus* went online in 2012 with no ZooBank registration and was printed in 2014. Its key is `sánchez-hernández2014a`.

### Any other work

**Any other work takes the year it first became available to read, and an online release counts.** Old papers often print the date they were read to a society, modern ones print the date they were accepted, and an issue's label can be earlier or later than the issue. The date a work could first be read is the only date we can find for every entry.

- A print date, a cover date and an issue label don't decide the year.
  - Example: Kocsis and colleagues' paper went online in 2013 and was printed in 2014. It names no taxon, so its key is `kocsis2013a`.
  - Example: an article that appeared in May 2025, in an issue labeled 2024, is keyed 2025.
  - Example: Rauhut and Hungerbühler's review of European Triassic theropods has the 1998 cover date of *Gaia* 15, but the volume wasn't published until 2000. Its key is `rauhut2000a`.
- A date the work was read to a society, and a date it was accepted, don't decide the year either.
  - Example: Broom read a paper to a society in 1909, and the paper asks to be cited as 1910. It appeared in a collected volume that can't have been issued before 1912, so its key is `broom1912a`.

### Rules for both

- **An accepted manuscript doesn't count.** A version posted before copy editing and page composition, such as a journal pre-proof, isn't the work. The year is the year the typeset version was first released.
- **A publisher's label doesn't settle a year, and neither does a count of citations.** The year is still the one the rules above give.
- **How later papers cite a work is evidence of when it appeared,** and it's often the best evidence there is. A volume dated one year and issued the next is usually cited under the year it was issued.
  - Count the citations in reference lists, where the author, the year and the title appear together. A year next to an author's name in running text may belong to a neighboring citation.
  - Example: Norman's monograph on *Hypselospinus* has a 2014 volume date, but later papers overwhelmingly cite it as 2015. We read that as the year the volume was issued, so its key is `norman2015a`.
- **If the evidence doesn't settle the year, leave the key as it is.** Correct the prose that disagrees with the key.
  - Example: a release of [*Horns and Beaks*](../research/topics/horns-and-beaks.md) in November 2006 is possible, but nothing shows that copies were available before 2007, the year the book prints. Its key stays `carpenter2007a`.

### Renaming a key

- **Rewrite every sentence that cites the key, in the same commit.** We don't keep the old key as an alias.
- Search `genera/` and `clades/` for the old key. In each record you find, check the prose as well as the `references` list. A sentence that still gives the old year is the mismatch you set out to fix.

## Citations in editorial prose

When you cite a paper in editorial prose, name its authors and its year. Don't write its key.

- **When the authors are the subject of the sentence,** put the year in parentheses:
  - One author: `Smith (1999)`.
  - Two authors: `Smith and Jones (1999)`.
  - Three or more: `Smith and colleagues (1999)`.
- **When the citation is an aside,** put all of it in parentheses, with a comma before the year:
  - `(Smith, 1999)`.
  - `(Smith and Jones, 1999)`.
  - `(Smith and colleagues, 1999)`.
- **For several citations in one set of parentheses,** separate them with semicolons and leave out the commas: `(Smith 1999; Jones 2000)`.
- Write `and` between authors, not `&`. For three or more authors write `and colleagues`, not `et al.` or `and others`.
- **A quotation keeps its source's wording,** including the way the source cites other works.
- **You can correct an obvious misprint of a name or a year in square brackets,** if the source's own reference list or its text elsewhere gives the correct form: "Sickman[n] et al., 2018", "[Scarborough] (2000)".
  - A variant spelling isn't a misprint. Record it in [`also_cited_as`](#a-work-cited-in-another-form).
- **Give a binomial's authority and year only where a description first mentions it.** After that, use the name alone.
- **Write a binomial's authority as the zoological code does.** `Genus species Author, Year` is a species still in the genus it was named in. `Genus species (Author, Year)` is a species that was moved from the genus it was named in.

The `Citation format` validation check reports each of these outside a quotation:

- `&` between capitalized names.
- A single citation in parentheses with no comma, as in `(Author Year)`.
- `et al.`
- `and others (Year)`.

## A work cited in another form

You can't rewrite a citation inside a quotation to match the key. When a quoted source cites a work under another year, spelling or name than the entry has, record that form in the entry's `also_cited_as`. The citation check then accepts it.

Each form gives an `author`, a `year` or both. A field you leave out takes the entry's own value.

```yaml
id: kocsis2013a
year: 2013
also_cited_as:
  - year: 2014                      # print year; online in 2013
```

- The field also covers:
  - A variant transliteration: `author: Ratkevitch` on `ratkevich1998a`.
  - A second author named alone: `author: Miolano` on `casamiquela1983a`.
  - An edited work cited by its title: `author: Stratigraphic Dictionary` on `vereshchagin1979a`.
- **Keep each form as the pair the source printed.** If you split a name from its year, the check accepts that name with a year that no source gave it.
- **A form can give a `title`,** for a work cited under a title that isn't its own. An example is a chapter that the volume's contents page words differently from the chapter's own heading: `title: Stratigraphic distribution of Niobrara vertebrates` on `stewart1990a`. The entry's `title` field keeps the work's own wording.
- The build writes `also_cited_as` to the output with the rest of the entry, so that someone using the data can match a citation in one of these forms to the reference.

## Authors

- **Write each author as `Surname, F. M.`,** and separate authors with semicolons. The surname comes first, then the initials, with a space between initials and no hyphen: `Sues, H. D.`, `Lü, J. C.`
- A suffix goes last: `Jenkins, F. A., Jr.`
- Write an organization's name in full.
- **Spell a surname as the author spells it,** accents included. A dropped accent is an error.
- **Whether a surname takes a hyphen or a space is decided for each person,** from their own bylines: `Pereda-Suberbiola`, `González Riga`. Where the bylines vary, use the form that the store and the literature use most.
- **A transliterated name takes the form the store already uses.** If the store doesn't have the name yet, use the form most used in English: Nessov, not Nesov.
- A particle such as "von" or "de" follows the same rule as a transliterated name: `Huene, F. von`, `de Klerk, W. J.`

## Journals and editions

- **Name a journal's separate English edition in parentheses.** `Acta Geologica Sinica (English Edition)` is the translation hosted by Wiley, and `Acta Geologica Sinica` alone is the Chinese journal.
- **An entry describes one edition.** A paper published in one language and again in an English translation has two titles, two journals and two sets of pages. Take all of them from the edition whose pages you read, and never mix them.

## Books, chapters and series

- **A chapter in an edited volume names the volume in `book`.** The editors follow the volume's title in parentheses. Write them as you write `authors`, and end with `ed.` or `eds.`

  ```yaml
  book: "Mesozoic Vertebrate Life: New Research Inspired by the Paleontology of Philip J. Currie (Tanke, D. H.; Carpenter, K., eds.)"
  publisher: "Indiana University Press, Bloomington"
  pages: 237-242
  ```

- Every chapter of one volume gives the volume in the same words.
- A chapter has no `journal`.
- A book that isn't part of a volume has a `title` and a `publisher`, and no `book`.
- **The publisher goes in `publisher`,** followed by its city where the city is known: `Indiana University Press, Bloomington`. The publisher of a journal article takes no city.
- **A numbered series, such as a museum bulletin, goes in `series`,** and its number goes in `volume`.
- **A volume issued in parts takes the part number in `issue`.** This holds even if the book's title also names the part.
- **A page range in `pages` takes a plain hyphen:** `237-242`. The validator rejects an en dash or an em dash there.
