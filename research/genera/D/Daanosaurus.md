# *Daanosaurus*

## Which diagnosis does *Daanosaurus* carry?

*2026-12-31*

**Conclusion.** That of Peng and colleagues (2005), a book on the dinosaurs of Zigong that is later than the naming paper and extends its diagnosis. It marks no character as unique, so all of them form one combination. Governs `diagnostic_features` and `described_in: peng2005a` on [*Daanosaurus*](../../../genera/D/Daanosaurus.yml).

**Evidence.**
- peng2005a, p. 229: "Medium-sized sauropod recognized by", followed by the characters.
- moore2023a, p. 30, on the forked cervical ribs: they appear "to be unique to a subset of Late Jurassic Chinese taxa", *Bellusaurus* and *Mamenchisaurus youngi* among them.

**Ruled out.**
- *Chevrons with a closed canal.* The English summary gives "penetrative canals". The Chinese text of the same book and Ye and colleagues (2005) both give the canal as not closed.
- *Dropping the short cervical centra and the unforked spines.* Moore and colleagues (2023, p. 46) suggest that they reflect the young age of the animal, but keep the genus.

**Open.** Whether the animal is a young mamenchisaurid of a kind already named.

## Was the *Daanosaurus* holotype found in Da'an District?

*2026-08-17*

**Conclusion.** No. Ye and colleagues (2005) give the type locality as Yongan Town in Yantan District (Yantanqu) of Zigong City, and the genus name refers to the district where the Zigong Dinosaur Museum stands. Yantan is a district, not a second site name, so the locality is the town alone. Governs `location.locality: Yongan Town` and `location.region: CN-SC` on [*Daanosaurus zhangi*](../../../genera/D/Daanosaurus.yml).

**Evidence.**
- ye2005a, p. 175, Etymology: "'Da'an' refers to the administrative district in which the Zigong Dinosaur Museum is located" (translated).
- ye2005a, p. 176, Locality: "Yongan Town, Yantan District, Zigong City, Sichuan Province" (translated); also p. 175: excavated in late 2002 "from the Upper Shaximiao Formation in Yongan Town, Yantan District, Zigong City" (translated).

**Ruled out.**
- *Da'an District as the find site.* The etymology names the museum's district, and the locality line names a different one.
- *"Yongan, Yantan" as the locality.* Yantan is the district containing Yongan Town; `regions.yaml` has no code below CN-SC, so the district cannot go in `region` either.

**Open.** The site within Yongan Town. Peng and colleagues' (2005) book on the Zigong Jurassic faunas, which has not been read, may give it.

## Is *Daanosaurus* Oxfordian, or Kimmeridgian–Tithonian?

*2026-08-03*

**Conclusion.** Kimmeridgian–Tithonian. Ye and colleagues (2005) date the holotype only to the Late Jurassic, in the upper Shaximiao. The one stage-level age read for that part of the formation is the "?Kimmeridgian–?Tithonian" Sánchez-Fenollosa and Cobos (2025) give the upper-member stegosaurs. Applying it to *Daanosaurus* is our inference from the shared unit, not a statement about this horizon. Governs `period.stage: [Kimmeridgian, Tithonian]` on [*Daanosaurus zhangi*](../../../genera/D/Daanosaurus.yml).

**Evidence.**
- ye2005a, p. 176: "Age and formation: Late Jurassic; Shangshaximiao Formation" (translated).
- sánchez-fenollosa2025a, p. 181: "*G. sichuanensis* (upper Shaximiao Formation, ?Kimmeridgian–?Tithonian, China)".

**Ruled out.**
- *Oxfordian.* Jones (2026) gives "Shangshaximiao Fm., China, Late Jurassic, Oxfordian" (jones2026b, p. 376), the same stage it gives the lower-member *Dashanpusaurus* and *Datousaurus* (p. 379). The Oxfordian of the lower member rests on Wang and colleagues' (2018) youngest detrital zircon, "159 ± 2 Ma, as the maximum depositional age of the Lower Shaximiao Formation" (wang2018a, p. 1497). That is a limit on beds below this horizon, not an age for it. That Jones takes the Oxfordian from Wang and colleagues is an inference; the table cites no source for the age.

**Open.** A date from the upper Shaximiao itself, preferably near Yongan Town, would settle it.

## References

- `peng2005a`: Peng, G.; Ye, Y.; Gao, Y.; Shu, C.; Jiang, S. (2005). Zìgòng dìqū zhū luó jì kǒnglóng dòngwù qún [Jurassic Dinosaur Faunas in Zigong]. People's Publishing House, Sichuan Publishing Group.
- `moore2023a`: Moore, A. J.; Barrett, P. M.; Upchurch, P.; Liao, C. C.; Ye, Y.; Hao, B.; Xu, X. (2023). Re-assessment of the Late Jurassic eusauropod Mamenchisaurus sinocanadorum Russell and Zheng, 1993, and the evolution of exceptionally long necks in mamenchisaurids. *Journal of Systematic Palaeontology* 21(1). doi:10.1080/14772019.2023.2171818
- `ye2005a`: Ye, Y.; Gao, Y. H.; Jiang, S. (2005). A new genus of sauropod from Zigong, Sichuan. *Vertebrata PalAsiatica* 43(3): 175-181.
- `sánchez-fenollosa2025a`: Sánchez-Fenollosa, S.; Cobos, A. (2025). New insights into the phylogeny and skull evolution of stegosaurian dinosaurs: an extraordinary cranium from the European Late Jurassic (Dinosauria: Stegosauria). *Vertebrate Zoology* 75: 165-189. doi:10.3897/vz.75.e146618
- `jones2026b`: Jones, B. (2026). The Princeton Encyclopedia of Dinosaurs: Sauropods. Princeton University Press.
- `wang2018a`: Wang, J.; Ye, Y.; Pei, R.; Tian, Y.; Feng, C.; Zheng, D.; Chang, S. C. (2018). Age of Jurassic basal sauropods in Sichuan, China: A reappraisal of basal sauropod evolution. *GSA Bulletin* 130(9-10): 1493-1500. doi:10.1130/b31910.1
