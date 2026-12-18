# *Ruehleia*

## Which registry key holds the *Ruehleia* holotype's institution?

*2026-10-11*

**Conclusion.** `ZMB`, with `MB` and `MB.R.` as the fossil collection prefixes. The registry keeps Sabaj's entry code for the Museum für Naturkunde and lists MB, Sabaj's current code for its fossils, under `collections`. This supersedes the 2026-10-04 entry's "MB, not ZMB" for `institution`; the specimen number MB.R. 4718 is unchanged. Governs `type_specimen.institution: ZMB` on [*Ruehleia bedheimensis*](../../../genera/R/Ruehleia.yml).

**Evidence.**
- sabaj2020a: "ZMB: Museum für Naturkunde (MfN) … *Current as*: MB (fossils), ZMB (fishes, herps)".

**Ruled out.**
- *`institution: MB`.* MB is the code of one collection of the institution, and Sabaj also uses bare MB for the Museo Blochiano.

**Open.** Nothing.

## What is the Ruehleia holotype's number, and which institution code applies?

*2026-10-04*

**Conclusion.** MB.R. 4718 ("Individual 1"), Museum für Naturkunde, Berlin, whose fossil collections use the code MB. Governs `type_specimen.specimen_id` and `institution` (MB, not ZMB) on *Ruehleia bedheimensis*.

**Evidence.**
- sues2025a, p. 463: "Holotype. MB.R. 4718 ('Individual 1'), partial postcranial skeleton"; p. 414: "MB, Museum für Naturkunde, Berlin".

**Ruled out.**
- *MB.R.4718–42.* Jones (2026) writes that "a later paper would refer to the remains as MB.R.4718–42 (Otero, 2018)" (jones2026b, p. 41); no such range is given for the holotype in Sues and Schoch.

**Open.** The designating paper. Galton (2001), where the genus was erected, has not been read; Moser dates a related Galton paper "(pro 2001)" (moser2003a, p. 186).

## Is the Ruehleia holotype from the Arnstadt or the Trossingen Formation?

*2026-09-03*

**Conclusion.** The top of the Arnstadt Formation, at the Grosser Gleichberg in Thuringia. Governs `location.formation: Arnstadt` and `location.part: upper` on [*Ruehleia bedheimensis*](../../../genera/R/Ruehleia.yml).

**Evidence.**
- sues2025a, p. 463: "Type locality. Grosser Gleichberg near Römhild, southwest of Hildburghausen, Hildburghausen district, Thuringia. Type horizon. Top of Arnstadt Formation, Middle Keuper Subgroup."
- galton2004a, p. 235, Table 12.1: "*R. bedheimensis* Galton, 2001a | Knollenmergel (Thüringen), Germany | Norian".

**Ruled out.**
- *Trossingen Formation.* Galton and Upchurch's text lists German prosauropods as "Trossingen Formation ?into Rhaetic, *Plateosaurus* [...]; *Ruehleia* [Galton 2001a, 2001b]" (galton2004a, p. 232), which can be read as putting *Ruehleia* in the Trossingen; their own table gives the Thuringian Knollenmergel. Sues and Schoch use the Trossingen Formation for *Tuebingosaurus*, from Obere Mühle at Trossingen in Baden-Württemberg ("'Untere Saurierschicht,' Trossingen Formation", sues2025a, p. 463), not for the Thuringian site.

**Open.** Nothing.

## References

- `sabaj2020a`: Sabaj, M. H. (2020). Codes for natural history collections in ichthyology and herpetology. *Copeia* 108(3): 593-669. doi:10.1643/ASIHCODONS2020
- `sues2025a`: Sues, H. D.; Schoch, R. R. (2025). Synopsis of the Triassic reptiles from Germany. *Fossil Record* 28(2): 411-483. doi:10.3897/fr.28.164405
- `jones2026b`: Jones, B. (2026). The Princeton Encyclopedia of Dinosaurs: Sauropods. Princeton University Press.
- `moser2003a`: Moser, M. (2003). Plateosaurus engelhardti Meyer, 1837 (Dinosauria: Sauropodomorpha) aus dem Feuerletten (Mittelkeuper; Obertrias) von Bayern. *Zitteliana Reihe B* 24: 3-186.
- `galton2004a`: Galton, P. M.; Upchurch, P. (2004). Prosauropoda. In *The Dinosauria, Second Edition (Weishampel, D. B.; Dodson, P.; Osmólska, H., eds.)*, pp. 232-258. University of California Press, Berkeley.
