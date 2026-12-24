# Maortu and Dashuigou: Ulansuhai or Miaogou

## Is *Chilantaisaurus tashuikouensis* from the same beds as the Maortu dinosaurs?

*2026-12-24*

**Conclusion.** Supersedes the 2026-09-30 entry for *Chilantaisaurus tashuikouensis* only: its formation stays Miaogou, but its age is Late Cretaceous and not Early Cretaceous, and that entry's Open line on the Dashuiguo section is answered. Hu (1964), who named the species, gives its locality as Dashuigou, 15 km northeast of Maortu Obo, dates it Late Cretaceous, "very probably" the early part, and puts the Maortu beds lower. Kliebanova (1963), from sections measured at both places, also has the Maortu bone bed older than the one at Dashuigou. The 1991 Regional Geology of Nei Mongol places the animal's horizon in the Wulanhushao Formation, which it dates to the early Late Cretaceous, and the Maortu dinosaurs in the Dashuigou Formation beneath. Both formations are now part of the Miaogou (see [Miaogou](../stratigraphy/m/miaogou.md)), so `location.formation` is unchanged. A species takes the age of its type horizon where a source dates it, and Hu dates this one; the Aptian–Albian the record carried is the age Hao and colleagues (2024) give the Maortu beds. Hu names an epoch and no stage, so the species has `period.name: [Late Cretaceous]` and no `stage`. The other four species keep the Early Cretaceous stages of the 2026-09-30 entry. On that entry's Open line: the Dashuiguo section of Van Itterbeeck and colleagues (2001, 2004) is neither the *Chilantaisaurus* quarry nor the Maortu beds but a third site, with a *Probactrosaurus* bone bed of its own, and they call the Maortu beds "equivalent strata" in its vicinity. Governs `period` on [*Chilantaisaurus tashuikouensis*](../../genera/C/Chilantaisaurus.yml).

**Evidence.**
- hu1964a, p. 3 of the file, of *Chilantaisaurus tashuikouensis*: "产地和时代: 内蒙古巴彦淖尔盟,阿拉善旗吉兰泰盐湖北 60 公里毛尔图鄂博东北 15 公里大水沟。晚白堊世。" ("Locality and age: Dashuigou, 15 km northeast of Maortu Obo, 60 km north of the Jilantai salt lake, Alxa Banner, Bayannur League, Inner Mongolia. Late Cretaceous", translated.) p. 8 of the file: "很可能为晚白堊世的早期" ("very probably the early part of the Late Cretaceous", translated). p. 22 of the file, the English summary: "the geological horizon of Maortu is lower than that of Tashuikou".
- kliebanova1963a, p. 6 of the file: "虽然毛尔图的含骨化石层位的时代比大水沟的老" ("although the bone-bearing horizon at Maortu is older than that at Dashuigou", translated). p. 5 of the file, of Dashuigou: "根据恐龙动物羣推测,含化石的沉积时代可能是晚白垩世。" ("Judging from the dinosaur fauna, the age of the fossil-bearing deposits may be Late Cretaceous", translated.)
- neimongol1991a, p. 279, under the Wulanhushao Formation: "1959—1960年，中苏古生物考察队在大水沟附近采获的恐龙*Chilantaisaurus tashuikouensis* Hu,其产出层位应属本组。" ("The horizon of the dinosaur *Chilantaisaurus tashuikouensis* Hu, collected near Dashuigou by the Sino-Soviet Paleontological Expedition in 1959–1960, should belong to this formation", translated.) p. 294: "在南阿拉善地层分区毛尔图的大水沟组中，含有*Probactrosaurus gobiensis* Rozhdestvensky、*P. alashanicus* Rozhdestvensky、*Chilantaisaurus maortuensis* Hu。" ("The Dashuigou Formation at Maortu, in the South Alxa subregion, contains *Probactrosaurus gobiensis*, *P. alashanicus* and *Chilantaisaurus maortuensis*", translated.) p. 300: the volume "将其时代置于晚白垩世早期" ("places their age in the early Late Cretaceous", translated), of the Wulanhushao and Jingangquan formations.
- vanitterbeeck2001a, p. 51: the Sino-Soviet expedition "discovered dinosaur bones in equivalent strata at the Moartu locality, situated in the vicinity of the studied area"; "The Dashuiguo section was investigated by the Sino-Belgian expedition during the summer of 1997 and 1999. A large bone bed with *Probactrosaurus* material was discovered and excavated."
- sun1992a, p. 132, of *Chilantaisaurus tashuikouensis*: "Dashuigou, Alxa, Inner Mongolia / Ulanhushi Formation ( Dashuigou Group ) / Early Cretaceous".
- brusatte2009a, p. 1052: "Shaochilong and the contemporary C. tashuikouensis".

**Ruled out.**
- *Aptian–Albian, as for the Maortu dinosaurs.* That is the age Hao and colleagues propose for the Maortu dinosaur-bearing beds. Hu and Kliebanova put the Dashuigou bone bed above the Maortu beds, and the 1991 volume puts the two in different formations.
- *Early Cretaceous, from Sun and colleagues (1992).* A catalog entry with no evidence, which places the animal in the "Ulanhushi Formation" all the same.
- *Cenomanian as its `stage`.* The Cenomanian on the Miaogou comes from the 1991 volume's boundary at the base of the Wulanhushao beds and from Rozhdestvensky's account of Maortu. No paper read dates the bed with this animal to a stage, and a source that names only an epoch gives the epoch alone.
- *The same age as Shaochilong.* Brusatte and colleagues (2009) call the two contemporary in passing, with both placed in the Ulansuhai Formation.

**Open.** Where in the Wulanhushao beds the type specimen lay; the 1991 volume has its horizon only "should belong" to that formation, and Hu names no formation. Whether the large ankylosaur that Kliebanova lists from the Dashuigou bone bed bears on *Gobisaurus*, whose locality its describers only believe to be Maortu.

## Are the Maortu and Dashuigou dinosaurs from the Ulansuhai Formation or the Miaogou Formation?

*2026-09-30*

**Conclusion.** The Miaogou Formation, Early Cretaceous. The Ulansuhai is a separate Upper Cretaceous unit. Governs `location.formation: Miaogou` and Early Cretaceous stages on [*Shaochilong maortuensis*](../../genera/S/Shaochilong.yml), [*Gobisaurus domoculus*](../../genera/G/Gobisaurus.yml), [*Probactrosaurus gobiensis*](../../genera/P/Probactrosaurus.yml), [*Yuanyanglong*](../../genera/Y/Yuanyanglong.yml) and [*Chilantaisaurus tashuikouensis*](../../genera/C/Chilantaisaurus.yml), and keeps [Ulansuhai](../../stratigraphy/u/ulansuhai.yml) and [Miaogou](../../stratigraphy/m/miaogou.yml) apart.

**Evidence.**
- hao2024a, p. 2: the Maortu locality "actually belongs to the Miaogou Formation"; p. 3: "Miaogou Formation (Aptian-Albian)". The Maortu fauna includes "the tetanura Shaochilong maortuensis …, the hadrosauroid Probactrosaurus gobiensis …, and the ankylosaurid Gobisaurus domoculus" (p. 2).
- hao2024a, p. 2: the Miaogou "incorporated the formerly abandoned Dashuigou Formation and Wulanhushao Formation".
- dong2002a, p. 282: "阿拉善左旗吉兰泰北之庆格勒(大水沟)毛尔图" ("Maortu, Qinggele (Dashuigou), north of Jilantai, Alxa Zuo Banner", translated), which places Maortu at Dashuigou.
- carrano2012a, p. 226: *Chilantaisaurus* from "Tashuikou (Dashuigou), 60 km north of Chilantai".

**Ruled out.**
- *"Ulansuhai Formation, Aptian–?Albian."* Weishampel and colleagues (2004) list *Chilantaisaurus tashuikouensis* and *Gobisaurus domoculus* under "Ulansuhai Formation … Age: Aptian-?Albian (Dong, pers. comm., contra Dong 1980)" (weishampel2004b, p. 568). Brusatte and colleagues (2009), Carrano and colleagues (2012) and Arbour and Currie (2015) also assign these taxa to the Ulansuhai but give it "approximately 92 Ma (Turonian" or "Turonian or younger (< 92 Ma)" (carrano2012a, p. 226; arbour2015a, p. 18; Brusatte and colleagues report the Aptian–Albian only to reject it). The shared error is the Ulansuhai assignment.
- *"?Turonian / < 92 Ma" for Chilantaisaurus.* Carrano and colleagues cite Kobayashi and Lü (2003) for it (carrano2012a, p. 226), whose figure is from "Basalts from the Suhongtu Formation" (kobayashi2003b, p. 236), a maximum age for the Ulansuhai near Suhongtu, about 200 km from Dashuigou (our calculation from published coordinates). It does not date the Miaogou.

**Open.** A narrower age for the Dashuigou beds. Van Itterbeeck and colleagues (2004) consider "the sediments at Dashuiguo … Barremian in age" from palynology tied to the radiometrically dated Tebch basalt (vanitterbeeck2004a, p. 406), "more accurate, and older, than the Aptian–Albian age based on dinosaur evidence". No source says whether their Dashuiguo section is the *Chilantaisaurus* quarry or the Maortu beds; Maortu lies about 13 km from the section by published coordinates (our calculation). Until that link is sourced, the Barremian is an inference for these taxa.

## References

- `hu1964a`: Hu, S. Y. (1964). [Carnosaurian remains from Alashan, Inner Mongolia]. *Vertebrata PalAsiatica* 8(1): 42-63.
- `kliebanova1963a`: Kliebanova, I. M. (1963). 阿拉善地区(毛尔图)白垩纪恐龙的埋藏 [Burial of Cretaceous dinosaurs in Alashan (Maortu)]. *Vertebrata PalAsiatica* 7(1): 52-58.
- `neimongol1991a`: Bureau of Geology and Mineral Resources of Nei Mongol Autonomous Region (1991). Regional Geology of Nei Mongol (Inner Mongolia) Autonomous Region. Geological Publishing House, Beijing.
- `vanitterbeeck2001a`: Van Itterbeeck, J.; Bultynck, P.; Li, G. W.; Vandenberghe, N. (2001). Stratigraphy, sedimentology and palaeoecology of the dinosaur-bearing Cretaceous strata at Dashuiguo (Inner Mongolia, People's Republic China). *Bulletin de l'Institut royal des Sciences naturelles, Sciences de la Terre* 71(Supplément): 51-70.
- `sun1992a`: Sun, A. L.; Li, J. L.; Ye, X. K.; Dong, Z. M.; Hou, L. H. (1992). The Chinese Fossil Reptiles and Their Kins. Science Press, Beijing.
- `brusatte2009a`: Brusatte, S. L.; Benson, R. B. J.; Chure, D. J.; Xu, X.; Sullivan, C.; Hone, D. W. E. (2009). The first definitive carcharodontosaurid (Dinosauria: Theropoda) from Asia and the delayed ascent of tyrannosaurids. *Naturwissenschaften* 96(9): 1051-1058. doi:10.1007/s00114-009-0565-2
- `hao2024a`: Hao, M.; Li, Z.; Wang, Z.; Wang, S.; Ma, F.; Qinggele; King, J. L.; Pei, R.; Zhao, Q.; Xu, X. (2024). A new oviraptorosaur from the Lower Cretaceous Miaogou Formation of western Inner Mongolia, China. *Cretaceous Research* 167: 106023. doi:10.1016/j.cretres.2024.106023
- `dong2002a`: Dong, Z. (2002). A new armored dinosaur (Ankylosauria) from Beipiao Basin, Liaoning Province, northeastern China. *Vertebrata PalAsiatica* 40(4): 276-285.
- `carrano2012a`: Carrano, M. T.; Benson, R. B. J.; Sampson, S. D. (2012). The phylogeny of Tetanurae (Dinosauria: Theropoda). *Journal of Systematic Palaeontology* 10(2): 211-300. doi:10.1080/14772019.2011.630927
- `weishampel2004b`: Weishampel, D. B.; Barrett, P. M.; Coria, R. A.; Le Loeuff, J.; Xu, X.; Zhao, X.; Sahni, A.; Gomani, E. M. P.; Noto, C. R. (2004). Dinosaur distribution. In *The Dinosauria, Second Edition (Weishampel, D. B.; Dodson, P.; Osmólska, H., eds.)*, pp. 517-606. University of California Press, Berkeley. doi:10.1525/california/9780520242098.003.0027
- `arbour2015a`: Arbour, V. M.; Currie, P. J. (2015). Systematics, phylogeny and palaeobiogeography of the ankylosaurid dinosaurs. *Journal of Systematic Palaeontology* 14(5): 385-444. doi:10.1080/14772019.2015.1059985
- `kobayashi2003b`: Kobayashi, Y.; Lü, J. (2003). A new ornithomimid dinosaur with gregarious habits from the Late Cretaceous of China. *Acta Palaeontologica Polonica* 48(2): 235-259. doi:10.5281/zenodo.13315375
- `vanitterbeeck2004a`: Van Itterbeeck, J.; Markevich, V. S.; Horne, D. J. (2004). The age of the dinosaur-bearing Cretaceous sediments at Dashuiguo, Inner Mongolia, P.R. China based on charophytes, ostracods and palynomorphs. *Cretaceous Research* 25: 391-409. doi:10.1016/j.cretres.2004.02.001
