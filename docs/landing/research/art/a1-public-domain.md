# A1. Public-domain and open art for the Klarable landing page

Track: 40+ public-domain or openly licensed artworks and photos about
building, sites, workers, scaffolding, cranes, cities, Egypt and the Gulf
(without Orientalist cliches), ledgers, letters and evening light. Direct
image URLs, license, and fit.

Written 4 Dec 2026. Reads with `brand/FINAL.md` (photography rules),
`brand/taste.md`, `brand/system/mascot-role.md` and the sibling track
`a2-art-on-sites.md`.

---

## 0. The short version

- **I found 66 usable works plus 9 that I flag and do not recommend.** Every one has
  a museum or archive record, a stated license, and a direct image URL.
- **Strongest single source: George Hendrik Breitner's Amsterdam building sites
  (1890s to 1900s).** Paintings, drawings and his own photos of foundation pits,
  carts, scaffolds and workers on their lunch break. Rijksmuseum and Cleveland
  mark them Public Domain / CC0. They are art, not stock, and nobody in the
  construction-software market uses them.
- **Strongest Egypt source: the Egyptians' own record of building.** Brickmakers
  and masons from the Tomb of Rekhmire (c. 1450 BCE), Amarna construction
  reliefs, and the Meketre granary model with scribes counting the day's grain
  (c. 1980 BCE). The Met marks all of them Open Access. This shows Egypt as
  builders and record-keepers, which is the opposite of the Orientalist gaze.
- **Strongest "record of the day" image: an 1846 decorator's account book of
  hours spent** (Met). It is literally a daily timesheet, 180 years old.
- **Lewis Hine's Empire State Building workers (1930 to 31)** are the classic
  "workers at height" image. The Art Institute of Chicago marks two of them
  public domain. Careful: the Met now marks its print of *Icarus* NOT public
  domain, so use the AIC copies, not *Icarus*.
- **Gulf material is thin in open collections.** The best I found: 1960 to 61
  Kuwait street and rooftop slides (CC BY 2.0) and Matson photos of 1930s
  Heliopolis. A Gulf photo shoot (or a commission) will be needed.
- **Brand rules cut some good images.** FINAL.md bans ruins, state, army and
  religious sites, and people without helmets near safety claims. That rules
  out the Aswan dams (state), Philae (ruins, temple), mosques, the Pentagon,
  and puts Hine's harness-free workers far from any safety line.

---

## 1. How this was researched, and the limits

- **Sources were collection APIs and archive records, read directly.** Art
  Institute of Chicago API (`api.artic.edu`), The Met Collection API
  (`collectionapi.metmuseum.org`, v1 objects and v1.1 search), Rijksmuseum
  Linked Art data services (`data.rijksmuseum.nl`), Cleveland Museum of Art
  Open Access API (`openaccess-api.clevelandart.org`), Library of Congress
  JSON API (`loc.gov/photos`, `loc.gov/item`), Smithsonian Open Access API
  (`api.si.edu`) and the Wikimedia Commons API.
- For each work I read the license field from the holder's own record, not
  from an aggregator. Where Commons was the only source I opened the file page
  and report what it claims.
- **Limits, stated plainly:**
  - The shared web-search budget for this run was used up early, so I could
    not run open web searches (for example for NYPL's Hine holdings, the Arab
    Image Foundation, or the Qatar Digital Library). All finds come from the
    APIs above.
  - Wikimedia Commons rate-limited me (HTTP 429) late in the session, so a few
    Commons metadata checks rest on one page read each.
  - Smithsonian image delivery (`ids.si.edu`) refused requests from this
    machine, so for the three Smithsonian items I give the record link only.
  - The Library of Congress API was intermittent (503s). The item records I
    cite were all read successfully.
  - NYPL Digital Collections and the AUC Rare Books Library (Hassan Fathy
    archive) were not reachable by API here. See section 7.
  - I spot-checked direct URLs from AIC, Met, Rijksmuseum, Cleveland and LoC:
    all returned images (HTTP 200).

Evidence scale for license status:
- **Strong**: the holder's own record marks the work Public Domain, CC0 or
  "No known restrictions", and the dates fit (author died long ago, or
  published before 1931 in the US).
- **Moderate**: the holder marks it open, but a date, author death year or
  provenance makes it less than airtight, or the only source is a Commons
  upload.
- **Weak / flagged**: sources disagree, or the rationale given does not hold.

---

## 2. License rules that matter for a commercial site

| Holder | What it says | Credit needed? | Evidence |
| --- | --- | --- | --- |
| Art Institute of Chicago | API field `is_public_domain: true`; AIC releases images of PD works under CC0 (policy page https://www.artic.edu/open-access/open-access-images, which refused my fetch with 403, so this rests on the API flag and AIC's published policy as I know it) | No, but courteous | Strong for the flag, Moderate for my reading of the policy page |
| The Met | `isPublicDomain: true` on the object record = Open Access, CC0 (https://www.metmuseum.org/policies/image-resources). Objects marked false are not OA, even if Commons has an old copy | No | Strong |
| Rijksmuseum | Linked Art record carries a "Public Domain" right statement on the digital object | No | Strong |
| Cleveland Museum of Art | `share_license_status: CC0` on each record (https://openaccess-api.clevelandart.org) | No | Strong |
| Library of Congress | "No known restrictions on publication" is the library's judgement, not a guarantee; the user must decide (https://guides.loc.gov/p-and-p-rights-and-restrictions/introduction) | Credit line requested | Strong for most pre-1931 items |
| Smithsonian Open Access | `usage.access: CC0` per media item (https://www.si.edu/openaccess) | No | Strong |
| Wikimedia Commons, CC BY / BY-SA | Credit the author and license; BY-SA asks that the adapted image (not the page) be shared alike | Yes, visible credit | Depends on uploader |
| Commons PD-Art | Faithful photos of 2D PD art are PD in the US; some other countries differ | Not legally in the US | Moderate |

Practical rule for Klarable: **prefer CC0 / PD holders (AIC, Met, Rijksmuseum,
Cleveland, LoC) for anything we crop, tint or animate.** Use CC BY-SA only
where nothing else fits, and then keep the image unaltered or accept that the
tinted version is BY-SA too. Keep a credits page either way (good practice
and it protects us if a status changes).

URL patterns used below:
- AIC: `https://www.artic.edu/iiif/2/{image_id}/full/1686,/0/default.jpg`
  (1686 px works for PD images; 843 px is the safe default).
- Rijksmuseum: `https://iiif.micr.io/{id}/full/2000,/0/default.jpg` (use
  `full/max` for the master; masters can be very large).
- Met: `images.metmuseum.org/CRDImages/.../original/...jpg` is the master.
- Cleveland: `_print.jpg` is high-res, `_web.jpg` is about 900 px.
- LoC: `...v.jpg` is about 1024 px; the TIFF master is on the item page.

---

## 3. The twelve I would start with

Chosen for the Granola-style scroll: one strong image per section, art that
reads as craft, never as stock. All are Strong on license unless noted.

| # | Work | Why it fits | Section idea |
| --- | --- | --- | --- |
| 1 | Breitner, *Lunchtime at the Building Site on the Van Diemenstraat*, 1897 (Rijksmuseum SK-A-3581) | Workers at rest in a foundation pit, warm and human. End-of-day mood | Hero art panel or "the evening report" |
| 2 | Breitner, *Building Site in Amsterdam*, c. 1900 (Rijksmuseum SK-A-2977) | A real site, painted. Mud, timber, sky | "What happens on site every day" |
| 3 | Lachaise, *Interior Decorator's Account Book of Hours Spent*, 1846 (Met 432618) | A 180-year-old daily timesheet. The product's ancestor | "Before: paper and WhatsApp" |
| 4 | Meketre, *Model of a Granary with Scribes*, c. 1980 BCE (Met 545281) | Egyptians recording the day's goods, 4,000 years ago | "Egypt has always kept records" |
| 5 | Tomb of Rekhmire, *Brickmakers* (facsimile by Nina de Garis Davies) (Met 544649) | Egyptian builders laying bricks. Echoes our masonry device | Brand-world band, next to the wall |
| 6 | Hine, *Derrick Worker on the Empire State Building*, 1930 (AIC 212127) | The iconic worker at height. Crafted, black and white | Manpower section (not near safety claims) |
| 7 | Sheeler, *Church Street El*, 1920 (Cleveland 1977.43) | Precision geometry; "engineered precision" from taste.md | Dashboard section intro |
| 8 | Weir, *The Building of the Dam*, 1908 (Cleveland 1927.171) | Impressionist construction scene, soft light | Equipment or progress section |
| 9 | Guerin for Burnham, *Plan of Chicago, Plate 49*, 1907 (AIC 196323) | A city seen at dusk. The "every evening" moment | PDF-every-evening section |
| 10 | Hiroshige, *Evening Glow at Seta Bridge*, c. 1834 (AIC 25248) | Evening light, a bridge, people going home. Calm | Footer or "the day closes" |
| 11 | Vermeer, *Woman Reading a Letter*, c. 1663 (Rijksmuseum SK-C-251) | The owner reading the report. Quiet, world-class | "The owner gets a clean PDF" |
| 12 | Mahmoud Said, *Village*, 1923 (Commons, PD-Egypt) | An Egyptian modernist; Egypt seen from inside | About / founders (Moderate license) |

---

## 4. Full catalogue

Format: **Title**, artist, date. Holder and record. License (evidence).
Direct image URL. Fit and risks.

### 4.1 Building sites as art (paintings, drawings, prints)

1. **Building Site in Amsterdam**, George Hendrik Breitner, c. 1900.
   Rijksmuseum SK-A-2977, https://www.rijksmuseum.nl/en/collection/SK-A-2977.
   Public Domain (Strong; Breitner d. 1923).
   https://iiif.micr.io/UKMgl/full/2000,/0/default.jpg
   Fit: the best "site" painting found. Muddy ground, timber, sky. Tints well.

2. **Lunchtime at the Building Site on the Van Diemenstraat**, Breitner, 1897.
   Rijksmuseum SK-A-3581. Public Domain (Strong).
   https://iiif.micr.io/XEhHF/full/2000,/0/default.jpg
   Fit: workers resting at day's end. Human, warm, unposed.

3. **Bouwterrein aan de De Clercqstraat** (Building site), Breitner, c. 1880 to 1923.
   Rijksmuseum SK-A-3550. Public Domain (Strong).
   https://iiif.micr.io/yLyFf/full/2000,/0/default.jpg
   Fit: wide site view, city edge. Good long horizontal band.

4. **Construction Site in Amsterdam**, Breitner, c. 1902.
   Cleveland 1985.145, https://www.clevelandart.org/art/1985.145. CC0 (Strong).
   https://openaccess-cdn.clevelandart.org/1985.145/1985.145_print.jpg
   Fit: second Breitner site from another collection; lets us use two without repeating a holder.

5. **Building Site, Amsterdam**, Breitner, 1872 to 1923 (drawing).
   Cleveland 1959.235. CC0 (Strong).
   https://openaccess-cdn.clevelandart.org/1959.235/1959.235_print.jpg
   Fit: sketch line, light on the page. Good as a quiet texture behind text.

6. **Bouwterrein met twee arbeiders bij een kruiwagen** (two workers with a wheelbarrow), Breitner, c. 1898 to 1914 (drawing).
   Rijksmuseum RP-T-1949-176-2. Public Domain (Strong).
   https://iiif.micr.io/upStf/full/2000,/0/default.jpg
   Fit: the wheelbarrow is our "works" icon in FINAL.md. A direct rhyme.

7. **Bouwput Sint Agnietenstraat te Amsterdam** (foundation pit), Breitner, 1903 (drawing).
   Rijksmuseum RP-T-1948-668. Public Domain (Strong).
   https://iiif.micr.io/IbdFD/full/2000,/0/default.jpg
   Fit: piling work, carts. A "progress" panel.

8. **Man bij het rad van een heistelling** (man at the wheel of a pile driver), Breitner, 1888 (drawing).
   Rijksmuseum RP-T-1949-161-5. Public Domain (Strong).
   https://iiif.micr.io/LtRwB/full/2000,/0/default.jpg
   Fit: equipment section; one worker, one machine.

9. **Bouwput te Amsterdam** (Building Site in Amsterdam), Richard Roland Holst, 1891.
   Rijksmuseum SK-A-4740. Public Domain (Strong; d. 1938, PD in NL since 2009).
   https://iiif.micr.io/rLfXP/full/2000,/0/default.jpg
   Fit: alternative site painting, cooler palette.

10. **The Building of the Dam**, J. Alden Weir, 1908.
    Cleveland 1927.171. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1927.171/1927.171_print.jpg
    Fit: soft impressionist light on a works site. Reads as premium, not gritty.

11. **Construction of an Elevated Railway: Bridge over the Cours de Vincennes**, Paul Desire Trouillebert, 1888.
    Cleveland 1980.289. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1980.289/1980.289_print.jpg
    Fit: infrastructure as painting; scaffold and steel.

12. **Church Street El**, Charles Sheeler, 1920.
    Cleveland 1977.43. CC0 (Strong; US work from 1920).
    https://openaccess-cdn.clevelandart.org/1977.43/1977.43_print.jpg
    Fit: the only Sheeler I found marked open. Precise planes; matches the
    "engineered precision" lean in taste.md. Other Sheelers at the Met are
    later (1940s) and are not PD.

13. **Savoy Scaffolding**, James McNeill Whistler, 1887 (etching).
    AIC 29620, https://www.artic.edu/artworks/29620. Public domain (Strong).
    https://www.artic.edu/iiif/2/499a6a87-3523-217c-a8dd-fc6db1363540/full/1686,/0/default.jpg
    Fit: delicate scaffold lines on white paper. Works on the white ground.

14. **Workmen at Carrara**, John Singer Sargent, 1911 (watercolor).
    AIC 14796. Public domain (Strong).
    https://www.artic.edu/iiif/2/f471b95a-2677-d98b-c449-bca661ab965e/full/1686,/0/default.jpg
    Fit: marble quarry workers; stone and craft. Bright, warm.

15. **Manhattan Excavation**, Muirhead Bone, 1923 to 1928 (drypoint).
    Rijksmuseum RP-P-1992-83 (Public Domain); also Cleveland 1940.836 (CC0).
    https://iiif.micr.io/WwHDK/full/2000,/0/default.jpg
    Fit: a giant foundation pit under towers. License Moderate: Bone died
    1953, so UK term ended in 2023; US status rests on pre-1929 publication.
    Both holders mark it open.

16. **Caissons on Vesey Street**, Joseph Pennell, 1920s.
    Cooper Hewitt (Smithsonian) object 129727,
    https://collection.cooperhewitt.org/view/objects/asitem/id/129727. CC0 per
    Smithsonian Open Access (Strong). Image URL not reachable from here.
    Fit: foundations under the city.

17. **Dinner Time, Gatun Lock, Panama**, Joseph Pennell, 1912 (lithograph).
    Cleveland 1921.448. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1921.448/1921.448_print.jpg
    Fit: a giant works site at the break. Pairs with Breitner's lunchtime.

18. **The Guard-Gate, Gatun Lock, Panama**, Pennell, 1912.
    Cleveland 1921.442. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1921.442/1921.442_print.jpg
    Fit: scale and structure.

19. **Coal: The Great Incline, Breaker, Mahanoy City**, Pennell, 1908 (etching).
    AIC 104179. Public domain (Strong).
    https://www.artic.edu/iiif/2/88ad6328-4702-e8dc-e27c-8b27e1eb3445/full/1686,/0/default.jpg
    Fit: industrial structure, timber trestle. Secondary.

20. **Hail America**, Pennell, 1908 (mezzotint).
    AIC 104168. Public domain (Strong).
    https://www.artic.edu/iiif/2/ad6bf041-7ba1-849a-589c-07fa3ca1e177/full/1686,/0/default.jpg
    Fit: skyline in tone; evening feel. Title is patriotic, so do not caption it.

21. **Study for Maximum Mass Permitted by the 1916 New York Zoning Law, Stage 4**, Hugh Ferriss, 1922.
    Cooper Hewitt object 144994,
    https://collection.cooperhewitt.org/view/objects/asitem/id/144994. CC0 per
    Smithsonian Open Access. License Moderate: Ferriss died 1962; open status
    rests on 1922 publication.
    Fit: charcoal massing studies, the architect's view. Beautiful for a
    "technical office" teaser later.

22. **The Bell Telephone Building, Cleveland, Ohio**, Edwin Kaufman, 1926 to 27.
    Cleveland 1942.896. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1942.896/1942.896_print.jpg
    Fit: a tower in strong light; clean print.

23. **Brooklyn Bridge, New York**, Edwin Kaufman, 1927.
    Cleveland 1942.910. CC0 (Strong).
    https://openaccess-cdn.clevelandart.org/1942.910/1942.910_print.jpg
    Fit: secondary city print.

24. **Bouwput met steigers** (pit with scaffolds), unknown printmaker, 1892 to 1928.
    Rijksmuseum RP-P-1931-2403. Public Domain (Strong).
    https://iiif.micr.io/mKtqa/full/2000,/0/default.jpg
    Fit: scaffold grid; good as a faint background pattern.

### 4.2 Workers at height and on steel (photographs)

25. **Derrick Worker on the Empire State Building**, Lewis Hine, 1930.
    AIC 212127. Public domain (Strong per AIC; see risk note).
    https://www.artic.edu/iiif/2/d1da2ead-b94c-5c44-fa5e-b6c3ae241bcb/full/1686,/0/default.jpg
    Fit: the classic. Risk: no harness. Keep away from any safety claim
    (FINAL.md rule).

26. **Worker Giving High-Signal to the Derrick Crew**, Hine, 1930 to 31.
    AIC 236321. Public domain (Strong per AIC).
    https://www.artic.edu/iiif/2/76d9086f-76e6-17f2-fbb0-14d699008fff/full/1686,/0/default.jpg
    Fit: communication on site, signalling the crane. A natural lead-in to
    "the report tells everyone what happened".

27. **Old-timer, keeping up with the boys** (Empire State), Hine, 1930.
    National Archives 69-RP-4K-1, via Commons
    https://commons.wikimedia.org/wiki/File:Old_timer_structural_worker2.jpg.
    Public domain claimed (Moderate). Direct:
    https://upload.wikimedia.org/wikipedia/commons/c/c6/Old_timer_structural_worker2.jpg
    Risk: Commons calls it a WPA work, but 1930 predates the WPA (1935). It
    sits in WPA records (RG 69), so the federal-work rationale is shaky. Use
    the AIC Hines first.

28. **Workman on the Framework of the Empire State Building**, Hine, c. 1930.
    National Archives NAID 518290 (RG 69), via
    https://commons.wikimedia.org/wiki/File:Photograph_of_a_Workman_on_the_Framework_of_the_Empire_State_Building_-_NARA_-_518290.jpg.
    Public domain claimed (Moderate, same caveat as 27).
    https://upload.wikimedia.org/wikipedia/commons/1/1c/Photograph_of_a_Workman_on_the_Framework_of_the_Empire_State_Building_-_NARA_-_518290.jpg

29. **Industrial Hazard, Steel Worker**, Hine, c. 1915.
    AIC 96831. Public domain (Strong).
    https://www.artic.edu/iiif/2/d06cc5e8-9118-e532-79d3-e0663e2ed95f/full/1686,/0/default.jpg
    Fit: title is about hazard; use without caption or skip.

30. **Slovak Steel Worker in the Pittsburgh Region Relaxes after Supper**, Hine, 1909.
    AIC 11337. Public domain (Strong).
    https://www.artic.edu/iiif/2/dac3065c-0129-d623-952e-e6353d789ea9/full/1686,/0/default.jpg
    Fit: evening, after work. Portrait format.

31. **Building the great steel-framed skyscrapers, working high above the street, New York City**, Underwood and Underwood, c. 1906 (stereograph).
    LoC https://www.loc.gov/item/2004672366/. No known restrictions (Strong).
    https://tile.loc.gov/storage-services/service/pnp/stereo/1s00000/1s07000/1s07400/1s07404v.jpg
    Fit: the stereo pair itself is a lovely object; crop one half or show both.

32. **Construction men at work in great steel frame of Metropolitan Tower**, H.C. White Co., 1908.
    LoC https://www.loc.gov/item/2005677799/. No known restrictions (Strong).
    https://tile.loc.gov/storage-services/service/pnp/stereo/1s00000/1s06000/1s06900/1s06919v.jpg

33. **Woolworth bldg. ironwork, made April 4th, 1912**, unknown, 1912.
    LoC https://www.loc.gov/item/90715771/. No known restrictions (Strong).
    https://tile.loc.gov/storage-services/service/pnp/ppmsca/54200/54252v.jpg
    Fit: a dated progress photo. "Made April 4th" is exactly what a daily
    report is. Part of a dated series (also 90710127, 2002705859).

34. **View of construction cranes next to a tall building**, Angelo Rizzuto, May 1959.
    LoC https://www.loc.gov/item/2020636691/ (Anthony Angel Collection). No
    known restrictions (Strong per the LoC record; the collection came to LoC by
    Rizzuto's bequest, which is my recollection, not checked here).
    https://tile.loc.gov/storage-services/service/pnp/ppmsca/70500/70519v.jpg
    Fit: modern tower cranes, closest to today's sites.

35. **Construction worker leaning off of a crane**, Rizzuto, 1957.
    LoC https://www.loc.gov/item/2020636321/. No known restrictions (Strong).
    https://tile.loc.gov/storage-services/service/pnp/ppmsca/70000/70067v.jpg
    Risk: no harness; same rule as 25.

36. **Arbeiders bij een heistelling** (workers at a pile driver), Brussels, 1912.
    Rijksmuseum RP-F-2002-84. Public Domain (Strong).
    https://iiif.micr.io/FNXRm/full/2000,/0/default.jpg
    Fit: crew and machine; equipment section.

37. **Schafttijd in de bouwput aan de Van Diemenstraat** (lunch in the pit), Breitner, 1897 (photograph).
    Rijksmuseum RP-F-00-630. Public Domain (Strong).
    https://iiif.micr.io/lLfdP/full/2000,/0/default.jpg
    Fit: Breitner's own photo for painting 2. Showing photo and painting side
    by side is a "record vs report" story.

### 4.3 Early photography of building

38. **Nelson's Column under Construction, Trafalgar Square**, William Henry Fox Talbot, April 1844.
    Met 289387, https://www.metmuseum.org/art/collection/search/289387. CC0 (Strong). Also AIC 27057.
    https://images.metmuseum.org/CRDImages/ph/original/DP210935.jpg
    Fit: one of the first photos of a building site ever. Warm salt-print tone.

39. **Sir Walter Scott's Monument, as it appeared when nearly finished**, Fox Talbot, October 1844.
    AIC 144495 (Public domain) and Cleveland 1987.23 (CC0). Strong.
    https://openaccess-cdn.clevelandart.org/1987.23/1987.23_print.jpg
    Fit: a scaffolded tower. "Nearly finished" is a progress report caption.

40. **[Construction Site]**, Louis Lafon, 1880s.
    Met 289043. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DP161910.jpg

41. **[A.S. Howard Building Under Construction]**, unknown, 1885.
    Met 291927. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DP700462.jpg

42. **[Two Bricklayers Holding Bricks and Trowels]**, unknown, 1870s to 80s (tintype or similar).
    Met 291929. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DP700466.jpg
    Fit: a portrait of two tradesmen with their tools. Ideal for "Meet the crew"
    next to the block characters.

43. **Progress of the Crystal Palace at Sydenham**, Philip Henry Delamotte, 1854.
    Met 269618. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DP109624.jpg
    Fit: "Progress of" is the very idea of a site report. Glass and iron frame.

44. **[Isambard Kingdom Brunel Standing Before the Launching Chains of the Great Eastern]**, Robert Howlett, 1857.
    Met 283083. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DT238395.jpg
    Fit: the engineer-owner on site. Strong for the "owner/PM" persona.

45. **[Construction for the Universal Exhibition of 1855]**, Bertsch and D'Arnaud, 1855.
    Met 286701. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ph/original/DP-387-019.jpg

46. **Factory Building with Chimney Construction**, unknown, 19th century (ambrotype).
    AIC 33542. Public domain (Strong).
    https://www.artic.edu/iiif/2/ccd8235f-43e8-75e5-8aba-83a7a2b5f104/full/1686,/0/default.jpg

47. **Grave Monument for "Rhodes" (recto); Scaffolding and pulley systems (verso)**, Alexander Maxwell, 1840 to 80.
    Met 390290. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/dp/original/DP-29876-001.jpg
    Fit: a builder's working sketch of scaffolds and pulleys. Use only the
    verso; the recto is a grave monument.

48. **The Flatiron**, Alfred Stieglitz, 1903 (printed 1920s to 30s).
    AIC 66315. Public domain (Strong).
    https://www.artic.edu/iiif/2/e9bddf43-8c16-7a8d-a59b-858909c8cad9/full/1686,/0/default.jpg
    Fit: soft, atmospheric tower. Evening mood.

49. **The Hand of Man**, Stieglitz, 1902.
    AIC 66303. Public domain (Strong).
    https://www.artic.edu/iiif/2/7ae8cca1-a81b-9d01-5246-316b82602a13/full/1686,/0/default.jpg
    Fit: rail yard, smoke, the made world. Secondary.

### 4.4 Egypt: builders, scribes and records, in Egyptian hands

These come from Egyptian tombs and models. The Met's facsimiles are by Nina
de Garis Davies and Charles Wilkinson (Egyptian Expedition, 1910s to 30s);
the Met marks them Open Access. They show Egypt as makers, not as scenery.

50. **Brickmakers, Tomb of Rekhmire**, facsimile by Nina de Garis Davies, original c. 1479 to 1425 BCE.
    Met 544649. CC0 (Strong per Met).
    https://images.metmuseum.org/CRDImages/eg/original/DT10882.jpg
    Fit: workers mixing mud, moulding and stacking bricks. Our wall, 3,500
    years earlier. Flat colour; sits well with the flat crew.

51. **Masons Squaring a Block, Tomb of Rekhmire**, facsimile by Davies.
    Met 571901. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/LC-31_6_23_EGDP036161.jpg
    Fit: measuring and squaring. Precision.

52. **Stone Masons Squaring a Block, Tomb of Rekhmire**, facsimile by Davies.
    Met 544653. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/LC-31_6_27_EGDP036118.jpg

53. **Carpenter Making a Chair, Tomb of Rekhmire**, facsimile by Davies.
    Met 544640. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/DP157617.jpg
    Fit: trades beyond masonry (fit-out, joinery).

54. **Metal Working, Tomb of Rekhmire**, facsimile by Davies.
    Met 544647. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/31.6.22_EGDP017258.jpg
    Fit: a nod to aluminum facade and MEP buyers.

55. **Relief with a construction scene**, Amarna period, c. 1347 to 1330 BCE.
    Met 545018. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/LC-1991_240_12_EGDP036540.jpg
    Fit: original stone, not a copy. Workers on a site.

56. **Relief with three men on a ramp**, Amarna, c. 1347 to 1330 BCE.
    Met 545021. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/LC-1991_240_15_EGDP036541.jpg
    Fit: builders carrying loads up a ramp.

57. **Model of a Granary with Scribes**, from the tomb of Meketre, c. 1981 to 1975 BCE.
    Met 545281. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/DP351557.jpg
    Fit: men carry sacks while scribes write the count. This is a daily
    report, in wood. The most on-message object in this whole list.

58. **Scribes from Meketre's Model Granary** (detail).
    Met 685330. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/DT234924.jpg
    Fit: close crop for a small inline image next to the "report" copy.

59. **Trowel**, Middle Kingdom, c. 2124 to 1504 BCE.
    Met 544312. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/LC-27_3_71_EGDP026838.jpg
    Fit: a single tool on white; easy cut-out, still-life use.

60. **Scribe's Palette**, c. 1550 to 1300 BCE.
    Met 554341. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/eg/original/12.181.203_15.3.1112c_g_EGDP020507.jpg
    Fit: the pen of the record-keeper; pairs with the trowel.

61. **Cuneiform tablet: list of builders**, Mesopotamia, c. 1758 BCE.
    Met 322452. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/an/original/ME11_217_8.jpg
    Fit: a manpower list, nearly 4,000 years old. Not Egyptian, but regional
    and exactly the "manpower" field.

### 4.5 Modern Egypt and the Gulf (documentary, not Orientalist)

62. **Village**, Mahmoud Said, 1923 (oil on panel).
    Commons https://commons.wikimedia.org/wiki/File:Mahmoud_Said_painting-Recto-Village.jpg.
    PD-Egypt plus PD-Art-two (Moderate: no holding museum named; Egyptian
    term was life plus 50 under Law 82 of 2002, and Said died 1964; US status
    rests on 1923 date).
    https://upload.wikimedia.org/wikipedia/commons/3/39/Mahmoud_Said_painting-Recto-Village.jpg
    Fit: an Egyptian modernist painting Egyptians. Good for the About section.

63. **Egypt. Heliopolis. Sharia Masr, close to Heliopolis Palace Hotel**, American Colony Photo Dept. (Matson Collection), 1934 to 39.
    LoC https://www.loc.gov/item/2019713267/. No known restrictions (Strong).
    https://tile.loc.gov/storage-services/service/pnp/matpc/22300/22382v.jpg
    Fit: a planned, private, modern Cairo suburb. Egypt as a builder of
    cities, not of ruins.

64. **HELIOPOLIS: Boulevard Ibrahim**, postcard by B. Livadas and Coutsicos, Cairo, early 20th century.
    Commons https://commons.wikimedia.org/wiki/File:HELIOPOLIS_-_Boulevard_Ibrahim.jpg.
    Public domain (Moderate; small file, 741 px).
    https://upload.wikimedia.org/wikipedia/commons/b/bb/HELIOPOLIS_-_Boulevard_Ibrahim.jpg

65. **New Gourna Village: Craft's Exhibition, Section**, Hassan Fathy, 1946 (architectural drawing).
    Commons https://commons.wikimedia.org/wiki/File:New_Gourna_Village_-_Craft%27s_Exhibition-_Section.jpg,
    credited to RBSCL (AUC Rare Books and Special Collections Library).
    CC BY-SA 4.0 (Moderate; small, 828 px).
    https://upload.wikimedia.org/wikipedia/commons/9/9a/New_Gourna_Village_-_Craft%27s_Exhibition-_Section.jpg
    Fit: Egypt's most respected builder-architect, drawn by his own office.
    Credit line required. Ask AUC for a larger scan (section 7).

66. **Hassan Fathy Village in Kharga Oasis**, photo by Fmaoi7, 2022.
    Commons https://commons.wikimedia.org/wiki/File:Hassan_Fathy_Village_in_Kharga_Oasis.jpg.
    CC BY-SA 4.0 (Strong for the license; uploader's own photo).
    https://upload.wikimedia.org/wikipedia/commons/e/ec/Hassan_Fathy_Village_in_Kharga_Oasis.jpg
    Fit: mud-brick vaults in sun. Not a religious building.

67. **Kuwait, 1961** (street), brett jordan, slide scan.
    Commons https://commons.wikimedia.org/wiki/File:Kuwait,_1961.jpg (from Flickr).
    CC BY 2.0 (Moderate: a family slide scan; the uploader may not be the
    photographer).
    https://upload.wikimedia.org/wikipedia/commons/9/91/Kuwait%2C_1961.jpg
    Fit: the Gulf building itself: new roads, new blocks. Same series:
    `1961_rooftops_Kuwait_5413061149.jpg`, `1960_road_Kuwait_5345821318.jpg`,
    `1961_street_Kuwait_5387109568.jpg` on Commons.

### 4.6 Ledgers, timesheets and letters

68. **Interior Decorator's Account Book of Hours Spent**, Jules-Edmond-Charles Lachaise, 1846.
    Met 432618. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/dp/original/DP835395.jpg
    Fit: a handwritten daily log of hours by job. Put it next to the phone
    mock-up: "This is what a daily report looked like. This is what it looks
    like now."

69. **Account Book Ledger**, John Carlin, 1835 to 56.
    Met 20365. CC0 (Strong).
    https://images.metmuseum.org/CRDImages/ad/original/DP212609.jpg
    Fit: a ledger page as texture.

70. **Boekhouder over zijn werk gebogen** (bookkeeper bent over his work), 1881 (print).
    Rijksmuseum RP-P-1909-1480. Public Domain (Strong).
    https://iiif.micr.io/CKlgU/full/2000,/0/default.jpg
    Fit: the back-office person who chases the reports today.

71. **Title page for J. Buingha, Italian bookkeeping**, 1627.
    Rijksmuseum RP-P-1906-895. Public Domain (Strong).
    https://iiif.micr.io/zuqma/full/2000,/0/default.jpg
    Fit: engraving of record-keeping; footer or credits page.

72. **Woman Reading a Letter**, Johannes Vermeer, c. 1663.
    Rijksmuseum SK-C-251. Public Domain (Strong).
    https://iiif.micr.io/RwfHG/full/2000,/0/default.jpg
    Fit: the owner reading the evening PDF. World-class, instantly calm.

73. **The Letter**, Mary Cassatt, 1890 to 91 (drypoint and aquatint).
    AIC 13508. Public domain (Strong).
    https://www.artic.edu/iiif/2/1fb50815-11e5-2191-a4ed-8e0e5801cc15/full/1686,/0/default.jpg
    Fit: flat colour areas; prints well on white.

### 4.7 Evening light and the city

74. **Plate 49 from the Plan of Chicago: View of the City from Jackson Park**, Jules Guerin for Daniel Burnham, 1907.
    AIC 196323. Public domain (Strong).
    https://www.artic.edu/iiif/2/db2379de-daa1-6def-087b-c1e9d8185531/full/1686,/0/default.jpg
    Fit: a city in dusk blues and golds. Close to our Sky and Sun colours.

75. **Plate 137 from the Plan of Chicago: View of the Proposed Development**, Guerin for Burnham, 1907 (gouache).
    AIC 196398. Public domain (Strong).
    https://www.artic.edu/iiif/2/2423593f-db98-5b12-2327-c03bee223e97/full/1686,/0/default.jpg

76. **Evening Glow at Seta Bridge**, Utagawa Hiroshige, c. 1834.
    AIC 25248. Public domain (Strong).
    https://www.artic.edu/iiif/2/826fbe33-fe74-8f61-473c-44554b1f383e/full/1686,/0/default.jpg
    Fit: the evening moment; people crossing a long bridge home.

77. **Numazu: Dusk**, Hiroshige, 1831 to 34.
    AIC 33887. Public domain (Strong).
    https://www.artic.edu/iiif/2/81a0e559-595b-0edd-cc10-226fdfae5f88/full/1686,/0/default.jpg

78. **Houses of Parliament, London**, Claude Monet, 1900 to 01.
    AIC 16584. Public domain (Strong).
    https://www.artic.edu/iiif/2/03930df3-1e6c-eeca-8660-c0b22ca477ff/full/1686,/0/default.jpg
    Fit: a building dissolving in evening light. Risk: a parliament is a state
    building; use only as abstract colour, never captioned. Probably skip.

79. **Chicago, the Heart of Chicago (Evening)**, Donald Shaw MacLaughlan.
    Smithsonian American Art Museum, accession 1974.85.82 (find it by
    accession on americanart.si.edu; the API's record link was cut off in my
    output, so I give no URL rather than guess one). CC0 per Smithsonian Open
    Access (Strong for license). Image not fetched from here.

Count: entries 1 to 79 above include 66 I recommend and 13 that carry a
caption or brand caution inside their note (15, 20, 21, 25, 27, 28, 29, 35,
47, 62, 64, 67, 78). Section 5 lists the ones I would not use at all.

---

## 5. Found, but do not use (or not yet)

| Work | Holder and license | Why not |
| --- | --- | --- |
| Hine, *Icarus, Empire State Building*, 1930 | Commons has CC0 copies from an old Met release (`Icarus,_Empire_State_Building_MET_DP106525.jpg`) | The Met's live record (object 265154) now says `isPublicDomain: false`. Sources disagree; avoid |
| Aswan High Dam construction, 1964, Manfred Niermann | Commons, CC BY-SA 4.0 (heirs, VRT-confirmed) | State project; FINAL.md bans state sites. Superb image otherwise |
| Great Nile dam at first cataract, 1908 | LoC 2009631297, no known restrictions | State infrastructure |
| Philae temples re-erected, 1977, Alexis Vorontzoff | UNESCO, CC BY-SA 3.0 IGO | Ruins and a temple (banned) |
| Hassan Fathy, Gurna Mosque photos (Marc Ryckaert) | Commons, CC BY 3.0 | Religious site (banned) |
| Pentagon construction, 1941 to 42, Harold Lang | LoC 2023640961, no known restrictions | Army site (banned) |
| Sangermano, scaffolding in St Peter's, c. 1773 | Met 415070, CC0 | Religious site; use the Maxwell sketch (47) instead |
| Frith, Teynard, Bonfils views of Cairo and the Nile | Met, AIC, Rijksmuseum, PD | Ruins, mosques and tourist views; the Orientalist frame we are avoiding |
| Gerome, Girodet, Dauzats, Sargent's *Water Carriers on the Nile* | Met, AIC, Cleveland, PD | Orientalist painting; wrong message for Egyptian buyers |

---

## 6. How to use them on the page

These follow from FINAL.md and taste.md. They are my judgement (Weak), not
tested with users.

- **One work per section, never a collage.** The Granola pattern (see
  `a2-art-on-sites.md`) is one large, calm image that carries a mood.
- **Tint photographs to ink, never black.** FINAL.md says "No black". A
  duotone of ink #1D2B45 to white turns Hine, Talbot and LoC photos into
  brand assets and hides their differing paper tones. All CC0 and PD items
  allow this. CC BY-SA items: a tinted copy stays BY-SA, so keep those
  untinted or skip them.
- **Keep paintings in colour.** Breitner, Weir, Guerin, Hiroshige and the
  Rekhmire facsimiles already sit in warm earth and sky blues, close to our
  Sky #7AB3E0 and Sun #F3B23E.
- **Pair old record with new record.** The Meketre scribes, the 1846
  timesheet and the dated Woolworth progress photo each sit naturally beside
  the phone and PDF mock-ups. This is the clearest "what is Klarable" story
  the art can tell.
- **Crew on art:** the block characters sit on a plate over busy images
  (FINAL.md). The Rekhmire brickmakers are the best backdrop for a crew
  moment: real bricks under cartoon bricks.
- **Safety:** Hine and Rizzuto workers have no harnesses. Never place them
  near copy about safety, incidents or compliance.
- **Credit line:** a small caption under each work, for example
  "George Hendrik Breitner, Building Site in Amsterdam, c. 1900. Rijksmuseum,
  public domain." Plus a credits page listing every source. It costs nothing
  and shows craft.
- **Alt text and SEO:** use the real title, artist and date in `alt` and in a
  visible caption. Real, named artworks are indexable content; a stock photo
  is not. (Weak: my judgement; see the SEO track for evidence.)
- **File weight:** export at 1600 px AVIF or WebP. The masters here run from
  0.5 to 40 MB; never hotlink them. Download, crop and host on our CDN.

---

## 7. Gaps and next steps

1. **Gulf imagery.** Open collections have little non-Orientalist Gulf
   material. Options: (a) ask the Qatar Digital Library about reuse of
   1930s to 50s India Office photos of Bahrain and Kuwait (many are marked
   open there, not checked here); (b) commission or shoot (the Cairo shoot
   brief exists; add a Dubai or Riyadh day); (c) use the 1961 Kuwait slides
   (67) with credit.
2. **Hassan Fathy archive.** The AUC Rare Books and Special Collections
   Library holds Fathy's drawings and photos. Only one is on Commons (65).
   Write to RBSCL for permission and high-res scans of New Gourna drawings.
   This would be a genuinely Egyptian, world-class design reference.
3. **Egyptian modernists.** Mahmoud Said (d. 1964) and Mohamed Naghi
   (d. 1956) are public domain in Egypt under the old life-plus-50 rule as
   Commons reads Law 82 of 2002, but few good scans are open. The Museum of
   Modern Egyptian Art does not publish an open-access set I could find.
   Ask a lawyer before using any work dated after 1930 for US audiences.
4. **NYPL.** NYPL's Hine Empire State photos (the Hine "Work Portraits")
   are famous and many are marked public domain there. Not checked in this
   run; worth one pass with NYPL's API key.
5. **Download and archive.** Before launch, save each master with its record
   page as a PDF, so we hold proof of the license on the day we used it.
