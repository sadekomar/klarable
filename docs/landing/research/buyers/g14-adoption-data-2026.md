# G14: Adoption data, Egypt and the Gulf (construction tech, digital, WhatsApp, contractor counts)

Track: g4, u1, u2 and c4 hit blocked or missing primary data. This track
goes back to the primary reports, verifies what can be verified, rates it,
says what the page may quote, and sizes how many private contractors fit
Klarable's buyer.

Date: 4 Dec 2026. Read first: `g4-egypt-whatsapp-digital.md`,
`u1-egypt-market.md`. This file adds to them; it does not repeat them.

## 0. How this was researched, and its limits

- **The shared web search budget was already used up when this track
  started.** The one WebSearch call returned "budget used up (200 per turn,
  shared by every agent)". I did not route around that: no search engines
  through curl, no third-party readers or archives.
- So every source below was reached by **direct URL** (WebFetch or curl):
  pages I knew, links found inside those pages, and DOI lookups on
  scholarly metadata services (PubMed Central ID converter, Semantic
  Scholar, Crossref, OpenAlex) by exact DOI only, never by free-text search.
- Reached and read in full or in large part: PlanRadar's three 2025 and 2026
  survey reports (PDFs), the Arab Barometer Wave IX Egypt report (PDF, Sept
  2025 fieldwork), the World Bank Enterprise Survey Egypt 2020 profile (PDF,
  full indicator table), Marzouk and El-Rasas 2014 (full text on PubMed
  Central), ILOSTAT and World Bank APIs, Autodesk's 2025 State of Design and
  Make press release, Procore's press list and its Future State of
  Construction release, GSMA Intelligence report pages, Deloitte's 2027 E&C
  outlook.
- Abstracts only (via OpenAlex or Semantic Scholar by DOI): Abd El-Razek et
  al. 2008 (ASCE), Aziz 2013 (Alexandria Engineering Journal), Alshafei et
  al. 2025 (ASCE, the Egyptian digital construction paper), Faridi and
  El-Sayegh 2006 (UAE).
- **Blocked or dead this session**: autodesk.com (403 on every State of
  Design and Make page), gsma.com (403), mckinsey.com (connection refused),
  mcit.gov.eg ("Request Rejected"), tra.gov.eg (JavaScript shell, no
  statistics pages reachable), capmas.gov.eg and every efcbc domain (no
  connection), sciencedirect.com and ascelibrary.org (403), itu.int DataHub
  (403), pwc.com (403), jbknowledge.com (no ConTech report page; 404).
- So four of the named targets are **still not covered**: Autodesk State of
  Design and Make 2026 (or "2027", see 2.3), JBKnowledge ConTech, MCIT/NTRA
  indicators, and the contractors' federation (EFCBC) counts. Section 3 says
  what each would add and how to get it without the web.

Ratings, same scale as g4:

- **A**: official statistics or a large probability sample, method public,
  recent.
- **B**: strong method but dated, or peer-reviewed with a small or
  convenience sample.
- **C**: vendor or sponsored survey, online panel, method partly hidden.
- **D**: method unknown or untraceable.

## 1. Bottom line

1. **The page should quote no market statistic.** Nothing found is both
   recent, about Klarable's buyer, and from a neutral source. That confirms
   g4's rule. Section 4 lists the few figures that may appear in a sourced
   long-form guide, with year and source.
2. **The newest probability survey of Egypt (Arab Barometer, Sept 2025,
   n=1,225) ranks Facebook first and WhatsApp second, and says about a third
   of adult Egyptians do not use the internet at all.** Three "official"
   internet figures disagree: ITU 74.6% (2024), DataReportal 82.7% (Oct 2025),
   Arab Barometer about two thirds of adult citizens (Sept 2025). Klarable's
   buyers (engineers and owners) sit in the online two thirds; the gap matters
   for foremen and labour, not for the person who buys.
3. **No post-2019 primary figure for WhatsApp use in Egypt exists that I
   could reach.** Arab Barometer 2025 gives the order (Facebook, WhatsApp,
   YouTube, TikTok) but the percentages sit in chart images. For KSA and UAE,
   the only recent primary source is Meta and Kantar 2026 (consumer, pooled).
4. **Gulf construction tech data now exists, but only from vendors.**
   PlanRadar's January 2026 survey (1,728 professionals, 14 countries, KSA and
   UAE included and broken out) is the most useful: nearly 8 in 10
   respondents say at least half of their documentation lives in email
   threads, text messages, phone calls and verbal instructions; only 5% say
   they never have to reconstruct project history for a dispute or claim; 50%
   of UAE respondents say a quarter or more of their projects ran over budget.
   Rating C: a documentation vendor surveying an audience it chose.
5. **Egypt-specific construction tech adoption: one recent peer-reviewed
   pilot.** Alshafei et al. (ASCE, published Sept 2025, n=228): Egyptian
   professionals are aware of digital construction tools, but use stays low
   because of cost, training and a shortage of skilled staff. Rating B minus
   (pilot, sample method not in abstract).
6. **Every Egyptian delay study agrees on one thing: money.** Abd El-Razek et
   al. 2008 (ASCE, 518 citations) name "financing by contractor during
   construction" and "delays in contractor's payment by owner" as the top two
   causes. Marzouk and El-Rasas 2014 (full text read) rank owner payment
   delay first on their importance index (58.54%), with "lack of
   communication between the parties" also on the list. This is the strongest
   neutral support for the pitch "records that get you paid".
7. **How many private contractors fit Klarable: unknown, and still blocked.**
   The federation's grade counts were not reachable. What is verified:
   4.04 million people work in Egyptian construction (ILO, 2024), and the
   formal private housing slice is small (76,211 units in 2023/24, from u1).
   My working model (section 5) puts the Egypt buyer pool in the **low
   thousands of firms**, labelled as a hypothesis. That is more than enough
   for year one (tens of customers), so the missing number changes the deck,
   not the page.

## 2. Verified figures

Each row: what it says, where, when, sample, rating, and whether the page may
use it ("Page" = landing page; "Guide" = a sourced long-form article; "Deck"
= investor or sales deck with source on the slide; "Internal" = strategy
only).

### 2.1 Egypt and Gulf digital baseline

| Figure | Source | Date | Sample | Rating | Use |
| --- | --- | --- | --- | --- | --- |
| Egypt: individuals using the internet 74.6% of population | ITU via World Bank API, indicator IT.NET.USER.ZS: https://api.worldbank.org/v2/country/EGY/indicator/IT.NET.USER.ZS?format=json&mrnev=1 | 2024 | ITU official estimate | A | Internal, Guide |
| KSA and UAE: internet users 100% | same API, SAU and ARE | 2024 | ITU | A | Internal |
| Mobile subscriptions per 100 people: Egypt 97.1, KSA 159.5, UAE 203.2 | World Bank API, IT.CEL.SETS.P2 | 2024 | ITU | A | Internal |
| Egypt internet users 98.2M, 82.7% | DataReportal Digital 2026 Egypt (from g4): https://datareportal.com/reports/digital-2026-egypt | Oct 2025 data | Kepios, modelled | A minus | Internal, Guide |
| "2/3 of Egyptians report at least sporadic usage of the internet, with just shy of 60 percent reporting that they go online once a day or more." About a third do not use it, "down from 43 percent in 2022" | Arab Barometer Wave IX, Egypt report: https://www.arabbarometer.org/wp-content/uploads/Arab-Barometer-Wave-9-Egypt-Public-Opinion-Report-En-.pdf | Fieldwork 11 to 25 Sept 2025; published 24 June 2026 | 1,225 citizens, face to face, multistage clustered random sample, margin plus or minus 3 points | A | Internal, Guide |
| Platforms "most commonly reported are Facebook, followed by WhatsApp, YouTube, and TikTok" | same | same | same (base: those online) | A for rank order; no percentages in text | Internal |
| Main news source: TV 45%, social media 43% | same | same | same | A | Internal |
| MENA: "308 million people are connected to the mobile internet"; about 67% of users on 4G | GSMA Intelligence, The Mobile Economy MENA 2025: https://www.gsmaintelligence.com/research/the-mobile-economy-middle-east-and-north-africa-2025 | Nov 2025 | GSMA model; full report behind sign-in | B | Internal |
| MENA: mobile generated USD 380bn, 5.8% of GDP, 2.2M jobs (2025) | GSMA, Mobile Economy MENA 2026: https://www.gsmaintelligence.com/research/the-mobile-economy-middle-east-and-north-africa-2026 | Nov 2026 | GSMA model | B | Internal |

What it means:

- **Why the three internet figures differ.** ITU counts individuals using the
  internet in the last three months (official method). DataReportal blends
  several sources and counts all ages. Arab Barometer asks adult citizens
  face to face, and catches people who share a family phone or barely use it.
  None is wrong. For planning, use "about two thirds to four fifths of
  Egyptians are online", and note that Klarable's buyer (owner, PM, site
  engineer) is in the online, educated, daily-use group.
- **The foreman may be in the offline third.** Arab Barometer says internet
  use falls with age and education. This backs the product rule that the
  foreman's part must work with almost no typing, and that the site engineer
  (not the foreman) is the main user. It does not change the landing page,
  which speaks to the owner.
- GSMA's per-country smartphone and usage-gap figures for Egypt are in the
  locked PDF. Not reached.

### 2.2 WhatsApp and business messaging after 2019

| Figure | Source | Date | Sample | Rating | Use |
| --- | --- | --- | --- | --- | --- |
| Egypt rank order: Facebook first, WhatsApp second | Arab Barometer IX (above) | Sept 2025 | 1,225, probability | A (rank only) | Internal |
| 73.3% of consumers prefer messaging a business; 79.3% want proof of legitimacy first | Meta and Kantar 2026 (from g4): https://whatsappbusiness.com/resources/resource-library/state-of-business-messaging/ | Apr and Sept 2025 | 11,056 online adults, 22 markets incl. KSA and UAE, not Egypt, no country split | B global; not usable for Egypt or B2B | Internal |
| "At least half" of documentation lives in "email threads, text messages, phone calls" or verbal instructions, for nearly 8 in 10 | PlanRadar 2026 (2.3) | Jan 2026 | 1,728 incl. KSA, UAE | C | Internal, Guide with source |
| 43% of Egyptian group messagers are in a co-worker group (all apps) | NUQ 2019 (from g4) | 2019 | 1,007 Egypt, probability | B (dated) | Internal |

What it means:

- **The newest neutral data says WhatsApp is near the top in Egypt, not
  alone at the top.** Facebook still leads for the general public. For an
  owner and his engineers talking about sites, WhatsApp being the work tool
  is still Klarable's own knowledge, not a measured fact. g4's guidance
  stands: WhatsApp first in the chooser on phones, email equal on desktop,
  log the channel each lead picks.
- **PlanRadar's "8 in 10" is the closest thing to a measured version of
  Klarable's enemy ("the record disappears into the scroll").** It is about
  email, text and calls in Europe, the Gulf and Asia Pacific, not WhatsApp in
  Egypt. Use it as reassurance that the problem is general, not as a page
  stat.
- The NTRA "34.8 million" figure, the Saudi Gazette "94%" figure and the
  "52 million" and "90%" Egypt figures from earlier tracks remain
  **untraceable (D)**. Do not repeat them anywhere.

### 2.3 Construction tech adoption: global and Gulf

**S1. PlanRadar, "Managing Project Changes in the Age of AI".** Rating **C**.

- Page: https://www.planradar.com/industry-report/managing-project-changes-in-the-age-of-ai/
- PDF: https://planradar-website.s3.amazonaws.com/production/uploads/2026/06/Survey-Report-Managing-Project-Changes-in-the-Age-of-AI_eng.pdf
- Method: 37-question online survey, January 2026, 1,728 "qualified"
  respondents accountable for on-time, on-budget delivery, 14 countries
  including **Saudi Arabia (SA) and UAE (AE)**. Roles: PM/consultancy 23%,
  general contractors 23%, specialty contractors 15%. 29% mainly on site, 50%
  split, 21% office. Recruitment method and per-country n not stated. KSA
  and UAE are not flagged "small sample (n < 20)", so each has at least 20.
- Findings (exact):
  - "Nearly 8 in 10 respondents report that at least half of their
    documentation lives across unconsolidated communication channels (email
    threads, text messages, phone calls)".
  - "Only 5 % of respondents say they never need to reconstruct project
    history for disputes or claims".
  - Respondents who can easily locate documentation are "twice as likely to
    feel confident demonstrating which party was responsible for delays and
    cost impacts" (70% vs 35% in the chart).
  - "More than a third of respondents fail to recover most additional
    change-related costs".
  - "Nearly half of respondents spend 11 or more hours per week on
    administrative tasks".
  - "More than half of respondents have already adopted a central digital
    tool to track mid-project changes"; non-adopters are "1.3 times more
    likely to experience month-long project delays and 1.7 times more likely
    to report difficulty locating documentation when preparing for claims".
  - Share of respondents with 25% or more of projects over budget (last two
    years): **UAE 50%**, global 38%, **Saudi Arabia 28%**. Share saying
    mid-project changes cause overruns in many or most projects: UAE 60%,
    Saudi Arabia 64%, global 65%.
- Limits: vendor survey, online, sample likely drawn from PlanRadar's own
  audience (who already care about documentation), "more than half use a
  central tool" is surely higher than the market. Correlations ("2x more
  confident") are not causes.

**S2. PlanRadar, "Global Construction AI Confidence Index".** Rating **C**.

- Page: https://www.planradar.com/industry-report/global-construction-ai-confidence/
- PDF: https://planradar-website.s3.amazonaws.com/production/uploads/2026/11/GlobalConstructionAIConfidenceReport2026_English.pdf
  (GCC edition, same data: https://planradar-website.s3.amazonaws.com/production/uploads/2026/11/CREAT-4745_AIConfidenceReport_eng_gcc_1126.pdf)
- Method: 20-question online survey, September to October 2026, 2,330
  construction professionals, 20 markets; **GCC (Saudi Arabia, UAE, Qatar,
  Kuwait, Bahrain, Oman) reported as one market**; markets under 25
  respondents not shown. Egypt is not a reported market.
- Findings:
  - Global index +35 (scale minus 100 to plus 100). **GCC +49, the most
    confident market**; GCC "AI decides" +43, "around twice the global
    figure".
  - "Only one in five respondents (19%) have built AI into how the work
    runs"; 54% prompt AI only; 27% do not use AI yet.
  - Top tasks people trust AI with: weekly subcontractor performance report
    +58; generating an inspection report from site data +55; **"Compiling
    the paper trail: pulling together the correspondence, site diaries, and
    instructions related to a delay into a single chronological record" +54**.
  - GCC respondents name the fewest reasons for low confidence (trust in AI
    output 59% vs 70% global).
- Use: Internal. It says Gulf buyers are open to AI that prepares reports and
  assembles records. That supports a later "AI writes the daily report from
  the engineer's notes" feature for the Gulf. Not for the page.

**S3. PlanRadar, "Construction QA/QC Impact Report".** Rating **C**.

- Page: https://www.planradar.com/industry-report/construction-qa-qc-impact-report/
- PDF: https://planradar-website.s3.amazonaws.com/production/uploads/2025/11/PlanRadar_Ebook_QAQC_Impact_Report_2025-2.pdf
- Method: 22-question online survey, August to September 2025, 811 QA/QC
  practitioners, 13 countries including **Saudi Arabia, UAE and Morocco**. No
  country split in the public report.
- Findings: early in a project, "67 % [are] using paper or generic software"
  (61% a mix of SharePoint, Excel, mobile photos and paper; 8% paper only);
  only 17% start on one site-based platform; 77% report inconsistent QA/QC
  documentation.
- Use: Internal. "Excel, phone photos and paper" is the norm even in a
  vendor's own audience.

**S4. Procore, "Future State of Construction" report.** Rating **C**.

- https://www.procore.com/press/future-state-of-construction-report
- 7 April 2025. "Over 1,200 construction decision-makers" in eight
  countries including **Saudi Arabia and the UAE**. No country split in the
  release.
- "18% of project time is lost searching for data, and 28% is lost to
  rework"; 55% expect automation to disrupt the industry within five years.
- Procore's press list has **no MENA-specific research release**. Its MENA
  items are an office opening in Dubai (26 Sept 2022) and the Mubadala
  partnership. "Procore MENA research" does not exist in public form.
- Use: Internal. Do not quote "18% of time searching for data" anywhere: the
  release does not say how it was measured.

**S5. Autodesk, 2025 State of Design and Make.** Rating **C**.

- https://adsknews.autodesk.com/en/news/2025-state-of-design-and-make/
- 16 April 2025, third edition, 5,594 leaders across AECO, manufacturing and
  media, three regions; **no construction-only and no Middle East figures in
  the release**. Countries and fieldwork dates not stated.
- 69% say AI will enhance their industry (down 12 points); 65% trust AI in
  their field (down 11); 58% say lack of skilled talent is a barrier (up 15);
  48% lack resources to design training (up 10).
- **2026 edition**: not found. Autodesk's AU 2026 page links to
  "state-of-design-and-make-2027" (https://www.autodesk.com/design-make/research/state-of-design-and-make-2027),
  which suggests the next edition carries the 2027 name. That page and every
  autodesk.com research page returned 403. g4 mentions Nov 2026 Middle East
  coverage via Channel Post MEA; that site timed out. **Not verified.**
- Use: Internal only. The training-resources figure fits the Egypt evidence
  (World Bank: 7.9% of Egyptian firms offer formal training).

**S6. Deloitte, 2027 Engineering and Construction Industry Outlook.**
Rating **C** for Klarable (US only).

- https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html
- 17 Nov 2026. US contractors: "61% of firms reported either using AI or
  planning to increase AI investments", up from 44% (citing Sage/AGC).
  No Middle East content. Deloitte's GCC Powers of Construction page was not
  found at any URL tried.

**S7. Alshafei, Shaqour, Azzam, Almashhour, "Utilization and Recognition of
Digital Construction Technologies in the Egyptian Construction Sector",
ASCE Journal of Structural Design and Construction Practice, 31(1).**
Rating **B minus**.

- DOI: https://doi.org/10.1061/JSDCCC.SCENG-1866 (published online
  27 Sept 2025; issue Feb 2026). Abstract via OpenAlex:
  https://api.openalex.org/works/doi:10.1061/jsdccc.sceng-1866
- "The study surveyed 228 professionals." It is a "pilot study".
- "the construction industry in Egypt depends on less advanced technologies
  because of barriers to adopting advanced technologies such as training and
  cost. Egyptian professionals are aware of digital construction
  technologies; however, their practical adoption is hindered by various
  challenges, including high costs and a shortage of skilled personnel."
- Limits: sample method and percentages not in the abstract; full text
  blocked (403).
- Use: Internal, and Guide with citation. It is the only recent,
  peer-reviewed, Egypt-specific adoption source.

**JBKnowledge ConTech Report.** Not reached. jbknowledge.com has no ConTech
page (404) and the homepage does not mention it. I believe the series ended
around 2021 and was US-centred; treat as **not current, not regional**.

### 2.4 Egyptian (and Gulf) delay and documentation studies

**S8. Marzouk and El-Rasas, "Analyzing delay causes in Egyptian construction
projects", Journal of Advanced Research 5(1):49 to 55 (2014).** Rating **B
minus** (peer-reviewed, full text read, but 33 respondents).

- Full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/ (DOI
  10.1016/j.jare.2012.11.005)
- Sample: 33 experts, 11 owners, 11 consultants, 11 contractors; 43 causes in
  7 groups; Frequency, Severity and Importance indices; Kruskal-Wallis tests;
  a 16-building residential case study in 6th of October City.
- Top by frequency: award type (lowest bidder) 68.94%, ineffective planning
  and scheduling 68.94%, owner variation orders 66.67%, late owner approval of
  design documents 65.15%, **owner delay in paying for completed work
  64.39%**, poor site management 64.39%, low labour productivity 64.39%,
  **contractor financing difficulties 63.64%**.
- **Top cause by importance index: owner payment delay for completed work,
  58.54%.**
- Listed causes include "Lack of communication between the parties". The
  recommendations include "a monitoring and periodical reporting" and
  "periodically providing a narrative explanation of causes of any
  experienced delay".
- Abstract: "Construction delays are common problems in civil engineering
  projects in Egypt. These problems occur frequently during project
  life-time leading to disputes and litigation."

**S9. Abd El-Razek, Bassioni, Mobarak, "Causes of Delay in Building
Construction Projects in Egypt", ASCE Journal of Construction Engineering
and Management 134(11):831 to 841 (Nov 2008).** Rating **B** (peer-reviewed,
518 citations; abstract only; old).

- DOI: https://doi.org/10.1061/(ASCE)0733-9364(2008)134:11(831)
- Abstract: "the most important causes are: financing by contractor during
  construction, delays in contractor's payment by owner, design changes by
  owner or his agent during construction, partial payments during
  construction, and nonutilization of professional construction/contractual
  management. The contractor and owner were found to have opposing views,
  mostly blaming one another for delays".

**S10. Aziz, "Ranking of delay factors in construction projects after
Egyptian revolution", Alexandria Engineering Journal 52(3):387 to 406
(2013).** Rating **B** (peer-reviewed, 240 citations, open access but
ScienceDirect blocked; abstract only).

- DOI: https://doi.org/10.1016/j.aej.2013.03.002 ; abstract via Semantic
  Scholar.
- 99 delay factors in 9 categories, Relative Importance Index, experts from
  "private, public, and local general construction firms", focus on the
  period after 25 Jan 2011. **The ranked factors are in the full text, which I
  could not open.** Do not cite a ranking from it.

**S11. Faridi and El-Sayegh, "Significant factors causing delay in the UAE
construction industry", Construction Management and Economics 24(11)
(2006).** Rating **B** (peer-reviewed, 760 citations, old).

- DOI: https://doi.org/10.1080/01446190600827033
- "50% of the construction projects in UAE encounter delays and are not
  completed on time." Top causes: "Approval of drawings, inadequate early
  planning and slowness of the owners' decision-making process".

What the studies add up to:

- **Owner payment delay and contractor cash flow are the top delay causes in
  Egypt in both peer-reviewed studies I could read.** They are 2008 and 2014,
  so treat as structural, not current. u1's Carnegie evidence (late state
  payments to private subcontractors) and the 2023 to 2026 inflation make
  the same pain sharper today.
- **Owner and contractor blame each other** (Abd El-Razek). A neutral, dated,
  signed daily record is what settles that argument. This is the
  peer-reviewed form of insight 3 in `brand/discovery/insights.md`.
- No study measures how daily reports are produced in Egypt. That gap is
  unchanged from u1 and g4. It is Klarable's to fill with interviews.

### 2.5 Firm-level and workforce data, Egypt

| Figure | Source | Date | Sample | Rating | Use |
| --- | --- | --- | --- | --- | --- |
| Construction employment: **4.04 million** (4,042.2 thousand) of 32.68 million employed, 12.4% | ILOSTAT API, EMP_TEMP_SEX_ECO_NB_A, ISIC Rev.4 section F: https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_NB_A&ref_area=EGY&sex=SEX_T&format=.csv | 2024 (series break flagged) | Egypt labour force survey (CAPMAS) | A | Internal, Deck |
| Construction employment trend: 2.69M (2010), 3.57M (2019), 4.11M (2023), 4.04M (2024) | same | 2010 to 2024 | same | A | Internal |
| UAE construction employment 1.83M of 10.43M (2025) | same API, ARE | 2025 | LFS | A | Internal |
| Egyptian firms offering formal training 7.9% (MENA 22.4%) | World Bank Enterprise Survey Egypt 2020: https://www.enterprisesurveys.org/content/dam/enterprisesurveys/documents/country/Egypt-2020.pdf | Dec 2019 to Apr 2020 | 3,075 formal firms (5+ staff), 190 in construction | A method, all sectors | Internal |
| Firms that introduced a process innovation 0.4% (MENA 18.1%) | same | same | same | A, all sectors | Internal |
| Investment financed internally 90.7%; firms with a bank loan 4.4% (MENA 26.5%) | same | same | same | A, all sectors | Internal |
| Firms competing against informal firms 39.1% | same | same | same | A, all sectors | Internal |
| Days to obtain a construction-related permit 65.1 | same | same | same | A | Internal |
| Firm size bands used: small 5 to 19, medium 20 to 99, large 100+; average firm 24.8 workers | same | same | same | A | Internal |

What it means:

- **Egyptian firms fund themselves and rarely borrow** (90.7% of investment
  from internal funds, 4.4% have a bank loan). Software is paid from cash
  flow, by the owner, in a high-inflation pound. That supports simple,
  monthly, low-commitment pricing and a free pilot over an annual contract.
  It is also why "get paid faster" lands harder than "save time".
- **Firms rarely train staff and rarely change process** (7.9%, 0.4%). A tool
  that needs training will stall. The page should promise "your engineer
  learns it in one site visit" only once that is true, and the product
  should need no training at all.
- **Construction's share of jobs grew 50% from 2010 to 2024.** A large,
  growing workforce, most of it informal labour. The buyer is a small slice
  of it (section 5).

## 3. Targets not reached, and how to close them without the web

| Target | Status | What it would add | How to get it |
| --- | --- | --- | --- |
| Contractors' federation (EFCBC) counts by grade (Law 104 of 1992) | Every domain unreachable | The real buyer pool, in firms | Mohammed Shoukry asks the federation or a member for the latest registry count by grade (1 to 7) and governorate; or the federation's annual report (Arabic). One phone call beats any search. |
| CAPMAS economic census, construction establishments by size | capmas.gov.eg unreachable | Number of formal construction establishments by employee band | CAPMAS publication "Economic Census 2017/18" or the next round; a contact at IDSC (idsc.gov.eg loads, no data links) |
| MCIT "ICT Indicators in Brief"; NTRA market indicators | Rejected / JavaScript only | Official mobile internet and smartphone figures | Open in a normal browser in Egypt; both sites block automated access |
| GSMA Mobile Economy MENA 2025 and 2026 PDFs | Behind free sign-in | Egypt smartphone adoption, usage gap | A founder registers (free) and downloads |
| Autodesk State of Design and Make 2026 ("2027") and any Middle East cut | autodesk.com 403 | Gulf construction AI and digital maturity, if broken out | Download in a browser; check for a Middle East or AECO spotlight |
| JBKnowledge ConTech Report | No page | Little: US and dated | Drop from the list |
| Aziz 2013 full ranking | ScienceDirect 403 | Post-2011 Egyptian ranking | Open access: download the PDF in a browser |
| Alshafei et al. 2025 full text | ASCE 403 | Egyptian adoption percentages by tool | Ask the authors (Egyptian universities) or a library login |
| NUQ 2019 per-country WhatsApp figures | Interactive tool only | Egypt WhatsApp share 2019 | Use the tool in a browser; low value now that Arab Barometer 2025 exists |
| Arab Barometer IX platform percentages | Chart images in the PDF | Egypt WhatsApp share, 2025, probability sample | Read the charts on pages 22 to 23 by eye, or use Arab Barometer's online data analysis tool |
| Saudi Contractors Authority classified contractor count | Cloudflare (u2, k4) | Gulf buyer pool | Browser |

The single most valuable item is the **Arab Barometer IX chart** (a 2025
probability-sample WhatsApp percentage for Egypt). The second is the
**federation's grade counts**. Both take a person ten minutes in a browser.

## 4. What the page may quote, and what only informs strategy

**Landing page: quote nothing.** No figure found is recent, about Klarable's
buyer and neutral at once. The page states the buyer's day in Klarable's own
words, as an observation. Every row below is "No" for the landing page.

| Figure | Guide (sourced long-form) | Deck | Internal | Why |
| --- | --- | --- | --- | --- |
| Egyptian delay studies: owner payment delay and contractor finance are top causes (Abd El-Razek 2008; Marzouk and El-Rasas 2014) | **Yes**, with authors, journal, year | Yes | Yes | Peer-reviewed, neutral, exactly on the "records get you paid" point. Say the year. |
| "Owner and contractor mostly blame one another for delays" (Abd El-Razek 2008) | **Yes**, quoted | Yes | Yes | Supports the "neutral record" argument |
| Alshafei et al. 2025: aware of digital tools, low use, cost and skills barriers (n=228) | **Yes**, as "a 2025 survey of 228 Egyptian professionals" | Yes | Yes | Only recent peer-reviewed Egypt source |
| PlanRadar: nearly 8 in 10 keep at least half their documentation in email, text and calls; only 5% never reconstruct history | Yes, named as "a 2026 PlanRadar survey of 1,728 professionals" | Yes | Yes | Vendor and competitor data; quoting a competitor's survey on the homepage sends readers to them |
| PlanRadar: 50% of UAE respondents report 25%+ of projects over budget | No | Gulf deck only, with source | Yes | Small per-country n, vendor |
| PlanRadar: GCC most confident in AI (+49) | No | Gulf deck only | Yes | Informs a Gulf AI feature, not a claim |
| ILO: 4.04M people work in Egyptian construction (2024) | Yes, if context needs it | **Yes** | Yes | Official, current; not about Klarable's value |
| ITU 74.6% / DataReportal 82.7% / Arab Barometer two thirds online | Only with the method stated | Yes | Yes | Three figures disagree; never pick the convenient one |
| Arab Barometer: Facebook first, WhatsApp second in Egypt | No | No | Yes | Rank only; contradicts the "everyone lives in WhatsApp" line if stated loosely |
| World Bank: 0.4% process innovation, 7.9% train staff | No | No | Yes | All sectors, and insulting if quoted at buyers |
| Procore "18% of time searching for data" | No | No | Yes | Method not shown |
| Autodesk 2025 AI trust and talent figures | No | No | Yes | No construction or Middle East split |
| Meta and Kantar 73.3% prefer messaging | No | No | Yes | Consumer, Egypt not surveyed |
| Any WhatsApp % for Egypt, NTRA 34.8M, Saudi 94% | No | No | No | Untraceable or dated |

## 5. How many private contractors fit Klarable's buyer

### 5.1 The buyer, as defined

From `brand/platform.md` and u1 section 3.3: family-run, private contracting
and trading companies with **2 to 20 active sites**, an engineer-owner, work
already flowing through WhatsApp. Segments in order: specialist
subcontractors (MEP, facades, finishing, steel), mid-size private general
contractors on developer and commercial work, equipment rental firms,
industrial and energy subcontractors. Not the national giants, not informal
builders.

In federation terms [K, from Law 104 of 1992 and common practice, not
verified this session]: contractors register in one of seven grades by
capital, experience and work volume, first grade being the largest. The
buyer is most likely in the **middle grades (roughly second to fifth)**, plus
specialist subcontractors registered in specialty fields, plus rental firms
that may not be federation members at all.

### 5.2 What is verified

- 4.04 million people work in construction (ILO 2024). Most are informal
  labour working for informal builders or as day labour for contractors.
- Formal private housing is about 76,000 units a year (Marsad, 2023/24, in
  u1), public housing about 83,000. Formal work is a small share of what gets
  built.
- The World Bank survey frame for Egypt covers formal firms with 5 or more
  staff; it sampled 190 construction firms but does not publish the
  population count.
- The federation registry count by grade: **not reached.** I recall Egyptian
  press citing total federation membership in the tens of thousands, but I
  could not verify any figure this session. Treat that as a lead, not data.

### 5.3 A working model (hypothesis, to replace with the federation count)

| Step | Assumption | Range |
| --- | --- | --- |
| Registered contracting companies (all grades) | Federation registry; unverified order of magnitude | tens of thousands |
| Share that are active, private and in the middle grades | Most registrations are small grades or dormant; giants are few | 5 to 15% |
| Private firms that run 2 to 20 sites at once, with a site engineer per site | Brand definition | about 1,500 to 5,000 firms |
| Plus specialist subcontractors and rental firms outside that count | MEP, facades, rental often register separately or not at all | adds several hundred to a few thousand |
| **Egypt buyer pool (working estimate)** | | **low thousands of firms** |

How sure is this: **low**. Each step is a judgement, and the first number is
unverified. The order of magnitude (thousands, not hundreds and not tens of
thousands) is what I would defend, because:

- It must be far below the tens of thousands of registered firms (most are
  tiny or inactive), and
- far above the few dozen national and listed contractors (Arab Contractors,
  Orascom, Hassan Allam, Petrojet and peers, u1 section 4), and
- the formal private building and specialist trades in Greater Cairo, the
  New Capital, the North Coast and the new cities need hundreds of mid-size
  firms just for housing and compounds, before MEP, facades, industrial and
  energy work.

### 5.4 Why the exact number does not change the page

- Year one needs **tens** of paying companies, not thousands. Even the low
  end of the model leaves the founders a list longer than they can call.
- The page sells to one owner at a time. Market size belongs in the deck.
- What does change the page: **which segment converts first.** Track it per
  lead (segment, grade, number of active sites, who referred them). After 30
  demo requests that will tell more than the federation count.

### 5.5 Gulf, for later

Not sized. u2 notes the Saudi Contractors Authority registers contractors for
government work; its classified count sits behind Cloudflare. ILO shows 1.83
million construction workers in the UAE (2025). Sizing the Gulf pool waits
until Egypt has customers.

## 6. What this changes in the page plan

1. **Keep the "no statistics on the landing page" rule (g4).** This track
   found better sources, and none of them changes that.
2. **Lead the value with getting paid, not with saving time.** Two
   peer-reviewed Egyptian studies put owner payment delay and contractor
   cash flow first, owners and contractors blame each other, and firms fund
   everything from cash (World Bank). The page line "A signed record of every
   day, ready when the payment claim or the delay dispute comes" is backed by
   the strongest neutral evidence found. Say it in Klarable's own words.
3. **Do not overstate WhatsApp.** The newest probability survey ranks
   Facebook first in Egypt. Keep WhatsApp as the description of the site's
   day ("updates spread across WhatsApp groups, calls and an Excel sheet"),
   which is accurate for the buyer, and avoid any line implying "everyone in
   Egypt runs on WhatsApp".
4. **Objection handling, from the adoption evidence.** Cost, training and
   skills are the stated barriers (Alshafei 2025; World Bank training 7.9%;
   Autodesk 48% lack training resources). The FAQ should answer: "Do my
   engineers need training?", "What does it cost a month?", "What if my
   foreman does not use a smartphone much?" (Arab Barometer: a third of
   adults offline).
5. **Gulf section, later: AI that assembles the record.** PlanRadar finds
   the GCC the most confident market in AI, and "compiling the paper trail"
   is one of the most trusted AI tasks. That is a Gulf message for when the
   product does it. Not now (claim only what ships).
6. **A content asset nobody has.** No study measures how Egyptian sites
   produce daily reports. Klarable's interviews can become the first such
   write-up (with consent, no customer names, real counts). That is the
   kind of original, citable page that search engines and AI assistants
   pick up.

## 7. Next steps, in order

1. A person spends ten minutes reading the Arab Barometer IX Egypt platform
   chart (pages 22 to 23 of the PDF) and records the WhatsApp and Facebook
   percentages.
2. Mohammed Shoukry gets the federation's registry count by grade and
   governorate. Replace the model in section 5.3.
3. Register (free) for GSMA Mobile Economy MENA 2025 and 2026 and record
   Egypt's smartphone adoption and usage gap.
4. Download Aziz 2013 (open access) and record the top 10 factors.
5. In a later session with search budget: Autodesk State of Design and Make
   2027 Middle East cut; Saudi Contractors Authority counts; Arab Advisors
   or Kantar MENA B2B channel studies; any 2024 to 2026 Egyptian peer-reviewed
   paper on site documentation or mobile reporting.
6. Log, per demo request: segment, grade, active sites, channel used,
   phone or desktop. This replaces most of the missing secondary data within
   two months.

## 8. Sources

Read this session:

- Arab Barometer Wave IX, Egypt report (fieldwork Sept 2025, published 24 June 2026). https://www.arabbarometer.org/wp-content/uploads/Arab-Barometer-Wave-9-Egypt-Public-Opinion-Report-En-.pdf (A)
- Arab Barometer, Egypt country page. https://www.arabbarometer.org/countries/egypt/
- World Bank API, internet users and mobile subscriptions (ITU data). https://api.worldbank.org/v2/country/EGY;SAU;ARE/indicator/IT.NET.USER.ZS?format=json&mrnev=1 (A)
- ILOSTAT API, employment by economic activity, Egypt, UAE, Saudi Arabia. https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_ECO_NB_A&ref_area=EGY&sex=SEX_T&format=.csv (A)
- World Bank Enterprise Surveys, Egypt 2020 country profile (full indicator table). https://www.enterprisesurveys.org/content/dam/enterprisesurveys/documents/country/Egypt-2020.pdf (A method)
- GSMA Intelligence, The Mobile Economy MENA 2025 (Nov 2025). https://www.gsmaintelligence.com/research/the-mobile-economy-middle-east-and-north-africa-2025 (B, page only)
- GSMA Intelligence, The Mobile Economy MENA 2026 (Nov 2026). https://www.gsmaintelligence.com/research/the-mobile-economy-middle-east-and-north-africa-2026 (B, page only)
- PlanRadar, Managing Project Changes in the Age of AI (Jan 2026 survey). https://planradar-website.s3.amazonaws.com/production/uploads/2026/06/Survey-Report-Managing-Project-Changes-in-the-Age-of-AI_eng.pdf (C)
- PlanRadar, Global Construction AI Confidence Index (Sept to Oct 2026 survey). https://planradar-website.s3.amazonaws.com/production/uploads/2026/11/GlobalConstructionAIConfidenceReport2026_English.pdf (C)
- PlanRadar, Construction QA/QC Impact Report (Aug to Sept 2025 survey). https://planradar-website.s3.amazonaws.com/production/uploads/2025/11/PlanRadar_Ebook_QAQC_Impact_Report_2025-2.pdf (C)
- Procore, Future State of Construction report release (7 Apr 2025). https://www.procore.com/press/future-state-of-construction-report (C)
- Procore, press list (no MENA research). https://www.procore.com/press
- Procore, first MENA office (26 Sept 2022). https://www.procore.com/press/procore-opens-first-mena-office-in-dubai-to-reinforce-industry-commitment
- Autodesk, 2025 State of Design and Make release (16 Apr 2025). https://adsknews.autodesk.com/en/news/2025-state-of-design-and-make/ (C)
- Autodesk, AU 2026 page (links the 2027 edition). https://adsknews.autodesk.com/en/au-2026/
- Deloitte, 2027 E&C Industry Outlook (17 Nov 2026, US). https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html (C for Klarable)
- Marzouk and El-Rasas 2014, J Adv Res, full text. https://pmc.ncbi.nlm.nih.gov/articles/PMC4294731/ (B minus)
- Abd El-Razek, Bassioni, Mobarak 2008, ASCE JCEM, abstract. https://doi.org/10.1061/(ASCE)0733-9364(2008)134:11(831) (B)
- Aziz 2013, Alexandria Engineering Journal, abstract. https://doi.org/10.1016/j.aej.2013.03.002 (B)
- Alshafei, Shaqour, Azzam, Almashhour 2025, ASCE JSDCCP, abstract. https://doi.org/10.1061/JSDCCC.SCENG-1866 (B minus)
- Faridi and El-Sayegh 2006, Construction Management and Economics, abstract. https://doi.org/10.1080/01446190600827033 (B)
- Wikipedia, Construction industry of Egypt (only cites Law 104/1992 and a public-sector share; not used for figures). https://en.wikipedia.org/wiki/Construction_industry_of_Egypt (D)

Carried from g4 and u1 (not re-read): DataReportal Digital 2026 Egypt, Saudi
Arabia, UAE; NUQ Media Use 2017 and 2019; Meta and Kantar State of Business
Messaging 2026; Marsad housing estimates; Carnegie on payment arrears.

Blocked this session: autodesk.com, gsma.com, mckinsey.com, mcit.gov.eg,
tra.gov.eg (no data pages), capmas.gov.eg, efcbc (all domains),
sciencedirect.com, ascelibrary.org, datahub.itu.int, pwc.com, jbknowledge.com
(no report), channelpostmea.com (timeout). WebSearch: budget used up before
this track started.
