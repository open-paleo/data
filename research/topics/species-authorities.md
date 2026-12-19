# Species authorities

## How is a species recorded whose epithet was changed after it was named?

*2026-10-29*

**Conclusion.** It keeps the author and date of the paper that named it (ICZN Art. 33.2.2, 34.2.1). When the species was named in another genus, `erected_as` gives the binomial exactly as that paper printed it, ending included. When the epithet was changed within its genus, the printed spelling is a species synonym typed `emended spelling`, and `erected_as` stays unset, since the authority takes no parentheses (Art. 51.3); CONTRIBUTING states the rule. Of the 50 records a keyword scan flagged, nine had a changed epithet; the rest mention an emended diagnosis or a spelling of something else. Three of the five named in another genus, and *Owenodon hoggii*, had credited the species to the paper that erected its current genus. Governs `erected_as`, the species and genus-level `erected_in` and the `emended spelling` synonyms on [*Janenschia robusta*](../../genera/J/Janenschia.yml), [*Tornieria africana*](../../genera/T/Tornieria.yml), [*Mandschurosaurus amurensis*](../../genera/M/Mandschurosaurus.yml), [*Riabininohadros weberae*](../../genera/R/Riabininohadros.yml), [*Stygivenator molnari*](../../genera/S/Stygivenator.yml), [*Owenodon hoggii*](../../genera/O/Owenodon.yml), [*Sauropelta edwardsorum*](../../genera/S/Sauropelta.yml), [*Gargoyleosaurus parkpinorum*](../../genera/G/Gargoyleosaurus.yml), [*Jaklapallisaurus asymmetricus*](../../genera/J/Jaklapallisaurus.yml) and [*Pararhabdodon isonensis*](../../genera/P/Pararhabdodon.yml).

**Evidence.**
- *Janenschia robusta* and *Tornieria africana*: fraas1908a, p. LXXXVI: "a long-legged *G. africanus* and a more robust *G. robustus*" (translated), in the report of a talk, which suffices as a description before 1931 (Art. 12.1); fraas1908b, p. 141: "*Gigantosaurus africanus* E. Fraas … *Gigantosaurus robustus* E. Fraas". Sternfeld (1911, sternfeld1911a, p. 398) coins *Tornieria* and prints neither new combination.
- *Mandschurosaurus amurensis*: "Trachodon amurense nov. sp.", relayed from Riabinin's own citation of riabinin1925a, which is not held, in riabinin1930a, p. 3.
- *Riabininohadros weberae*: riabinin1945a, p. 5: "Orthomerus weberi sp. nov." (translated).
- *Stygivenator molnari*: paul1988a, p. 325: "AUBLYSODON MOLNARIS new species".
- *Owenodon hoggii*: owen1874b, p. 4: "If any Palæontologist should see in this a specific character he may, perhaps, accept the name of *Iguanodon Hoggii*". A conditional proposal does not make a name unavailable before 1961 (Art. 11.5.1), and the capital is lowered under Art. 28, not emended.
- *Sauropelta*: ostrom1970a, p. 103: "TYPE SPECIES: Sauropelta edwardsi, new species"; olshevsky1991a, p. 22, lists "Sauropelta edwardsorum Ostrom, 1970" among corrected patronyms.
- *Gargoyleosaurus*: carpenter1998a, p. 782: "Gargoyleosaurus parkpini gen. et sp. nov."; carpenter2001d, p. 457, Table 21.1: "Gargoyleosaurus parkpinorum Carpenter et al., 1998 (amended from parkpini …)".
- *Jaklapallisaurus*: novas2010a, p. 337: "Jaklapallisaurus asymmetrica nov. gen. et nov. sp."; ezcurra2023a, p. 1096: the name "was changed from the female 'asymmetrica' to the masculine 'asymmetricus'".
- *Pararhabdodon*: prieto-márquez2006b, p. 930, records that two 1997 papers "corrected the specific epithet isonense to isonensis". The naming paper, casanovas-cladellas1993a, and both 1997 papers are not held.

**Ruled out.**
- *Widening `erected_as` to any spelling that differs from the current name.* Its presence would then no longer mark a parenthetical authority.
- *Sternfeld (1911) as the author of Tornieria robusta and T. africana.* A Janenschia note said so; p. 398 coins only the genus.
- *Galton (2009) as the authority of Owenodon hoggii, and Riabinin (1930), Wild (1991) and Olshevsky (1995) for their species.* Each erected the current genus.

**Open.**
- Which Fraas (1908) appeared first, the report of the talk (fraas1908a) or the *Palaeontographica* paper (fraas1908b); neither copy shows an issue date. The records cite fraas1908a.
- The original spellings in four unheld naming papers, consistent in every later work read: barsbold1986a (*Conchoraptor gracilis*), rich1999a (*Tehuelchesaurus benitezii*; five papers misspell it *benitezi*), zhang1995a (*Jingshanosaurus xinwaensis*) and yadagiri1988a (*Kotasaurus yamanpalliensis*).

## Which instalment of Nopcsa (1911) names *Stegosaurus priscus*?

*2026-10-28*

**Conclusion.** Supersedes the *Loricatosaurus priscus* line of the 2026-10-28 entry on species named in another genus, which cited the April instalment and left the naming page unread. Nopcsa's paper appeared in two numbers of the *Geological Magazine*, March and April 1911, and the name is proposed in the March number, on its first page. The two numbers are separate store entries, the March one nopcsa1911b and the April one nopcsa1911a. The authority stays Nopcsa, 1911. Governs the species `erected_in: nopcsa1911b` on [*Loricatosaurus priscus*](../../genera/L/Loricatosaurus.yml).

**Evidence.**
- nopcsa1911b, p. 109: "On account of the small elevation of the neural arch of the dorsal vertebrae I propose to name this new Stegosaurian species Stegosaurus priscus. The type-specimen … bears the register number R. 3167".
- nopcsa1911a, p. 145: "(Concluded from the March Number, p. 115.)".

**Ruled out.**
- *One entry for both numbers.* They were issued separately, a month apart, each with its own DOI.

**Open.** Nothing.

## Which work made *Neuquensaurus* available?

*2026-10-28*

**Conclusion.** Powell (1992), the *Saltasaurus* osteology. Powell coined *Neuquensaurus* in his 1986 thesis, which is not published work under the Code, and printed it in 1987 without tying it to *Titanosaurus*; in 1992 he used it as a replacement name for *Titanosaurus*, with both species, which suffices for a nomen novum (ICZN Art. 13.1.3) without a "gen. nov.". The species keeps Lydekker (1893), who named it *Titanosaurus australis*. Governs the species `erected_in: lydekker1893a`, `erected_as: Titanosaurus australis` and the genus-level `erected_in: powell1992a` on [*Neuquensaurus australis*](../../genera/N/Neuquensaurus.yml).

**Evidence.**
- lydekker1893a, p. 4: "The first of the three Patagonian species, for which the name Titanosaurus australis is proposed".
- wilson2003b, p. 140: "Neuquensaurus first appeared in published form a year later (Powell 1987), but without explicit reference to its former status as a Titanosaurus species. Five years later, Powell (1992:199) referred to Neuquensaurus as a replacement for Titanosaurus ... Powell (1992) suffices as valid publication for the referral of T. australis and T. robustus to the replacement genus Neuquensaurus".

**Ruled out.**
- *Powell (1986) as the genus authority.* A thesis is not published under ICZN Arts. 8 and 9, and gives no available name; gonzálezriga2013a and the history in Upchurch and colleagues (2004, upchurch2004a) date the genus to it.
- *Powell (1992) as the species authority.* The record gave it; Powell transferred Lydekker's species.

**Open.** The held powell1992a is an English translation without the original's pages, so p. 199 is Wilson and Upchurch's.

## Who named *Teinurosaurus* and its species?

*2026-10-28*

**Conclusion.** Nopcsa (1928) named the genus, and Huene (1932) the species, as *Caudocoelus sauvagei*. Nopcsa's footnote naming *Teinurosaurus*, "New name for the piece described and figured by Sauvage", was printed against *Saurornithoides* by a printer's error that Nopcsa corrected in 1929; a misprint keeps the original credit, and the footnote's reference to Sauvage's published description is an indication that makes a genus name available before 1931 (ICZN Art. 12.2.1), with no species required. Huene, missing the correction, named the vertebra *Caudocoelus sauvagei*; Olshevsky (1978) made that species the type of *Teinurosaurus*, the first species referred to it (Art. 69.2.2). Governs the species `erected_in: huene1932a`, `erected_as: Caudocoelus sauvagei` and the genus-level `erected_in: nopcsa1928c` on [*Teinurosaurus sauvagei*](../../genera/T/Teinurosaurus.yml).

**Evidence.**
- nopcsa1928c, p. 183: *Teinurosaurus* listed under Aublysodontinae, with the footnote "New name for the piece described and figured by Sauvage" set against *Saurornithoides*.
- huene1932a, p. 53: "Caudocoelus sauvagei n. g. n. sp.", for "a distal caudal vertebra of a coelurosaur" from Boulogne-sur-Mer (translated).
- olshevsky1991a, p. 120: "Genus: Teinurosaurus Nopcsa, 1928 emend. 1929", with "T. sauvagei (von Huene, 1932) Olshevsky, 1978 (Type) = Caudocoelus sauvagei von Huene, 1932".

**Ruled out.**
- *Nopcsa (1928) as the species authority.* The record gave it; Nopcsa named no species.
- *Teinurosaurus as unavailable for want of a species, or because of the misplaced footnote.* A genus name published before 1931 needs no included species, and the 1929 correction shows which taxon the name was for.

**Open.** Nopcsa's 1929 correction has not been read; Olshevsky's "emend. 1929" relays it. Nor has Olshevsky (1978), whose held copy is a one-page excerpt from another section.

## When was *Megalosaurus nethercombensis* named: 1923 or 1926?

*2026-10-28*

**Conclusion.** 1923. Huene's summary in the *Bulletin of the Geological Society of America* (30 September 1923) publishes the binomen as a new species, with a short description, and the name is available from it. Before 1931 a description of any kind suffices (ICZN Art. 12.1), and the quotation marks around *Megalosaurus* make the generic placement tentative, which the Code allows: "the generic name need not be valid or even available", and the combination "can be tentative" (Art. 11.9.3.1, 11.9.3.4). Huene's 1926 papers describe the material in full, and Huene (1932) credits the name to 1926, but priority goes to the first publication that makes the name available. Governs the species `erected_in: huene1923a`, `erected_as: Megalosaurus nethercombensis` and the genus-level `erected_in: huene1932a` on [*Magnosaurus nethercombensis*](../../genera/M/Magnosaurus.yml).

**Evidence.**
- huene1923a, p. 450: "The species from the Parker collection (Oxford) from Nethercomb (Humphriesi horizon of the Lower Oolite) I have named "Megalosaurus" nethercombensis n. sp. Its pubis is rodlike in the distal (anterior) portion. The teeth are similar to those of the true Megalosaurus bucklandi, but, among other differences, are somewhat thicker than in that species."
- huene1923a, p. 449: dated "September 30, 1923"; the fuller account was written for the "Williston Memorial Volume", which Huene calls "not yet published", so the 1923 paper is the first in print.

**Ruled out.**
- *Huene (1926) as the species authority.* The record credited the 1926 description, following Huene (1932); the 1923 paper had already made the name available.
- *The quotation marks making the 1923 name unavailable.* Art. 11.9.3.4 allows a tentative generic combination.

**Open.** Which of Huene's two 1926 papers appeared first no longer decides the authority. The held copy of huene1926b is a two-page excerpt without its imprint.

## Who replaced Huene's preoccupied *Campylodon* with *Campylodoniscus*?

*2026-10-28*

**Conclusion.** Kuhn (1961), in *Die Familien der rezenten und fossilen Amphibien und Reptilien*. Huene's *Campylodon* (1929) was preoccupied by *Campylodon* Cuvier and Valenciennes, 1832, and the technical literature credits the replacement name to Kuhn alone, in 1961; the only Kuhn 1961 work in those bibliographies is *Die Familien*. The species keeps Huene (1929). Governs the species `erected_in: huene1929a`, `erected_as: Campylodon ameghinoi` and the genus-level `erected_in: kuhn1961a` on [*Campylodoniscus ameghinoi*](../../genera/C/Campylodoniscus.yml).

**Evidence.**
- huene1929a, p. 82: "Campylodon Ameghinoi n. gen. n. sp.".
- upchurch2004a, p. 270, Table 13.1: "type of Campylodoniscus Kuhn, 1961".
- olshevsky1991a, p. 144: "Genus: Campylodoniscus Kuhn, 1961".
- powell2003a, p. 57: "Campylodon Huene 1929a, pp. 82-3, non; Cuvier and Valenciennes, 1832", the misplaced semicolon as printed; the replacement is credited to "Kuhn 1961 in Steel 1970", and the section heading gives "Kuhn 1970", the year of the work Powell read it in.

**Ruled out.**
- *Haubold and Kuhn (1961), Lebensbilder und Evolution fossiler Saurier (haubold1961a), as the source of the name.* The record credited it, as two popular books do without a page; no work giving a page cites it for *Campylodoniscus*, and the bibliographies citing "Kuhn, 1961" list only *Die Familien*.

**Open.** *Die Familien* has not been read; it, or Steel (1970, p. 76), would confirm the page and the wording.

## Which paper is the authority for *Hanssuesia*, and for its type species?

*2026-10-28*

**Conclusion.** The species is Brown and Schlaikjer's (1943) *Troodon sternbergi*; the genus is Sullivan's JVP 23(1) revision, which erected it as "Hanssuessia", not the later note correcting the spelling. The correction of an incorrect original spelling is a justified emendation, and the corrected name "retains the authorship and date of the original spelling" (ICZN Art. 33.2.2). Governs the species `erected_in: brown1943a`, `erected_as: Troodon sternbergi` and the genus-level `erected_in: sullivan2003b` on [*Hanssuesia sternbergi*](../../genera/H/Hanssuesia.yml).

**Evidence.**
- brown1943a, p. 131: "Troodon sternbergi, new species".
- sullivan2003b, p. 193: "HANSSUESSIA, gen. nov.".
- sullivan2003a, title: "Hanssuesia, the correct generic name for 'Hanssuessia' Sullivan, 2003".

**Ruled out.**
- *sullivan2003a as the genus authority.* The record credited the correcting note, as CONTRIBUTING's "A corrected misspelling credits the correction" would; Art. 33.2.2 keeps the authority with the paper that published the original spelling. Both papers are Sullivan (2003), so the cited authority is the same either way.

**Open.** Nothing.

## Who named *Rinchenia mongoliensis*, and who erected *Rinchenia*?

*2026-10-28*

**Conclusion.** Barsbold (1986) named the species, as *Oviraptor mongoliensis*; the genus is credited to Barsbold (1997). The naming paper has not been read, but the chapter Barsbold co-wrote and Funston and colleagues' (2018) revision give the same attribution. Governs the species `erected_in: barsbold1986a`, `erected_as: Oviraptor mongoliensis` and the genus-level `erected_in: barsbold1997a` on [*Rinchenia mongoliensis*](../../genera/R/Rinchenia.yml).

**Evidence.**
- osmólska2004a, p. 166, Table 8.1: "Rinchenia Barsbold, 1997"; "R. mongoliensis (Barsbold, 1986) (= Oviraptor mongoliensis Barsbold, 1986)".
- funston2018a, p. 114: "The genus Rinchenia, despite being rendered valid when equated by (Osmólska et al., 2004) to 'Oviraptor' mongoliensis, lacked proper description and diagnosis".

**Ruled out.**
- *Barsbold (1997) as the species authority.* The record gave it; the species is Barsbold's 1986 *Oviraptor mongoliensis*, moved to *Rinchenia* later.

**Open.** Whether *Rinchenia* is available from Barsbold (1997). Barsbold (1997) gives no diagnosis, and Funston and colleagues (2018) say the name was "rendered valid" by Osmólska and colleagues (2004), which may make 2004 the genus's date under ICZN Art. 13. Barsbold (1997) would settle it.

## Does `erected_as` give an emended epithet as printed or as corrected?

*2026-10-28*

**Conclusion.** As printed. `erected_as` records the binomial as first published, so a later justified emendation of the epithet does not change it; the emendation keeps the original author and date (ICZN Art. 33.2.2), so `erected_in` stays the naming paper. Governs `erected_as: Seismosaurus halli` on [*Diplodocus hallorum*](../../genera/D/Diplodocus.yml).

**Evidence.**
- gillette1991a, p. 418: "SEISMOSAURUS HALLI, sp. nov.", with an etymology honoring "the late Reverend James W. Hall ... and his wife Ruth", which shows the singular *-i* to be an inadvertent error correctable under Art. 32.5.1.
- ICZN Art. 33.2.2: a justified emendation "retains the authorship and date of the original spelling".

**Ruled out.**
- *`erected_as: Seismosaurus hallorum`.* The corrected spelling was never printed in that combination by the naming paper; `erected_as` is a record of what the paper printed.
- *The emending work as the species authority.* Art. 33.2.2 keeps the authority with Gillette (1991).

**Open.** Nothing.

## Which records already credited the naming paper, and which binomial did it use?

*2026-10-28*

**Conclusion.** For each record below, the species `erected_in` was already the paper that named the species, in another genus; the record gains `erected_as` for the binomial that paper used, and *Cryptarcus*, *Eopinacosaurus*, *Haplocanthosaurus* and *Megapnosaurus* gain the genus-level `erected_in` they lacked. *Haplocanthosaurus* and *Megapnosaurus* replace preoccupied genus names, which Art. 51.3 treats as a change of genus (see the entry below). Governs `erected_as`, and the genus-level `erected_in` where added, on [*Camarasaurus lewisi*](../../genera/C/Camarasaurus.yml), [*Cryptarcus russelli*](../../genera/C/Cryptarcus.yml), [*Dinevenator robustus*](../../genera/D/Dinevenator.yml), [*Edmontosaurus annectens*](../../genera/E/Edmontosaurus.yml), [*Eopinacosaurus mephistocephalus*](../../genera/E/Eopinacosaurus.yml), [*Haplocanthosaurus priscus*](../../genera/H/Haplocanthosaurus.yml), [*Horshamosaurus rudgwickensis*](../../genera/H/Horshamosaurus.yml), [*Hypsibema missouriensis*](../../genera/H/Hypsibema.yml), [*Iuticosaurus valdensis*](../../genera/I/Iuticosaurus.yml), [*Megapnosaurus rhodesiensis*](../../genera/M/Megapnosaurus.yml), [*Pelorosaurus brevis*](../../genera/P/Pelorosaurus.yml), [*Tanystrosuchus posthumus*](../../genera/T/Tanystrosuchus.yml) and [*Uteodon aphanoecetes*](../../genera/U/Uteodon.yml).

**Evidence.**
- *Camarasaurus lewisi*: jensen1988a, p. 121: "Cathetosaurus lewisi n. gen., n. sp.".
- *Cryptarcus russelli*: sternberg1940b, p. 478: "Chasmosaurus russelli / Sternberg, n. sp."; genus holmes2026a, p. 5: "Cryptarcus gen. nov.".
- *Dinevenator robustus*: sullivan2006b, p. 253: "Saurornitholestes robustus, n. sp., is named"; genus jasinski2026a, p. 3: "Dinevenator—gen. nov.".
- *Edmontosaurus annectens*: marsh1892a, p. 453: "Claosaurus annectens, sp. nov.".
- *Eopinacosaurus mephistocephalus*: godefroit1999a, p. 20: "Pinacosaurus mephistocephalus n. sp."; genus penkalski2026a, p. 8: "Eopinacosaurus mephistocephalus gen. et comb. nov.".
- *Haplocanthosaurus priscus*: hatcher1903a, p. 1: "Haplocanthus priscus, gen. et sp. nov."; genus hatcher1903b, p. 100: "the generic name Haplocanthus recently proposed by me ... is essentially preoccupied".
- *Horshamosaurus rudgwickensis*: blows1996a, p. 672: "Polacanthus rudgwickensis sp. nov."; genus blows2015a (not read).
- *Hypsibema missouriensis*: gilmore1945a, p. 25: "NEOSAURUS MISSOURIENSIS Gilmore, n. sp.".
- *Iuticosaurus valdensis*: huene1929a, p. 92, naming it conditionally, "cf. Titanosaurus Valdensis n. sp." (translated); genus leloeuff1993a, p. 107: "I suggest to refer T. valdensis to the new genus Iuticosaurus".
- *Megapnosaurus rhodesiensis*: raath1969a, p. 1: "Syntarsus rhodesiensis gen. et sp. nov."; genus ivie2001a, p. 63: "New replacement names are proposed: Megapnosaurus".
- *Pelorosaurus brevis*: owen1842a, p. 94: "I propose to designate the species by the name of Cetiosaurus brevis"; genus mantell1850a, p. 381.
- *Tanystrosuchus posthumus*: huene1908a, as *Tanystrophaeus posthumus*; the naming page is not in the held excerpt, which begins at p. 231. Genus kuhn1963a (not read).
- *Uteodon aphanoecetes*: carpenter2008a, p. 232: "Camptosaurus aphanoecetes, new species"; genus mcdonald2011a, p. 56: "Uteodon gen. nov.".

**Ruled out.**
- *Huene's (1929) conditional proposal as unavailable.* A name proposed conditionally before 1961 is available, and later work treats *Titanosaurus valdensis* as Huene's.

**Open.** The naming page of *Tanystrophaeus posthumus* in huene1908a, and the two genus papers not held, blows2015a and kuhn1963a.

## Which paper named each species that now sits in another genus?

*2026-10-28*

**Conclusion.** Under the ICZN, a species keeps the author and year of the paper that named it, and CONTRIBUTING follows that: the species `erected_in` is the naming paper, `erected_as` the binomial it used, and, for a type species, the genus-level `erected_in` is the paper that erected the current genus. For each record below, the paper the record had credited with the species turned out to be the one that moved it, or replaced its preoccupied genus name; the naming paper was read for the naming statement. Replacement names for preoccupied genera (*Atlantosaurus*, *Chasmosaurus*, *Dacentrurus*, *Diplotomodon*, *Dryptosaurus*, *Euhelopus*, *Euoplocephalus*, *Microceratus*, *Protognathosaurus*, *Telmatosaurus*) are recombinations too: Art. 51.3 puts the authority in parentheses whenever the genus differs from the original, and Art. 51.3.1 exempts only a misspelling or emendation of the same name. Governs the species `erected_in` and `erected_as`, and the genus-level `erected_in`, on [*Abrictosaurus consors*](../../genera/A/Abrictosaurus.yml), [*Atlantosaurus montanus*](../../genera/A/Atlantosaurus.yml), [*Barilium dawsoni*](../../genera/B/Barilium.yml), [*Betasuchus bredai*](../../genera/B/Betasuchus.yml), [*Chasmosaurus belli*](../../genera/C/Chasmosaurus.yml), [*Crichtonpelta benxiensis*](../../genera/C/Crichtonpelta.yml), [*Dacentrurus armatus*](../../genera/D/Dacentrurus.yml), [*Dakotadon lakotaensis*](../../genera/D/Dakotadon.yml), [*Diplotomodon horrificus*](../../genera/D/Diplotomodon.yml), [*Dryptosaurus aquilunguis*](../../genera/D/Dryptosaurus.yml), [*Elrhazosaurus nigeriensis*](../../genera/E/Elrhazosaurus.yml), [*Erectopus superbus*](../../genera/E/Erectopus.yml), [*Euhelopus zdanskyi*](../../genera/E/Euhelopus.yml), [*Euoplocephalus tutus*](../../genera/E/Euoplocephalus.yml), [*Gilmoreosaurus mongoliensis*](../../genera/G/Gilmoreosaurus.yml), [*Heyuannia yanshini*](../../genera/H/Heyuannia.yml), [*Huallasaurus australis*](../../genera/H/Huallasaurus.yml), [*Hypselospinus fittoni*](../../genera/H/Hypselospinus.yml), [*Lexovisaurus durobrivensis*](../../genera/L/Lexovisaurus.yml), [*Liliensternus liliensterni*](../../genera/L/Liliensternus.yml), [*Limaysaurus tessonei*](../../genera/L/Limaysaurus.yml), [*Loricatosaurus priscus*](../../genera/L/Loricatosaurus.yml), [*Magyarosaurus dacus*](../../genera/M/Magyarosaurus.yml), [*Majungasaurus crenatissimus*](../../genera/M/Majungasaurus.yml), [*Mantellisaurus atherfieldensis*](../../genera/M/Mantellisaurus.yml), [*Microceratus gobiensis*](../../genera/M/Microceratus.yml), [*Nanotyrannus lancensis*](../../genera/N/Nanotyrannus.yml), [*Osmakasaurus depressus*](../../genera/O/Osmakasaurus.yml), [*Paranthodon africanus*](../../genera/P/Paranthodon.yml), [*Parksosaurus warreni*](../../genera/P/Parksosaurus.yml), [*Paulodon galvensis*](../../genera/P/Paulodon.yml), [*Plateosauravus cullingworthi*](../../genera/P/Plateosauravus.yml), [*Protognathosaurus oxyodon*](../../genera/P/Protognathosaurus.yml), [*Richardoestesia asiatica*](../../genera/R/Richardoestesia.yml), [*Struthiomimus altus*](../../genera/S/Struthiomimus.yml), [*Tarbosaurus bataar*](../../genera/T/Tarbosaurus.yml), [*Telmatosaurus transsylvanicus*](../../genera/T/Telmatosaurus.yml), [*Triceratops horridus*](../../genera/T/Triceratops.yml), [*Vagaceratops irvinensis*](../../genera/V/Vagaceratops.yml), [*Valdoraptor oweni*](../../genera/V/Valdoraptor.yml).

**Evidence.**
- *Abrictosaurus consors*: thulborn1974a, p. 153: "Lycorhinus consors, sp. nov."; genus hopson1975a, p. 304.
- *Atlantosaurus montanus*: marsh1877b, p. 88: "as it is quite distinct from any hitherto described, the species may be called Titanosaurus montanus."; genus marsh1877c, p. 514.
- *Barilium dawsoni*: lydekker1888b, p. 51: "I accordingly propose to include the latter in that genus, under the name of Iguanodon Dawsoni."; genus norman2010a, p. 50.
- *Betasuchus bredai*: seeley1883a, p. 246: "MEGALOSAURUS BREDAI, Seeley. No. 42997. This right femur is of Megalosaurian type."; genus huene1932a, p. 70.
- *Chasmosaurus belli*: lambe1902a, p. 66: "MONOCLONIUS BELLI. Sp. nov. Plate XX, figs. 1 and 2. The bone ... is interpreted as representing the …"; genus lambe1914b, p. 155.
- *Crichtonpelta benxiensis*: lü2007b, p. 883: "Crichtonsaurus benxiensis sp. nov."; genus arbour2015a (the held copy is the accepted manuscript, without the journal's pages).
- *Dacentrurus armatus*: owen1875a, p. 46: "Of the Dinosaurian genus and species, for which the name Omosaurus armatus is proposed, parts of the …"; genus lucas1902a, p. 435.
- *Dakotadon lakotaensis*: weishampel1989a, p. 57: "IGUANODON LAKOTAENSIS, sp. nov."; genus paul2008a, p. 198.
- *Diplotomodon horrificus*: leidy1865a, p. 102: "TOMODON. Tomodon horrificus. Among some teeth of Sharks, from Mullica Hill, Gloucester County, New Jersey ... …"; genus leidy1868a, p. 202.
- *Dryptosaurus aquilunguis*: cope1866a, p. 276: "For this and the species the name of Laelaps aquilunguis was proposed."; genus marsh1877b, p. 88.
- *Elrhazosaurus nigeriensis*: galton1982a, p. 153: "Valdosaurus nigeriensis nov. sp."; genus galton2009a, p. 239.
- *Erectopus superbus*: sauvage1882a, p. 9, as the translation's contents give it: "Megalosaurus superbus Sauvage. Mandible"; genus huene1923a, p. 453: "which I call Erectopus (n. gen.) superbus".
- *Euhelopus zdanskyi*: wiman1929a, translation, p. 3: "Helopus zdanskyi n. g. et n. sp."; genus romer1956a, p. 621.
- *Euoplocephalus tutus*: lambe1902a, p. 55: "Stereocephalus. Gen. nov. / Stereocephalus tutus. Sp. nov."; genus lambe1910a, p. 151.
- *Gilmoreosaurus mongoliensis*: gilmore1933a, p. 41: "I propose the specific name mongoliensis for its reception. Mandschurosaurus mongoliensis, new species"; genus brett-surman1979a, p. 561.
- *Heyuannia yanshini*: barsbold1981a, translation, p. 14: "Ingenia yanshini Barsbold, sp. nov." (the original's page is unconfirmed).
- *Huallasaurus australis*: bonaparte1984b, p. 291: "Género KRITOSAURUS, Brown 1910 ... Kritosaurus australis sp. nov."; genus rozadilla2021a, p. 1224.
- *Hypselospinus fittoni*: lydekker1889c, p. 354: "3. IGUANODON FITTONI, n. sp. ... I propose to designate this apparently new form as I. Fittoni"; genus norman2010a, p. 55.
- *Lexovisaurus durobrivensis*: hulke1887a, p. 701: "For this new species I propose the distinctive name of Omosaurus durobrivensis, from the name of a Roman …"; genus hoffstetter1957a, p. 543.
- *Liliensternus liliensterni*: huene1934a, p. 164: "Die Art möchte ich zu Ehren des Entdeckers und Besitzers derselben, des Herrn Stabsarzt Dr. Hugo Rühle von …"; genus welles1984a, p. 166.
- *Limaysaurus tessonei*: calvo1995a, p. 15: "Genus Rebbachisaurus LAVOCAT, 1954 ... Rebbachisaurus tessonei sp. nov. (Fig. 3-17)"; genus salgado2004a, p. 903.
- *Loricatosaurus priscus*: nopcsa1911a, p. 145: "Notes on British Dinosaurs. Part IV: Stegosaurus priscus, sp. nov.", the concluding instalment; the name first appears on p. 109 of the March number, which was not read. Genus maidment2008a, p. 372: "Loricatosaurus priscus (Nopcsa, 1911b) comb. nov.".
- *Magyarosaurus dacus*: nopcsa1915a, p. 14: "D) Titanosaurus. Für die siebenbürgische Spezies schlage ich die Bezeichnung T. dacus vor. ... Titanosaurus …"; genus huene1932a, p. 275.
- *Majungasaurus crenatissimus*: depéret1896a, translation: "Megalosaurus crenatissimus, n. sp."; iczn2011a gives the original page: "crenatissimus, Megalosaurus, Depéret, 1896, Bulletin de la Société Géologique de France, (3)24: 188". Genus lavocat1955a, p. 259: "un genre nouveau, que nous nommerons Majungasaurus".
- *Mantellisaurus atherfieldensis*: hooley1925a, p. 1: "On the skeleton of Iguanodon atherfieldensis sp. nov."; genus paul2007a, p. 74.
- *Microceratus gobiensis*: bohlin1953a, p. 34: "FAMILY PROTOCERATOPSIDAE / GENUS MICROCERATOPS NOV. GEN. / Microceratops gobiensis nov. sp. ... Type: A …"; genus mateus2008a, p. 423.
- *Nanotyrannus lancensis*: gilmore1946a, p. 2: "GORGOSAURUS LANCENSIS, new species. Type.—C.M.N.H. No. 7541. Skull and lower jaws. (p. 1: it becomes …"; genus bakker1988b, p. 2.
- *Osmakasaurus depressus*: gilmore1909a, p. 292: "CAMPTOSAURUS DEPRESSUS, new species"; genus mcdonald2011a, p. 61.
- *Paranthodon africanus*: broom1912a, p. 25: "'I therefore think it advisable provisionally to name the Bushman River specimen Palæoscincus africanus.'"; genus nopcsa1929a, p. 13.
- *Parksosaurus warreni*: parks1926b, p. 3: "Thescelosaurus warreni. A new species of orthopodous dinosaur"; genus sternberg1937a (not read): galton1973b: "Sternberg (1937) subsequently made T. warreni the generotype of Parksosaurus".
- *Paulodon galvensis*: verdú2015a, p. 254: "'I. galvensis sp. nov.' heading, 'Derivation of name. galvensis, meaning from Galve, the Spanish locality …"; genus sancarlo2025a, p. 309.
- *Plateosauravus cullingworthi*: haughton1924a, p. 407: "'PLATEOSAURUS CULLINGWORTHI, sp. nov.' ... 'are considered to belong to a new species of Plateosaurus which I …"; genus huene1932a, p. 208.
- *Protognathosaurus oxyodon*: zhang1988a (not read), as olshevsky1991a, p. 21 relays it: "a new sauropod genus and species, Protognathus oxyodon Zhang, 1988"; genus olshevsky1991a, p. 21: "I propose the name Protognathosaurus n. gen.".
- *Richardoestesia asiatica*: nessov1995a, p. 45, the original's page as the translation brackets it: "A. asiatica, sp. n., Coniacian of Uzbekistan".
- *Struthiomimus altus*: lambe1902a, p. 50: "'Ornithomimus altus. Sp. nov.' ... 'A hitherto undescribed species of dinosaur, belonging to the …"; genus osborn1917a, p. 744.
- *Tarbosaurus bataar*: maleev1955b, translation: "Tyrannosaurus bataar sp. nov." (the translation prints no original pages); genus maleev1955a: "Genus Tarbosaurus gen. nov.".
- *Telmatosaurus transsylvanicus*: nopcsa1900a, p. 555, title: "Schädel von Limnosaurus transsylvanicus nov. gen. et spec."; genus nopcsa1903a, pp. 94–95.
- *Triceratops horridus*: marsh1889b, p. 334: "Ceratops horridus, sp. nov. The strange reptile described by the writer as Ceratops montanus proves to have …"; genus marsh1889a, p. 173.
- *Vagaceratops irvinensis*: holmes2001a, p. 1424: "Chasmosaurus irvinensis sp. nov."; genus sampson2010a, p. 5.
- *Valdoraptor oweni*: lydekker1889a, p. 325: "I propose the name Megalosaurus Oweni for the metatarsus"; genus olshevsky1991a, p. 23.

**Ruled out.**
- *The paper that established the current combination as the species authority.* The rule #1886 adopted, superseded on 2026-10-28; it credited a species to whoever moved it.
- *The candidates a first automated pass proposed for some records.* It took citing papers for naming papers: Bonsor (2023) for *Mantellisaurus*, Carrano (2009) for *Majungasaurus*, Allain (2005) for *Erectopus*, and marsh1889a rather than marsh1889b for *Triceratops*.
- *Pages from a translation as the original's.* The held copies of wiman1929a, sauvage1882a, depéret1896a, barsbold1981a, nessov1995a and maleev1955b are English translations. A page above is the original's only where the translation prints it or a citing work gives it; otherwise the entry says it is the translation's.
- *Not held.* zhang1988a (*Protognathus oxyodon*) is cited from Olshevsky's (1991) reference list, not read.

**Open.** zhang1988a would confirm *Protognathus oxyodon* from the paper itself. Records still to be settled under the same rule are listed in the issue tracking the migration.

## References

- `fraas1908a`: Fraas, E. (1908). Dinosaurierfunde in Ostafrika [Dinosaur finds in East Africa]. *Jahreshefte des Vereins für Vaterländische Naturkunde in Württemberg* 64: 84-86.
- `fraas1908b`: Fraas, E. (1908). Ostafrikanische Dinosaurier [East African dinosaurs]. *Palaeontographica* 55: 105-144.
- `sternfeld1911a`: Sternfeld, R. (1911). Zur Nomenklatur der Gattung Gigantosaurus Fraas [On the nomenclature of the genus Gigantosaurus Fraas]. *Sitzungsberichte der Gesellschaft Naturforschender Freunde zu Berlin* 8: 398.
- `riabinin1925a`: Riabinin, A. N. (1925). A mounted skeleton of the gigantic reptile Trachodon amurense, nov. sp. *Izvestiya Geologicheskogo Komiteta* 44(1): 1-12.
- `riabinin1930a`: Riabinin, A. N. (1930). Mandschurosaurus amurensis nov. gen. nov. sp., verkhnemelovoy dinozavr s. r. Amura [Mandschurosaurus amurensis nov. gen, nov. sp., a hadrosaurian dinosaur from the Upper Cretaceous of the Amur River]. *Monografii Russkogo Paleontologicheskogo Obshchestva* 2: 1-36.
- `riabinin1945a`: Riabinin, A. N. (1945). Dinosaur remains in the Upper Cretaceous of Crimea. *Paleontologiya i Stratigrafiya*: 4-10.
- `paul1988a`: Paul, G. S. (1988). Predatory Dinosaurs of the World. Simon & Schuster, New York.
- `owen1874b`: Owen, R. (1874). Monograph on the fossil Reptilia of the Wealden and Purbeck Formations. Supplement No. V. Dinosauria (Iguanodon). *Monographs of the Palaeontographical Society* 27(124): 1-18. doi:10.1080/02693445.1874.12113258
- `ostrom1970a`: Ostrom, J. H. (1970). Stratigraphy and paleontology of the Cloverly Formation (Lower Cretaceous) of the Bighorn Basin area, Wyoming and Montana. *Bulletin of the Peabody Museum of Natural History* 35: 1-234.
- `olshevsky1991a`: Olshevsky, G. (1991). A revision of the parainfraclass Archosauria Cope, 1869, excluding the advanced Crocodylia. *Mesozoic Meanderings* 2: 1-196.
- `carpenter1998a`: Carpenter, K.; Miles, C.; Cloward, K. (1998). Skull of a Jurassic ankylosaur (Dinosauria). *Nature* 393(6687): 782-783. doi:10.1038/31684
- `carpenter2001d`: Carpenter, K. (2001). Phylogenetic analysis of the Ankylosauria. In *The Armored Dinosaurs*, pp. 455-483. Indiana University Press, Bloomington.
- `novas2010a`: Novas, F. E.; Ezcurra, M. D.; Chatterjee, S.; Kutty, T. S. (2010). New dinosaur species from the Upper Triassic Upper Maleri and Lower Dharmaram formations of Central India. *Earth and Environmental Science Transactions of the Royal Society of Edinburgh* 101(3-4): 333-349. doi:10.1017/S1755691011020093
- `ezcurra2023a`: Ezcurra, M. D.; Müller, R. T.; Novas, F. E.; Chatterjee, S. (2023). Osteology of the sauropodomorph dinosaur Jaklapallisaurus asymmetricus from the Late Triassic of central India. *The Anatomical Record*. doi:10.1002/ar.25359
- `prieto-márquez2006b`: Prieto-Márquez, A.; Gaete, R.; Rivas, G.; Galobart, À.; Boada, M. (2006). Hadrosauroid dinosaurs from the Late Cretaceous of Spain: Pararhabdodon isonensis revisited and Koutalisaurus kohlerorum, gen. et sp. nov. *Journal of Vertebrate Paleontology* 26(4): 929-943.
- `casanovas-cladellas1993a`: Casanovas-Cladellas, M. L.; Santafé-Llopis, J. V.; Isidro-Llorens, A. (1993). Pararhabdodon isonense n. gen. n. sp. (Dinosauria). Estudio morfológico, radio-tomográfico y consideraciones biomecanicas [Pararhabdodon isonense n. gen. n. sp. (Dinosauria). Morphology, radio-tomographic study, and biomechanic considerations]. *Paleontologia i Evolució* 26-27: 121-131.
- `barsbold1986a`: Barsbold, R. (1986). Raubdinosaurier Oviraptoren. In *Herpetologische Untersuchungen in der Mongolischen Volksrepublik (Vorobyeva, E. I., ed.)*, pp. 210-223. Akademia Nauk SSSR.
- `rich1999a`: Rich, T. H.; Vickers-Rich, P.; Giménez, O.; Cúneo, R.; Puerta, P.; Vacca, R. (1999). A new sauropod dinosaur from Chubut province, Argentina. *Proceedings of the Second Gondwanan Dinosaur Symposium, National Science Museum Monographs* 15: 61-84.
- `zhang1995a`: Zhang, Y.; Yang, Z. (1995). A new complete osteology of Prosauropoda in Lufeng Basin, Yunnan, China. Yunnan Publishing House of Science and Technology, Kunming, China.
- `yadagiri1988a`: Yadagiri, P. (1988). A new sauropod Kotasaurus yamanpalliensis from Lower Jurassic Kota Formation of India. *Records of the Geological Survey of India* 116(3-8): 102-127.
- `nopcsa1911b`: Nopcsa, F. (1911). Notes on British dinosaurs. Part IV: Stegosaurus priscus, sp. nov. *Geological Magazine* 8(3): 109-115. doi:10.1017/S0016756800110714
- `nopcsa1911a`: Nopcsa, F. (1911). Notes on British dinosaurs. Part IV: Stegosaurus priscus, sp. nov. *Geological Magazine* 8(4): 145-153. doi:10.1017/S0016756800110854
- `lydekker1893a`: Lydekker, R. (1893). Contributions to a knowledge of the fossil vertebrates of Argentina. I. — The dinosaurs of Patagonia. *Anales del Museo de La Plata. Paleontología Argentina* 2: 1-16.
- `powell1992a`: Powell, J. E. (1992). Osteologia de Saltasaurus loricatus (Sauropoda - Titanosauridae) del Cretácico Superior del noroeste Argentino [Osteology of Saltasaurus loricatus (Sauropoda - Titanosauridae) from the Upper Cretaceous of northwest Argentina]. In *Los Dinosaurios y su Entorno Biótico: Actas del Segundo Curso de Paleontología en Cuenca (Sanz, J. L.; Buscalioni, A. D., eds.)*, pp. 165-230. Instituto "Juan de Valdés", Cuenca.
- `wilson2003b`: Wilson, J. A.; Upchurch, P. (2003). A revision of Titanosaurus Lydekker (Dinosauria - Sauropoda), the first dinosaur genus with a 'Gondwanan' distribution. *Journal of Systematic Palaeontology* 1(3): 125-160. doi:10.1017/S1477201903001044
- `gonzálezriga2013a`: González Riga, B. J.; Ortiz David, L. (2013). A new titanosaur (Dinosauria, Sauropoda) from the Upper Cretaceous (Cerro Lisandro Formation) of Mendoza Province, Argentina. *Ameghiniana* 51(1): 3-25. doi:10.5710/AMGH.24.12.2013.1889
- `upchurch2004a`: Upchurch, P.; Barrett, P. M.; Dodson, P. (2004). Sauropoda. In *The Dinosauria, Second Edition (Weishampel, D. B.; Dodson, P.; Osmólska, H., eds.)*, pp. 259-322. University of California Press, Berkeley.
- `huene1932a`: Huene, F. V. (1932). Die fossile Reptil-Ordnung Saurischia, ihre Entwicklung und Geschichte [The fossil reptile order Saurischia, their development and history]. *Monographien zur Geologie und Palaeontologie, serie 1* 4(1-2): 1-361.
- `nopcsa1928c`: Nopcsa, B. F. (1928). The genera of reptiles. *Palaeobiologica* 1: 163-188.
- `huene1923a`: Huene, F. V. (1923). Carnivorous Saurischia in Europe since the Triassic. *Bulletin of the Geological Society of America* 34: 449-458. doi:10.1130/gsab-34-449
- `huene1926b`: Huene, F. V. (1926). The carnivorous Saurischia in the Jura and Cretaceous formations, principally in Europe. *Revista del Museo de La Plata* 29: 35-167.
- `huene1929a`: Huene, F. V. (1929). Los saurisquios y ornitisquios del Cretáceo Argentino [The Saurischians and Ornithischians of the Argentine Cretaceous]. *Anales del Museo de La Plata, series 2* 3: 1-196.
- `kuhn1961a`: Kuhn, O. (1961). Die Familien der rezenten und fossilen Amphibien und Reptilien [The families of recent and fossil amphibians and reptiles]. In *Die Familien der rezenten und fossilen Amphibien und Reptilien*. Meisenbach, Bamberg.
- `powell2003a`: Powell, J. E. (2003). Revision of South American Titanosaurid dinosaurs: palaeobiological, palaeobiogeographical and phylogenetic aspects. *Records of the Queen Victoria Museum*, new series, 111: 1-173.
- `haubold1961a`: Haubold, H.; Kuhn, O. (1961). Lebensbilder und Evolution fossiler Saurier, Amphibien und Reptilien. A. Ziemsen Verlag, Wittenberg.
- `brown1943a`: Brown, B.; Schlaikjer, E. M. (1943). A study of the troödont dinosaurs with the description of a new genus and four new species. *Bulletin of the American Museum of Natural History* 82(5): 115-150.
- `sullivan2003b`: Sullivan, R. M. (2003). Revision of the dinosaur Stegoceras Lambe (Ornithischia, Pachycephalosauridae). *Journal of Vertebrate Paleontology* 23(1): 181-207. doi:10.1671/0272-4634(2003)23[181:rotdsl]2.0.co;2
- `sullivan2003a`: Sullivan, R. M. (2003). Hanssuesia, the correct generic name for 'Hanssuessia' Sullivan, 2003. *Journal of Vertebrate Paleontology* 23(3): 714-714. doi:10.1671/03010
- `barsbold1997a`: Barsbold, R. (1997). Oviraptorosauria. In *Encyclopedia of Dinosaurs (Currie, P. J.; Padian, K., eds.)*, pp. 505-509. Academic Press.
- `osmólska2004a`: Osmólska, H.; Currie, P. J.; Barsbold, R. (2004). Oviraptorosauria. In *The Dinosauria, Second Edition (Weishampel, D. B.; Dodson, P.; Osmólska, H., eds.)*, pp. 165-183. University of California Press, Berkeley. doi:10.1525/california/9780520242098.003.0010
- `funston2018a`: Funston, G. F.; Mendonca, S. E.; Currie, P. J.; Barsbold, R. (2018). Oviraptorosaur anatomy, diversity and ecology in the Nemegt Basin. *Palaeogeography, Palaeoclimatology, Palaeoecology* 494: 101-120. doi:10.1016/j.palaeo.2017.10.023
- `gillette1991a`: Gillette, D. D. (1991). Seismosaurus halli, gen. et sp. nov., a new sauropod dinosaur from the Morrison Formation (Upper Jurassic/Lower Cretaceous) of New Mexico, USA. *Journal of Vertebrate Paleontology* 11(4): 417-433. doi:10.1080/02724634.1991.10011413
- `jensen1988a`: Jensen, J. A. (1988). A fourth new sauropod dinosaur from the Upper Jurassic of the Colorado Plateau and sauropod bipedalism. *Great Basin Naturalist* 48(2): 121-145.
- `sternberg1940b`: Sternberg, C. M. (1940). Ceratopsidae from Alberta. *Journal of Paleontology* 14: 468-480.
- `holmes2026a`: Holmes, R. B.; Mallon, J. C.; Ryan, M. J.; Evans, D. C. (2026). New information on the holotype of "Chasmosaurus" russelli (Ornithischia, Ceratopsidae) necessitates the establishment of a new genus to receive the species. *Canadian Journal of Earth Sciences* 63: 0031. doi:10.1139/cjes-2025-0031
- `sullivan2006b`: Sullivan, R. M. (2006). Saurornitholestes robustus n. sp. (Theropoda: Dromaeosauridae) from the Upper Cretaceous Kirtland Formation (De-na-zin Member), San Juan Basin, New Mexico. In *Late Cretaceous Vertebrates from the Western Interior*, pp. 253-256. *New Mexico Museum of Natural History and Science Bulletin* 35.
- `jasinski2026a`: Jasinski, S. E.; Sullivan, R. M. (2026). Dinevenator, a New Genus of Troodontid Dinosaur from the Late Cretaceous of New Mexico. *Fossil Studies* 4(3). doi:10.3390/fossils4030021
- `marsh1892a`: Marsh, O. C. (1892). Notice of new reptiles from the Laramie Formation. *American Journal of Science* s3-43(257): 449-453. doi:10.2475/ajs.s3-43.257.449
- `godefroit1999a`: Godefroit, P.; Pereda-Suberbiola, X.; Li, H.; Dong, Z. M. (1999). A new species of the ankylosaurid dinosaur Pinacosaurus from the Late Cretaceous of Inner Mongolia (P.R. China). *Bulletin de l'Institut Royal des Sciences Naturelles de Belgique, Sciences de la Terre* 69(supp. B): 17-36.
- `penkalski2026a`: Penkalski, P. (2026). The morphology and systematics of Pinacosaurus. *Historical Biology*: 1-42. doi:10.1080/08912963.2026.2633178
- `hatcher1903a`: Hatcher, J. B. (1903). A new sauropod dinosaur from the Jurassic of Colorado. *Proceedings of the Biological Society of Washington* 16: 1-2.
- `hatcher1903b`: Hatcher, J. B. (1903). A new name for the dinosaur Haplocanthus Hatcher. *Proceedings of the Biological Society of Washington* 16: 100.
- `blows1996a`: Blows, W. T. (1996). A new species of Polacanthus (Ornithischia; Ankylosauria) from the Lower Cretaceous of Sussex, England. *Geological Magazine* 133(6): 671-682.
- `blows2015a`: Blows, W. T. (2015). British Polacanthid Dinosaurs — Observations on the History and Palaeontology of the UK Polacanthid Armoured Dinosaurs and their Relatives. In *British Polacanthid Dinosaurs*, pp. 1-220. Siri Scientific Press.
- `gilmore1945a`: Gilmore, C. W.; Stewart, D. R. (1945). A new sauropod dinosaur from the Upper Cretaceous of Missouri. *Journal of Paleontology* 19(1): 23-29.
- `leloeuff1993a`: Le Loeuff, J. (1993). European titanosaurids. *Revue de Paléobiologie, Volume Spéciale* 7: 105-117.
- `raath1969a`: Raath, M. A. (1969). A new coelurosaurian dinosaur from the Forest Sandstone of Rhodesia. *Arnoldia Rhodesia* 4(28): 1-25.
- `ivie2001a`: Ivie, M. A.; Slipinski, S. A.; Wegrzynowicz, P. (2001). Generic homonyms in the Colydiinae (Coleoptera: Zopheridae). *Insecta Mundi* 15(1): 63-64.
- `owen1842a`: Owen, R. (1842). Report on British fossil reptiles, Part II. *Report of the British Association for the Advancement of Science* 11: 60-204.
- `mantell1850a`: Mantell, G. A. (1850). On the Pelorosaurus: an undescribed gigantic terrestrial reptile, whose remains are associated with those of the Iguanodon and other Saurians, in the strata of Tilgate Forest, in Sussex. *Philosophical Transactions of the Royal Society of London* 140: 379-390. doi:10.1098/rstl.1850.0017
- `huene1908a`: Huene, F. V. (1908). Die Dinosaurier der Europäischen Triasformation mit berücksichtigung der Ausseuropäischen vorkommnisse [The dinosaurs of the European Triassic formations with consideration of occurrences outside Europe]. *Geologische und Palaeontologische Abhandlungen* Suppl. 1(1): 1-419.
- `kuhn1963a`: Kuhn, O. (1963). Sauria (Supplementum I). *Fossilium Catalogus Animalia* 109: 1-87.
- `carpenter2008a`: Carpenter, K.; Wilson, Y. (2008). A new species of Camptosaurus (Ornithopoda: Dinosauria) from the Morrison Formation (Upper Jurassic) of Dinosaur National Monument, Utah, and a biomechanical analysis of its forelimb. *Annals of Carnegie Museum* 76(4): 227-263. doi:10.2992/0097-4463(2008)76[227:ANSOCO]2.0.CO;2
- `mcdonald2011a`: McDonald, A. T. (2011). The taxonomy of species assigned to Camptosaurus (Dinosauria: Ornithopoda). *Zootaxa* 2783(1). doi:10.11646/zootaxa.2783.1.4
- `thulborn1974a`: Thulborn, R. A. (1974). A new heterodontosaurid dinosaur (Reptilia: Ornithischia) from the Upper Triassic Red Beds of Lesotho. *Zoological Journal of the Linnean Society* 55(2): 151-175. doi:10.1111/j.1096-3642.1974.tb01591.x
- `hopson1975a`: Hopson, J. A. (1975). On the generic separation of the ornithischian dinosaurs Lycorhinus and Heterodontosaurus from the Stormberg Series (Upper Triassic) of South Africa. *South African Journal of Science* 71: 302-305.
- `marsh1877b`: Marsh, O. C. (1877). Notice of a new and gigantic dinosaur, Titanosaurus. *American Journal of Science* s3-14(79): 87-88. doi:10.2475/ajs.s3-14.79.87
- `marsh1877c`: Marsh, O. C. (1877). Notice of new dinosaurian reptiles from the Jurassic formation. *American Journal of Science* s3-14(84): 514-516. doi:10.2475/ajs.s3-14.84.514
- `lydekker1888b`: Lydekker, R. (1888). Note on a new Wealden iguanodont and other dinosaurs. *Quarterly Journal of the Geological Society of London* 44(173): 46-61. doi:10.1144/gsl.jgs.1888.044.01-04.08
- `norman2010a`: Norman, D. B. (2010). A taxonomy of iguanodontians (Dinosauria: Ornithopoda) from the lower Wealden Group (Cretaceous: Valanginian) of southern England. *Zootaxa* 2489(1): 47-66. doi:10.11646/zootaxa.2489.1.3
- `seeley1883a`: Seeley, H. G. (1883). On the Dinosaurs from the Maastricht Beds. *Quarterly Journal of the Geological Society of London* 39(1-4): 246-253. doi:10.1144/gsl.jgs.1883.039.01-04.19
- `lambe1902a`: Lambe, L. M. (1902). New genera and species from the Belly River Series (mid-Cretaceous). *Geological Survey of Canada Contributions to Canadian Palaeontology* 3(2): 25-81. doi:10.5281/zenodo.3233762
- `lambe1914b`: Lambe, L. M. (1914). On Gryposaurus notabilis, a new genus and species of trachodont dinosaur from the Belly River Formation of Alberta, with a description of the skull of Chasmosaurus belli. *The Ottawa Naturalist* 27(11): 145-155.
- `lü2007b`: Lü, J.; Ji, Q.; Gao, Y.; Li, Z. (2007). A New Species of the Ankylosaurid Dinosaur Crichtonsaurus (Ankylosauridae: Ankylosauria) from the Cretaceous of Liaoning Province, China. *Acta Geologica Sinica (English Edition)* 81(6): 883-897. doi:10.1111/j.1755-6724.2007.tb01010.x
- `arbour2015a`: Arbour, V. M.; Currie, P. J. (2015). Systematics, phylogeny and palaeobiogeography of the ankylosaurid dinosaurs. *Journal of Systematic Palaeontology* 14(5): 385-444. doi:10.1080/14772019.2015.1059985
- `owen1875a`: Owen, R. (1875). Monographs on the fossil Reptilia of the Mesozoic formations. Part II (Genera Bothriospondylus, Cetiosaurus, Omosaurus). Printed for the Palaeontographical Society.
- `lucas1902a`: Lucas, F. A. (1902). Paleontological notes. The generic name Omosaurus. A new generic name for Stegosaurus marshi. *Science, new series* 16(402): 435. doi:10.1126/science.16.402.435
- `weishampel1989a`: Weishampel, D. B.; Bjork, P. R. (1989). The first indisputable remains of Iguanodon (Ornithischia: Ornithopoda) from North America: Iguanodon lakotaensis, sp. nov. *Journal of Vertebrate Paleontology* 9(1): 56-66. doi:10.1080/02724634.1989.10011738
- `paul2008a`: Paul, G. S. (2008). A revised taxonomy of the iguanodont dinosaur genera and species. *Cretaceous Research* 29(2): 192-216. doi:10.1016/j.cretres.2007.04.009
- `leidy1865a`: Leidy, J. (1865). Cretaceous reptiles of the United States. *Smithsonian Contributions to Knowledge* 14: 1-135. doi:10.5962/bhl.title.39830
- `leidy1868a`: Leidy, J. (1868). Remarks on Conosaurus of Gibbes. *Proceedings of the Academy of Natural Sciences of Philadelphia* 1868: 200-202.
- `cope1866a`: Cope, E. D. (1866). Discovery of a gigantic dinosaur in the Cretaceous of New Jersey. *Proceedings of the Academy of Natural Sciences of Philadelphia* 18: 275-279.
- `galton1982a`: Galton, P. M.; Taquet, P. (1982). Valdosaurus, a hypsilophodontid dinosaur from the Lower Cretaceous of Europe and Africa. *Geobios* 15(2): 147-159.
- `galton2009a`: Galton, P. M. (2009). Notes on Neocomian (Lower Cretaceous) ornithopod dinosaurs from England - Hypsilophodon, Valdosaurus, "Camptosaurus", "Iguanodon" - and referred specimens from Romania and elsewhere. *Revue de Paléobiologie, Genève* 28(1): 211-273.
- `sauvage1882a`: Sauvage, H. E. (1882). Recherches sur les reptiles trouvés dans le Gault de l'est du bassin de Paris [Researches on the reptiles found in the Gault of the eastern Paris Basin]. *Mémoires de la Société Géologique de France*, série 3, 2(4): 1-42.
- `wiman1929a`: Wiman, C. (1929). Die Kreide-Dinosaurier aus Shantung [The Cretaceous dinosaurs from Shantung]. *Palaeontologia Sinica, Series C* 6(1): 1-67.
- `romer1956a`: Romer, A. S. (1956). Osteology of the Reptiles. University of Chicago Press, Chicago.
- `lambe1910a`: Lambe, L. M. (1910). Note on the parietal crest of Centrosaurus apertus and a proposed new generic name for Stereocephalus tutus. *The Ottawa Naturalist* 24: 149-151.
- `gilmore1933a`: Gilmore, C. W. (1933). On the dinosaurian fauna of the Iren Dabasu Formation. *Bulletin of the American Museum of Natural History* 67(2): 23-78.
- `brett-surman1979a`: Brett-Surman, M. K. (1979). Phylogeny and palaeobiogeography of hadrosaurian dinosaurs. *Nature* 277(5697): 560-562. doi:10.1038/277560a0
- `barsbold1981a`: Barsbold, R. (1981). Bezzubyye khishchnyye dinozavry Mongolii [Toothless carnivorous dinosaurs of Mongolia]. *Sovmestnaia Sovetsko-Mongol'skaia Paleontologicheskaia Ekspeditsiia Trudy* 15: 28-39.
- `bonaparte1984b`: Bonaparte, J. F.; Franchi, M. R.; Powell, J. E.; Sepúlveda, E. G. (1984). La Formación Los Alamitos (Campaniano-Maastrichtiano) del sudeste de Río Negro, con descripción de Kritosaurus australis n. sp. (Hadrosauridae). Significado paleogeográfico de los vertebrados. *Revista de la Asociación Geológica Argentina* 39(3-4): 284-299.
- `rozadilla2021a`: Rozadilla, S.; Brissón Egli, F.; Agnolín, F. L.; Aranciaga Rolando, A. M.; Novas, F. E. (2021). A new hadrosaurid (Dinosauria: Ornithischia) from the Late Cretaceous of northern Patagonia and the radiation of South American hadrosaurids. *Journal of Systematic Palaeontology* 19(17): 1207-1235. doi:10.1080/14772019.2021.2020917
- `lydekker1889c`: Lydekker, R. (1889). Note on new and other dinosaurian remains. *Geological Magazine* 6: 352-356. doi:10.1017/S0016756800176587
- `hulke1887a`: Hulke, J. W. (1887). Note on some dinosaurian remains in the collection of A. Leeds, Esq, of Eyebury, Northamptonshire. *Quarterly Journal of the Geological Society of London* 43: 695-702.
- `hoffstetter1957a`: Hoffstetter, R. (1957). Quelques observations sur les Stégosaurinés [Some Observations on the Stegosaurinae]. *Bulletin du Muséum National d'Histoire Naturelle, Paris, 2nde série* 29: 537-547.
- `huene1934a`: Huene, F. V. (1934). Ein neuer Coelurosaurier in der thüringischen Trias [A new coelurosaur in the Thuringian Trias]. *Paläontologische Zeitschrift* 16(3/4): 145-170.
- `welles1984a`: Welles, S. P. (1984). Dilophosaurus wetherilli (Dinosauria, Theropoda): osteology and comparisons. *Palaeontographica Abteilung A* 185: 85-180.
- `calvo1995a`: Calvo, J. O.; Salgado, L. (1995). Rebbachisaurus tessonei sp. nov. a new Sauropoda from the Albian-Cenomanian of Argentina; new evidence on the origin of the Diplodocidae. *Gaia* 11: 13-33.
- `salgado2004a`: Salgado, L.; Garrido, A.; Cocca, S. E.; Cocca, J. R. (2004). Lower Cretaceous rebbachisaurid sauropods from Cerro Aguada del León (Lohan Cura Formation), Neuquén Province, northwestern Patagonia, Argentina. *Journal of Vertebrate Paleontology* 24(4): 903-912. doi:10.1671/0272-4634(2004)024[0903:lcrsfc]2.0.co;2
- `maidment2008a`: Maidment, S. C. R.; Norman, D. B.; Barrett, P. M.; Upchurch, P. (2008). Systematics and phylogeny of Stegosauria (Dinosauria: Ornithischia). *Journal of Systematic Palaeontology* 6(4): 367-407. doi:10.1017/S1477201908002459
- `nopcsa1915a`: Nopcsa, B. F. (1915). Die Dinosaurier der siebenbürgischen Landesteile Ungarns [The Dinosaurs of the Transylvanian Territories of Hungary]. *Mitteilungen aus dem Jahrbuche der Königlich Ungarischen Geologischen Reichsanstalt* 23: 1-26.
- `depéret1896a`: Depéret, C. (1896). Note sur les dinosauriens sauropodes et théropodes du Crétacé supérieur de Madagascar [Note on the sauropod and theropod dinosaurs from the Upper Cretaceous of Madagascar]. *Bulletin de la Société Géologique de France*, série 3, 24: 176-194.
- `iczn2011a`: International Commission on Zoological Nomenclature (2011). Opinion 2269 (Case 3487). Megalosaurus crenatissimus Depéret, 1896 (currently Majungasaurus crenatissimus; Dinosauria, Theropoda): designation of a neotype. *Bulletin of Zoological Nomenclature* 68(1): 89-90. doi:10.21805/bzn.v68i1.a7
- `lavocat1955a`: Lavocat, R. (1955). Sur une portion de mandibule de théropode provenant du Crétacé supérieur de Madagascar [On a portion of theropod mandible from the Upper Cretaceous of Madagascar]. *Bulletin du Muséum National d'Histoire Naturelle, Paris, 2e série* 27(3): 256-259.
- `hooley1925a`: Hooley, R. W. (1925). On the skeleton of Iguanodon atherfieldensis sp. nov., from the Wealden shales of Atherfield (Isle of Wight). *Quarterly Journal of the Geological Society of London* 81(321): 1-61. doi:10.1144/gsl.jgs.1925.081.01-04.02
- `paul2007a`: Paul, G. S. (2007). Turning the old into the new: a separate genus for the gracile iguanodont from the Wealden of England. In *Horns and Beaks: Ceratopsian and Ornithopod Dinosaurs (Carpenter, K., ed.)*, pp. 69-77. Indiana University Press, Bloomington.
- `bohlin1953a`: Bohlin, B. (1953). VI. Vertebrate Palaeontology 6. Fossil reptiles from Mongolia and Kansu. *Reports from the Scientific Expedition to the North-western Provinces of China under Leadership of Dr. Sven Hedin. The Sino-Swedish Expedition Publication* 37: 1-113.
- `mateus2008a`: Mateus, O. (2008). Two ornithischian dinosaurs renamed: Microceratops Bohlin 1953 and Diceratops Lull 1905. *Journal of Paleontology* 82(2): 423-423. doi:10.1666/07-069.1
- `gilmore1946a`: Gilmore, C. W. (1946). A new carnivorous dinosaur from the Lance Formation of Montana. *Smithsonian Miscellaneous Collections* 106(13): 1-19.
- `bakker1988b`: Bakker, R. T.; Williams, M.; Currie, P. J. (1988). Nanotyrannus, a new genus of pygmy tyrannosaur, from the latest Cretaceous of Montana. *Hunteria* 1(5): 1-30.
- `gilmore1909a`: Gilmore, C. W. (1909). Osteology of the Jurassic reptile Camptosaurus, with a revision of the species of the genus, and description of two new species. *Proceedings of the United States National Museum* 36: 197-332.
- `broom1912a`: Broom, R. (1912). Observations on some specimens of South African fossil reptiles preserved in the British Museum. *Transactions of the Royal Society of South Africa* 2: 19-25. doi:10.1080/00359191009519357
- `nopcsa1929a`: Nopcsa, B. F. (1929). Dinosaurierreste aus Siebenbürgen V [Dinosaur remains from Transylvania V]. *Geologica Hungarica, Series Palaeontologica* 4(1): 1-76.
- `parks1926b`: Parks, W. A. (1926). Thescelosaurus warreni, a new species of orthopodous dinosaur from the Edmonton Formation of Alberta. *University of Toronto Studies (Geological Series)* 21: 1-42.
- `sternberg1937a`: Sternberg, C. M. (1937). Classification of Thescelosaurus, with a description of a new species. *Proceedings of the Geological Society of America* 1936: 375.
- `galton1973b`: Galton, P. M. (1973). Redescription of the skull and mandible of Parksosaurus from the Late Cretaceous with comments on the family Hypsilophodontidae (Ornithischia). *Life Sciences Contribution, Royal Ontario Museum* 89: 1-21.
- `verdú2015a`: Verdú, F. J.; Royo-Torres, R.; Cobos, A.; Alcalá, L. (2015). Perinates of a new species of Iguanodon (Ornithischia: Ornithopoda) from the lower Barremian of Galve (Teruel, Spain). *Cretaceous Research* 56: 250-264. doi:10.1016/j.cretres.2015.05.010
- `sancarlo2025a`: Sancarlo, F.; Mandorlo, D.; Ford, T. L. (2025). Reassessment of Iguanodon galvensis classification. *Mesozoic* 2(4): 302-312. doi:10.11646/mesozoic.2.4.3
- `haughton1924a`: Haughton, S. H. (1924). The fauna and stratigraphy of the Stormberg Series. *Annals of the South African Museum* 12: 323-497.
- `zhang1988a`: Zhang, Y. (1988). The Middle Jurassic Dinosaur Fauna from Dashanpu, Zigong, Sichuan. Vol. III. Sauropod Dinosaurs (I). Sichuan Publishing House of Science and Technology, Chengdu, China.
- `nessov1995a`: Nessov, L. A. (1995). Dinozavri severnoi Yevrazii: Novye dannye o sostave kompleksov, ekologii i paleobiogeografii [Dinosaurs of northern Eurasia: new data about assemblages, ecology, and paleobiogeography]. *Institute for Scientific Research on the Earth's Crust, St. Petersburg State University, St. Petersburg*: 1-156.
- `osborn1917a`: Osborn, H. F. (1917). Skeletal adaptations of Ornitholestes, Struthiomimus, Tyrannosaurus. *Bulletin of the American Museum of Natural History* 35(43): 733-771.
- `maleev1955b`: Maleev, E. A. (1955). [Giant carnivorous dinosaurs of Mongolia]. *Doklady Akademii Nauk SSSR* 104(4): 634-637.
- `maleev1955a`: Maleev, E. A. (1955). [New carnivorous dinosaurs from the Upper Cretaceous of Mongolia]. *Doklady Akademii Nauk SSSR* 104(5): 779-783.
- `nopcsa1900a`: Nopcsa, F. (1900). Dinosaurierreste aus Siebenbürgen (Schädel von Limnosaurus transsylvanicus nov. gen. et spec.) [Dinosaur remains from Transylvania (skull of Limnosaurus transsylvanicus n. gen. et spec.)]. *Denkschriften der Kaiserlichen Akademie der Wissenschaften. Mathematisch-Naturwissenschaftliche Classe* 68: 555-591.
- `nopcsa1903a`: Nopcsa, B. F. (1903). Telmatosaurus, new name for the dinosaur Limnosaurus. *Geological Magazine, decade 4* 10: 94-95.
- `marsh1889b`: Marsh, O. C. (1889). Notice of new American Dinosauria. *American Journal of Science* 37(220): 331-336. doi:10.2475/ajs.s3-37.220.331
- `marsh1889a`: Marsh, O. C. (1889). Notice of gigantic horned Dinosauria from the Cretaceous. *American Journal of Science* s3-38(224): 173-175. doi:10.2475/ajs.s3-38.224.173
- `holmes2001a`: Holmes, R. B.; Forster, C. A.; Ryan, M. J.; Shepherd, K. M. (2001). A new species of Chasmosaurus (Dinosauria: Ceratopsia) from the Dinosaur Park Formation of southern Alberta. *Canadian Journal of Earth Sciences* 38(10): 1423-1438. doi:10.1139/cjes-38-10-1423
- `sampson2010a`: Sampson, S. D.; Loewen, M. A.; Farke, A. A.; Roberts, E. M.; Forster, C. A.; Smith, J. A.; Titus, A. L. (2010). New Horned Dinosaurs from Utah Provide Evidence for Intracontinental Dinosaur Endemism. *PLoS ONE* 5(9): e12292. doi:10.1371/journal.pone.0012292
- `lydekker1889a`: Lydekker, R. (1889). Note on some points in the nomenclature of fossil reptiles and amphibians, with preliminary notices of two new species. *Geological Magazine* 6: 325-326.

## Other references

- `steel1970a`: Steel, R. (1970). Saurischia. In *Handbuch der Paläoherpetologie*, pp. 1-87.
