# Names

These rules cover what we record about a name: what it means, and how to say it. On a genus and on a species they govern `etymology` and `pronunciation` (its `phonetic` and `ipa`).

To find out what a paper prints about a name, use the `research-naming` skill, which has the naming papers read whole. A search of a paper can't show that it gives no etymology or no pronunciation.

## Terms

- **Naming paper.** The paper that first published the name. A genus and each of its species can have different naming papers: *Shaochilong* was named in 2009 for a species named in 1964 under another genus.
- **Element.** One of the parts a name is built from, such as "Shaochi" and "long" in *Shaochilong*.
- **Stem and ending.** In a compound name, the ending is the last element (`-saurus`, `-raptor`, `-long`) and the stem is everything ahead of it.
- **Epithet.** The second word of a species name, such as *maortuensis*.
- **Vowel key.** The list of spellings in [Pronunciation](#the-vowel-key), one for each vowel sound.
- **Research entry.** A dated entry under `research/`, where we record our reasoning. The reasoning behind the pronunciation rules is in [phonetic respellings](../research/topics/phonetic-respellings.md).

## Etymology

An `etymology` gives what the naming paper prints about the name. It isn't our own account of where the name comes from.

- **Go by the naming paper.** Give the elements, the language of each, and the meaning of each, as the paper gives them.
  - For a species first named under another genus, the epithet goes by the paper that named the species.
- **Spell a source word as the paper spells it.** If the paper prints "Shaochi", write "shaochi", also where a dictionary would romanize the word differently.
- **Leave out what the paper doesn't print.** Don't add characters of another script, a romanization with tone marks, or a meaning, unless the paper prints them.
  - If another source gives them and they are worth having, list that source in the genus's `references`, with a note that says what it provides.
- **Give the paper's reason for the name.** If the paper explains why the name was chosen, give that reason and no other.
  - Example: the record for *Shaochilong* once gave the name as "referring to its shark-like serrated teeth". Brusatte and colleagues (2009) refer it to carcharodontosaurids, the "shark toothed" theropods, as a group ([research entry](../research/genera/S/Shaochilong.md)).
- **Leave a gap where the paper leaves one.** If the paper doesn't explain part of the name, don't explain it for them.
  - Example: the paper doesn't explain why *Shaochilong* has "Shao" where the Mandarin word for shark is *shā*, so the record is silent on it.
- **If the naming paper gives no etymology,** you can give one from a later published work. List that work in the genus's `references`, with a note that begins "Provides the etymology". If no published work gives one, leave the field out.
- **An `etymology` gives the etymology and nothing else.**
  - It names no work: not the naming paper, which is the taxon's `erected_in`, and not a later source, which its reference note identifies.
  - It names no one as the author of the name, such as who chose or coined it.
  - It gives no history of the name, such as an earlier combination, an emended spelling or a replacement for a preoccupied name. Those go in `erected_as` and `synonyms` ([taxa.md](taxa.md#authorities)).
- An `etymology` is editorial prose, so it is written in American English ([CONTRIBUTING.md](../CONTRIBUTING.md#contribution-quality-standards)).
- Add each source word you quote to `dictionaries/etymology-roots.txt`, spelled as the paper spells it, so the spellcheck accepts it. Remove a word from that file when no record quotes it any longer.

## Pronunciation

`pronunciation.phonetic` is a respelling that an English reader can say without knowing any phonetic alphabet. `pronunciation.ipa` is a transcription in the International Phonetic Alphabet.

### What decides a value

Work down this list, and stop at the first line that applies.

1. **A pronunciation the naming paper states** decides the syllables. Keep its syllables also where a rule below would spell them differently.
   - Example: Funston and colleagues (2020) give *Oksoko* as "Oak-soak-oh", so the value is `OAK-soak-oh`, with the `oh` that the rule on an unstressed "o" would otherwise change.
   - Where the paper marks no stress, add it by [Stress](#stress).
2. **The record's `ipa`** decides which syllables are stressed.
3. **The rules below** decide everything else.

Most names have no stated pronunciation, and their values rest on these rules and on our judgment of how English speakers read the stem. Write that in the research entry when you set one.

### The form of a value

- A value is syllables separated by hyphens, in plain letters only.
- Every stressed syllable is in capitals, primary or secondary. The rest are lowercase. Example: `MON-o-LOF-o-SOR-us`.
- A one-syllable name needs no capitals.
- A value holds one form of the name. Don't give alternatives.
- Don't use an English word to stand for a syllable when the vowel key can spell it. Write `to`, not `toe`, and `MIE-kro`, not `MIKE-ro`.

### The vowel key

| Spelling | Sound |
|---|---|
| `a` | cat |
| `ah` | father |
| `ay` | bay |
| `aw` | saw |
| `ee` | feet |
| `eh` | bed |
| `i` | sit |
| `ie` or `y` | eye |
| `o` | hot |
| `oh` | go |
| `oo` | food |
| `ow` | cow |
| `or` | for |
| `uh` | the vowel in "the" |
| `u` | cup |

- **An unstressed "o" is written `o`,** in any syllable that isn't stressed, whether it is said as in "go" or reduced. A stressed one is `OH`. Example: `PROH-to-SEH-ruh-tops`.
- **`ow` is always the vowel of "cow".** Where `ow` would spell an English word that has the vowel of "go" (show, tow, bow, low), write `aow`. Example: `shaow-CHEE-long`.

### Stress

- Where the record has an `ipa`, the capitals follow its stress marks.
- Where it has none, the ending takes the stress given in [Endings](#endings).
- A stem of two or more syllables takes one stress of its own, placed where English stresses the word or name the stem comes from.
  - This is a judgment about English usage. It rests on no source.
- A stress that the naming paper marks is kept, also where the ending's usual stress differs.

### Endings

An ending is spelled the same way in every value.

| Ending | Spelling |
|---|---|
| `-saurus` | `SOR-us` |
| `-raptor` | `RAP-tor` |
| `-venator` | `veh-NAY-tor` |
| `-ceratops` | `SEH-ruh-tops` |
| `-titan` | `TIE-tuhn` |
| `-pelta` | `PEL-tuh` |
| `-tholus` | `THOH-lus` |
| `-long` | `long`, with the stress on the syllable before it |
| `-odon` | `o-don`, with the stress on the syllable before it |
| `-ia` | ends `uh`, with the stress on the third syllable from the end |
| a final `-us` | `us` |

Two endings have two forms, by how the name divides:

- **`-nykus`.**
  - Where the "n" is drawn into a stressed syllable before it, the ending is `ik-us`. Example: `muh-NON-ik-us` (*Mononykus*).
  - Where the stem stands whole and keeps its own stress, the ending is `NY-kus`. Example: `LIN-huh-NY-kus` (*Linhenykus*).
- **`-gnathus`.**
  - After a linking "o", the ending is `OG-nuh-thus`, with the stress on that syllable and the "g" sounded. Example: `komp-SOG-nuh-thus` (*Compsognathus*).
  - After anything else, the ending is `NATH-us`. Example: `OB-uh-lig-NATH-us` (*Obelignathus*).

### Stems

- **A stem shared by several names takes one spelling.** Before you respell a stem, look at the other values that have it. Example: `foo-KOO-ee` in *Fukuiraptor*, *Fukuisaurus*, *Fukuititan* and *Fukuivenator*.
- **Greek and Latin elements** are read as Latinized names are read in English. Example: "Cae-" is `SEE`, as in "Cenozoic".
- **A stem from a place, a people, a person or a deity** is read in the language it comes from, in the form English speakers use to approximate it.
  - The consonants follow the source language, also where an English reader would guess otherwise from the spelling. Example: the Spanish "j" in `OH-ho-SEH-ruh-tops` (*Ojoceratops*).
  - The stress follows the source language. Example: `rin-KOHN` for Rincón.
- **A pinyin syllable** is respelled by its pinyin value.
  - "ch" is `ch`, "x" is `sh`, "q" is `ch`, and "zh" is `j`.
  - "Jiang", "lian", "liao" and "qiu" are each one syllable. Example: `SHEEN-JYAHNG` for Xinjiang.
  - "ao" is `ow`, or `aow` by the rule in the vowel key.
  - Where the name's published spelling differs from the Chinese word behind it, go by the published spelling.

### Species epithets

A species value follows every rule above. Its endings are:

| Ending | Spelling |
|---|---|
| `-i` | `ie` |
| `-ii` | `ee-ie` |
| `-ae` | `ee` |
| `-orum` | `OR-um` |
| `-ensis` | `EN-sis` |

An epithet that is a word in another language and only happens to end in "i", such as the pinyin *shenqi*, isn't a Latin genitive. Respell it by its own language.

### The `ipa`

- Record an `ipa` only from a source that publishes one:
  - a dictionary, such as Merriam-Webster, for a name common enough to have an entry (*Tyrannosaurus*, *Stegosaurus*, *Triceratops*);
  - the naming paper, where it prints phonetic symbols.
- Wikipedia isn't a source for an `ipa`. Its transcriptions are written by its editors and usually cite nothing.
- Don't write an `ipa` from the record's `phonetic`. The `ipa` decides the stress of the `phonetic`, so one derived from it adds nothing and looks like a source.
  - Example: three such values were removed from *Phuwiangvenator*, *Variraptor* and *Kansaignathus*.
- Many `ipa` values were recorded before this rule, and none records where it came from. Until a value has been checked against a dictionary, it still decides the stress of the `phonetic`, but don't rely on it for anything else, and don't copy it to another record.
- Where an `ipa` and these rules disagree about anything but stress, raise it with the maintainers. Don't change either on your own.
