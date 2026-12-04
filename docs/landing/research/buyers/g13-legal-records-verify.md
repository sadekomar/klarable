# G13: Legal claims on records, verified

Research date: 4 Dec 2026. Track: close the [K] (unverified) tags in
`g5-legal-claims-verify.md` and `u3-records-claims.md`. Check FIDIC, Egyptian,
Saudi, UAE and Qatari texts on records, notices, e-signatures, evidence,
public contracts and the summer midday work ban. Then say which draft site
lines are now safe.

**This is not legal advice.** A lawyer in each country must confirm any line
that names a law before it goes on the site, into a guide or into a contract.

---

## 0. How this run worked, and its limits

- **Web search was not available.** The shared WebSearch budget for this
  workflow run was already used up when this track started. Every search call
  was refused. So, like G5, this run could only fetch pages whose address was
  already known or could be found by browsing from a known page.
- **What worked anyway.** By browsing official and legal-text sites directly,
  this run read the actual text of 12 laws, regulations and judgments, plus
  two official UAE pages on the midday ban (section 11). That closes most of the Egyptian items, the Saudi e-transactions and
  civil-code items, the UAE midday ban, and one key FIDIC point.
- **What stayed blocked.** FIDIC 2017 text (licensed; no public copy found).
  Saudi official portals (laws.boe.gov.sa, portal.etimad.sa, HRSD search:
  connection reset or 503). UAE legislation portal (403). Qatar Ministry of
  Labour and Hukoomi (403/503). UNCITRAL (403). BAILII (bot wall; the same
  judgment was read on the UK National Archives instead).

To close the rest: send a follow-up message to continue the search with a
fresh budget, or book a lawyer (section 9).

Tags:

- **[V]** read this run, in the source named, with exact wording quoted.
- **[V-tr]** read this run in an English translation; the Arabic text is the
  binding one.
- **[K]** prior knowledge or a secondary source only. Still a lead.
- **[X]** checked and found **wrong** or not where we said.
- **[I]** my inference.
- Source type: **A1** official text from the government or court (or a
  copy the government filed, such as with WTO/WIPO); **A2** full statute text
  on a private legal database (accurate in my checks, but not the official
  gazette); **B** law firm or handbook; **D** Wikipedia or similar.

---

## 1. Bottom line

1. **Egypt is now well verified, and it helps us.** The Civil Code really
   does make the contractor and architect jointly liable for ten years from
   handover (art. 651), voids clauses that cut that (art. 653), and gives three
   years to sue after collapse or discovery (art. 654) [V, A2]. Construction
   contracting run as a business is a commercial activity (Commercial Code
   art. 5(l)), and commercial obligations "may be proved by all means of
   proof" (art. 69) [V, A2]. So in a dispute between two companies, a
   phone-signed PDF can go in as evidence, and its weight is for the court.
2. **Egypt's e-signature law gives full weight only to signatures that meet
   its conditions.** Law 15/2004 arts. 14, 15 and 18, and Decree 109/2005 arts.
   8 to 11, tie "conclusiveness" to exclusive signer control, a way to detect
   any change, and (in the regulations) a certificate or ITIDA check and a
   smart card [V-tr, A1]. A tap-to-sign in our app does not meet that. G5 was
   right.
3. **A useful product rule hides in Decree 109/2005 art. 8(a).** The time and
   date of an electronic document should be fixed by "an independent
   electronic save system, which is not subject to control by the creator"
   [V-tr, A1]. That points to server time plus an independent timestamp, not
   phone time.
4. **Saudi Arabia's E-Transactions Law is friendlier than we assumed.**
   Electronic records "shall have full effect" (art. 5), are "reliable
   evidence... and shall be deemed intact unless proven otherwise" (art. 9(3)),
   and even records that miss the technical conditions "may be admissible as
   presumptive evidence" (art. 9(2)) [V-tr, A1]. Only a certified signature
   gets the presumption about who signed (art. 14(3)-(4)).
5. **One lead was wrong.** G5 and U3 said Saudi Arabia's 2023 Civil
   Transactions Law has a ten-year contractor liability rule. I read the whole
   contracting chapter (arts. 461 to 478) in the Bureau of Experts' stamped
   Arabic text. **There is no ten-year liability article in it** [X, A1]. Do
   not say "ten-year liability across the region".
6. **The Gulf has the same "notify at once" rule as Egypt.** Egypt Civil Code
   art. 657 and Saudi Civil Transactions Law art. 470 both say: on a unit-rate
   contract, if quantities will clearly exceed the estimate, the contractor
   must tell the owner at once, or lose the right to the extra [V, A1/A2]. A
   same-day issue log is how a contractor knows in time.
7. **A report is not a notice: now verified from a judgment.** In *Obrascon v
   Gibraltar* (FIDIC 1999 Yellow Book), a progress report saying "The adverse
   weather condition (rain) have [sic] affected the works" was "clearly nowhere
   near a notice under Clause 20.1" (para 315) [V, A1]. G5's do-not-say rule
   stands, with a source.
8. **Egypt's public-contract law ties money to documents.** Law 182/2018 art.
   45: the public body pays interim certificates (mostakhlas) "within sixty
   days" of receiving them "supported by the documents" in the contract, and
   owes a financing cost if late [V, A2]. Decree 692/2019 art. 93: 95% of the
   value of work "actually executed", and 75% of materials stored on site after
   a physical count [V, A2].
9. **UAE midday ban verified; Saudi and Qatar not.** UAE: no work "under
   direct sunlight and in open places" from 12:30 pm to 3 pm, 15 June to 15
   September each year (Ministerial Resolution 44 of 2022, art. 3) [V, A1].
   Saudi and Qatar hours stay [K].
10. **FIDIC 2017 is still unverified.** No public copy. Keep every FIDIC 2017
    clause number off the site.

---

## 2. Verified / unverified table

| # | Claim | Status | Source and type | What it means for us |
| --- | --- | --- | --- | --- |
| 1 | FIDIC 1999 cl. 20.1: notice within 28 days or no extra time or money | **V** | *Obrascon v AG Gibraltar* [2014] EWHC 1028 (TCC), para 17 (clause quoted in full; the contract was the 1999 **Yellow** Book, para 11). National Archives copy. A1 | Background. Not for the site. |
| 2 | A progress report is not a 20.1 notice | **V** (new) | *Obrascon*, para 315. A1 | Supports "a daily report is not a notice". |
| 3 | 20.1 bar construed "reasonably broadly" | **V** | *Obrascon*, para 312. A1 | Background. |
| 4 | FIDIC 1999 20.1 second half: keep "contemporary records" | **K** | Not quoted in *Obrascon* (the judgment cuts the clause at "Otherwise, the following provisions of this Sub-Clause shall apply…") | Do not quote. |
| 5 | FIDIC 2017 20.2.1 (28-day Notice of Claim) | **K** | No public text found | Do not cite. |
| 6 | FIDIC 2017 20.2.3 definition of contemporary records | **K** | Same | Use the idea only ("written on the day"). |
| 7 | FIDIC 2017 20.2.4 (84-day fully detailed claim) | **K** | Same | Do not cite. |
| 8 | FIDIC 6.10 records of personnel and equipment | **K** | Same | Product fact "manpower and equipment, every day" is fine without it. |
| 9 | FIDIC 2017 4.20 / 1999 4.21 progress reports | **K** | Same. *Obrascon* confirms monthly progress reports were sent to the Engineer in practice (paras 315 and later) but does not quote 4.21 | "Feeds your monthly report" fine as product fact. |
| 10 | Egypt Civil Code art. 646: definition of muqawala | **V** | Law 131/1948 text, lawhub.info. A2 | Background. |
| 11 | Egypt art. 651: ten-year joint liability from handover | **V** | Same. A2 | Safe in a guide or FAQ with exact wording (section 6). |
| 12 | Egypt art. 653: exclusion clauses void | **V** | Same. A2 | Background. |
| 13 | Egypt art. 654: claims lapse 3 years after collapse or discovery | **V** | Same. A2 | Supports a 13-year retention default [I]. |
| 14 | Egypt art. 657: notify at once if unit-rate quantities clearly exceed estimate, or lose the excess | **V** (new) | Same. A2 | Strong guide point for an "issues" section. |
| 15 | Egypt art. 658: lump sum price fixed; para 4 lets the judge raise the price after general exceptional events | **V** | Same. A2. Note: G5 said the route was art. 147(2); art. 658(4) is the contracting-specific version | Guide only. |
| 16 | Egypt art. 147(2): judge may rebalance an obligation made excessively onerous by exceptional general events | **V** | Same. A2 | Guide only. |
| 17 | Egypt muqawala range "arts. 646 to 673" | **X** (minor) | Contracting runs 646 to 667; 668 to 673 are public-utility concessions | Fix in G5/U3. |
| 18 | Egypt Evidence Law art. 60: witnesses not allowed above EGP 1,000 in **non-commercial** matters (amended by Law 76/2007) | **V** | Law 25/1968 text, lawhub.info. A2 | Confirms G5's memory; and shows the limit does not apply to commercial matters. |
| 19 | Egypt Commercial Code art. 5(l): construction contracting is commercial when done professionally | **V** | Law 17/1999 text, lawhub.info. A2 | Our buyers' disputes are commercial. |
| 20 | Egypt Commercial Code art. 69: commercial obligations provable by all means | **V** | Same. A2 | A phone-signed PDF can be produced; weight is for the court [I]. |
| 21 | Egypt Law 15/2004 arts. 14, 15: e-signature and e-documents get the same conclusiveness as paper **if** the law's conditions are met | **V-tr** | ITIDA's English translation of the Official Journal text. A1 | Do not say "legally valid signature". |
| 22 | Law 15/2004 art. 18: the three conditions | **V-tr** | Same. A1 | See section 4.3. |
| 23 | Decree 109/2005 arts. 8 to 11: independent time source; certificate or ITIDA check; smart card; change detection | **V-tr** | ITIDA's English translation. A1 | Product checklist (section 7). |
| 24 | Egypt Law 182/2018 art. 45: interim payments within 60 days of a documented certificate; financing cost if late | **V** | Law text, lawhub.info. A2 | Guide and sales deck. |
| 25 | Law 182/2018 art. 46: variations up to 25% per item on works | **V** | Same. A2 | Guide. |
| 26 | Law 182/2018 art. 47: quarterly price adjustment on works of 6 months or more, by CAPMAS producer price index | **V** | Same. A2 | Guide. Confirms U3's "price adjustment on longer contracts". |
| 27 | Law 182/2018 art. 48: delay charges for works capped at 10% (15% if delay exceeds 10% of the term); waived if delay is outside the contractor's control | **V** | Same. A2. (The source prints "(155)"; context shows 15%) | Guide. Records prove "outside his control". |
| 28 | Decree 692/2019 art. 93: pay 95% of work actually executed; 75% of materials on site after physical count | **V** | Regulations text, lawhub.info. A2 | Product idea: log deliveries. |
| 29 | Egyptian public works use a site daily log book signed by both sides | **K** | Not in Law 182 or Decree 692 (searched for daily log terms; none) | Trade practice only. Ask in interviews. |
| 30 | Egypt Law 84/2017 (float compensation) | **K** | Not checked | Do not mention. |
| 31 | Saudi Electronic Transactions Law arts. 5, 6, 8, 9, 14 | **V-tr** | English text on WIPO Lex (Royal Decree printed as "M/8", 8 Rabi' I 1428H, 26 Mar 2007; widely cited as M/18). A1 | Section 5.1. |
| 32 | Saudi Law of Evidence (M/43, 2022), digital evidence chapter | **K** | laws.boe.gov.sa unreachable | Do not cite. |
| 33 | Saudi Civil Transactions Law: in force 17 Dec 2023 | **V** | WTO TRIPS notification IP/N/1/SAU/20 (via WIPO Lex). A1 | Background. |
| 34 | Saudi CTL has a ten-year contractor liability rule | **X** | Read arts. 461 to 478 (the whole muqawala chapter) in the stamped Arabic text filed with WTO. No such article | Remove from G5/U3. Any Saudi ten-year rule would be elsewhere (for example procurement or insurance rules) [K]. |
| 35 | Saudi CTL art. 470: notify at once on unit-rate overrun or lose the excess | **V** (new) | Same. A1 | Same point as Egypt 657. |
| 36 | Saudi CTL art. 471(3): judge may rebalance after general exceptional events, including extending time | **V** (new) | Same. A1 | Guide. |
| 37 | Saudi Government Tenders and Procurement Law (M/128, 2019) and Etimad | **K** | Saudi portals unreachable | Do not mention on site. |
| 38 | UAE Federal Law 1/2006 art. 10: e-records admissible; weight by reliability; presumption only for a "Secure" e-signature | **V-tr** | English text on WIPO Lex. A1 | Historic: this law was replaced by Decree-Law 46/2021 [K]. Same logic. |
| 39 | UAE Decree-Law 46/2021 (trust services) | **K** | uaelegislation.gov.ae 403 | Do not cite. |
| 40 | UAE Decree-Law 35/2022 (evidence) | **K** | Same | Do not cite. |
| 41 | UAE Civil Transactions Law art. 880 (ten years) | **K / D** | Wikipedia only (cites Charrett 2020) | Do not cite. |
| 42 | Qatar Decree-Law 16/2010 arts. 25, 26: e-records admissible; weight by process | **V-tr** | Unofficial English (ictQATAR) on WIPO Lex. A1 copy, unofficial translation | Same logic as UAE and Saudi. |
| 43 | UAE midday ban: 12:30 to 15:00, 15 Jun to 15 Sep, with exemptions | **V** | u.ae official portal and MOHRE awareness page; Ministerial Resolution 44/2022 art. 3; Administrative Decision 19/2023. A1 | Sample-report field for a UAE site. |
| 44 | Saudi midday ban: 12:00 to 15:00, about three months (15 Jun to 15 Sep per u2) | **K / D** | Wikipedia "Human rights in Saudi Arabia" says 12:00 to 15:00, three months, HRSD; no dates. D | Do not state. |
| 45 | Qatar: 10:00 to 15:30, 1 Jun to 15 Sep, WBGT stop rule (Ministerial Decision 17/2021) | **K** | Qatar sites 403/503 | Do not state. |

Count: 45 rows. Verified (V or V-tr): 28. Still unverified (K, K/D): 15.
Found wrong (X): 2.

---

## 3. FIDIC

### 3.1 What is now verified

*Obrascon Huarte Lain SA v Her Majesty's Attorney General for Gibraltar*
[2014] EWHC 1028 (TCC), Akenhead J, 16 April 2014. Read on the UK National
Archives: https://caselaw.nationalarchives.gov.uk/ewhc/tcc/2014/1028 [A1].

- **The form.** "the FIDIC Conditions of Contract for Plant and Designbuild
  ... 1st Edition 1999, sometimes known as the FIDIC Yellow Book" (para 11).
  U3 calls it the Red Book; the clause 20.1 wording is the same in both 1999
  books [K], but cite it as the Yellow Book.
- **Clause 20.1, as quoted at para 17:** "The notice shall be given as soon
  as practicable, and not later than 28 days after the Contractor became
  aware, or should have become aware, of the event or circumstance. If the
  Contractor fails to give notice of a claim within such period of 28 days,
  the Time for Completion shall not be extended, the Contractor shall not be
  entitled to additional payment, and the Employer shall be discharged from
  all liability in connection with the claim. Otherwise, the following
  provisions of this Sub-Clause shall apply…"
- **A report is not a notice (para 315):** on weather, "reliance is placed
  on the November and December 2010 progress reports but ... the December
  report only and blandly states: 'The adverse weather condition (rain) have
  [sic] affected the works', which is clearly nowhere near a notice under
  Clause 20.1."
- **Read broadly (para 312):** see U3; confirmed this run.

What this means [I]: a record of the event is needed to know when the clock
started, but the record does not replace the notice. The site's FAQ line
"It doesn't replace the formal notices your contract requires" is exactly
right.

### 3.2 Still unverified

The 2017 clauses (1.3, 4.20, 6.10, 14.3, 20.2.1 to 20.2.7) and the second
half of 1999 clause 20.1 (contemporary records). FIDIC's site does not publish
clause texts, and no public copy turned up by browsing. G5 section 3.2 stays a
lead. Get a licensed copy from the FIDIC bookshop or ask a construction
lawyer.

---

## 4. Egypt

### 4.1 Civil Code (Law 131 of 1948)

Source: full text at https://lawhub.info/eg/?p=11319 [A2]. Arabic quoted
exactly; the English is my translation.

- **Art. 651(1):** "يضمن المهندس المعماري والمقاول متضامنين ما يحدث خلال عشر
  سنوات من تهدم كلى أو جزئي فيما شيدوه من مبان أو أقاموه من منشآت ثابتة أخرى
  وذلك ولو كان التهدم ناشئا عن عيب فى الأرض ذاتها"
  (The architect and the contractor are jointly liable for any total or
  partial collapse, within ten years, of buildings they built or other fixed
  structures they put up, even if the collapse comes from a defect in the
  ground itself.)
  **651(2):** the liability covers defects "يترتب عليها تهديد متانة البناء
  وسلامته" (that threaten the building's strength and safety).
  **651(3):** "وتبدأ مدة السنوات العشر من وقت تسلم العمل" (the ten years start
  from handover).
- **Art. 653:** "يكون باطلا كل شرط يقصد به إعفاء المهندس المعماري والمقاول من
  الضمان أو الحد منه" (any clause meant to exempt or limit this liability is
  void).
- **Art. 654:** "تسقط دعاوى الضمان المتقدمة بانقضاء ثلاث سنوات من وقت حصول
  التهدم أو انكشاف العيب" (these claims lapse three years after the collapse
  or the discovery of the defect).
- **Art. 657(1) (new for us):** on a contract priced by unit rates, if it
  turns out the estimate must be exceeded noticeably, "وجب على المقاول أن يخطر
  فى الحال رب العمل بذلك مبيناً مقدار ما يتوقعه من زيادة فى الثمن ، فإن لم
  يفعل سقط حقه فى استرداد ما جاوز به قيمة المقايسة من نفقات" (the contractor
  must notify the owner at once, stating the expected increase; if he does
  not, he loses the right to recover the costs above the estimate).
- **Art. 658(3)-(4):** on a lump sum, higher material or labour costs do not
  allow a price rise "ولو بلغ هذا الارتفاع حداً يجعل تنفيذ العقد عسيرا" (even if
  they make performance hard), but if the economic balance "انهار ... بسبب
  حوادث استثنائية عامة" (collapsed because of general exceptional events), the
  judge may raise the price or end the contract.
- **Art. 147(2):** the general version of the same rule; any agreement
  against it is void.
- **Range:** contracting is arts. 646 to 667. Arts. 668 to 673 cover public
  utility concessions. G5 and U3 said "646 to 673"; minor fix.
- **No article requires a daily site log** [V by reading 646 to 667].

### 4.2 Proof in commercial disputes

- **Evidence Law 25/1968, art. 60** (https://lawhub.info/eg/?p=11334, A2):
  "فى غير المواد التجارية إذا كان التصرف القانوني تزيد قيمته على ألف جنيه ...
  فلا تجوز شهادة الشهود في اثبات وجوده أو انقضائه" (outside commercial
  matters, a legal act worth more than EGP 1,000 cannot be proved by
  witnesses). Note: "معدلة بالقانون رقم 76 لسنة 2007" (amended by Law 76 of
  2007). G5's memory was right.
- **Commercial Code 17/1999, art. 5(l)** (https://lawhub.info/eg/?p=11582,
  A2): commercial acts, when done professionally, include "مقاولات تشييد
  العقارات أو ترميمها أو تعديلها أو هدمها أو طلائها ومقاولات الأشغال العامة"
  (contracts to build, restore, alter, demolish or paint buildings, and public
  works contracts).
- **Art. 69(1):** "يجوز إثبات الالتزامات التجارية أيا كانت قيمتها بكافة طرق
  الإثبات ما لم ينص القانون على غير ذلك" (commercial obligations of any value
  may be proved by all means of proof unless the law says otherwise).
- **Art. 69(3):** private documents in commercial matters count against third
  parties "فى تاريخها ولو لم يكن هذا التاريخ ثابتاً" (on their date, even if
  that date is not officially fixed), and the date is presumed correct until
  shown otherwise. Useful: a dated report keeps its date.

So [I]: between a contractor and its client company, a dated, phone-signed
report is admissible, and its date is presumed right until disproved. Its
weight is for the court or tribunal. **LAWYER** to confirm.

### 4.3 E-signature: Law 15/2004 and Decree 109/2005

Sources: ITIDA's English translations, hosted on itida.gov.eg (the law at
https://itida.gov.eg/English/Documents/2.pdf, Official Journal Issue 17
(Supplement D), 22 April 2004; the regulations at
https://itida.gov.eg/English/Documents/4.pdf, Ministerial Decree 109 of 2005,
Government Bulletin Issue 115, 25 May 2005) [V-tr, A1].

- **Art. 14:** "The electronic signature - within the purview of civil,
  commercial, and administrative dealings - shall have the very
  conclusiveness prescribed for signatures in the provisions of Evidence Law
  ... if the conditions prescribed in the present Law as well as the technical
  and technological regulators to be determined in the executive regulations
  ... are observed in its origination and completion."
- **Art. 15:** same for "electronic writing and electronic documents".
- **Art. 17:** where the e-signature law is silent, the Evidence Law applies.
- **Art. 18:** conclusiveness needs "(a) Linkage of the electronic signature
  exclusively with the signer; (b) Control of the signer exclusively on the
  electronic medium; (c) The possibility of uncovering any modification or
  replacement in the data of the electronic document or electronic
  signature".
- **Decree 109/2005 art. 8(a):** "Determining the time and date of creating
  the electronic writing or the official or non-official electronic documents
  shall be technically available. Such availability shall take place through
  an independent electronic save system, which is not subject to control by
  the creator of that writing or these documents or by the party concerned
  with them."
- **Art. 8(c):** documents made without human intervention are conclusive
  "once it is possible to ascertain the time and date of their creation, and
  if such writing or documents have not been tampered with."
- **Art. 9:** the link to the signer is shown when the signature is
  "connected with an approved and valid e-ratification certificate issued by
  an authorized or accredited e-ratification entity", or checked by ITIDA
  under art. 7.
- **Art. 10:** exclusive control is shown "through the signer's possession of
  the special code key save tool, comprising the secured smart card and the
  secret code linked to it."
- **Art. 11:** changes are revealed "by using the general and special keys
  code technique" (public-key cryptography) "or by any similar method".

So [I]: our tap-to-sign is not a Law 15/2004 signature (no certificate, no
smart card). It does not get the art. 14 conclusiveness. It is still an
electronic record that can be produced, especially under Commercial Code art.
69. The more we copy the law's ideas (independent time, change detection,
named signer), the more weight it is likely to carry.

### 4.4 Public contracts: Law 182/2018 and Decree 692/2019

Sources: https://lawhub.info/eg/?p=12692 (law) and
https://lawhub.info/eg/?p=12694 (regulations) [A2]. I did not check for
amendments after 2019. **LAWYER** before quoting.

- **Art. 45 (law), para 2:** "وفى مقاولات الأعمال تصرف الجهة الإدارية دفعات
  تحت الحساب تبعا لتقدم العمل ، وذلك خلال ستين يوما تحسب من تاريخ تقديم
  المستخلص لها معززة بالمستندات على النحو الوارد بشروط التعاقد" (in works
  contracts, the public body pays interim payments as work progresses, within
  sixty days of receiving the certificate supported by the documents set out
  in the contract).
  **Para 4:** if payment is late, the body pays "ما يعادل تكلفة التمويل" (the
  equivalent of the financing cost) at the Central Bank's rate, "شريطة تقديم
  مستندات رسمية بالمبلغ المطالب به" (provided official documents for the amount
  are submitted).
- **Art. 46:** variations up to 25% of each item on works contracts.
- **Art. 47:** on works lasting six months or more, the contract value is
  adjusted every three contractual months by the CAPMAS producer price index;
  any agreement otherwise is void.
- **Art. 48:** delay charges on works up to 10% of contract value (rising to
  15% if the delay passes 10% of the total term). The competent authority
  waives them "إذا تبين أن التأخير لأسباب خارجة عن إرادة المتعاقد" (if it is
  shown the delay was for reasons outside the contractor's control).
- **Decree 692/2019 art. 93(1)-(2):** interim payments are "بواقع نسبة (95%)
  من القيمة المقررة للأعمال التي تم تنفيذها فعلا" (95% of the value of work
  actually executed), and "(75%) من القيمة المقررة للمواد التي وردها المقاول"
  (75% of materials the contractor delivered) if they are "مشونة بموقع العمل
  ... بعد إجراء الجرد الفعلي اللازم" (stored on site, after the physical count).
- **No daily site log** is required by name in the law or regulations
  (searched for يومية, دفتر, سجل الموقع, يوميات). The site log is contract or
  trade practice [K].

Owner meaning [I]: on Egyptian public work, money moves on documents. "Work
actually executed" and "materials on site after a count" are exactly what a
daily report records. Proving a delay was "outside your control" (art. 48)
needs a dated record of the cause.

---

## 5. Saudi Arabia

### 5.1 Electronic Transactions Law (1428H / 2007)

Source: English text on WIPO Lex,
https://www.wipo.int/wipolex/en/legislation/details/7740 (file
sa012en_1.pdf) [V-tr, A1]. The text's header reads "Royal Decree No. M/8,
8 Rabi' I 1428H, 26 March 2007". G5 wrote M/18, which is how it is usually
cited [K]; the "M/8" may be a print glitch. Check before citing the number.

- **Art. 5(1):** "Electronic transactions, records and signatures shall have
  full effect and their validity and enforceability may not be contested ...
  on the ground that they were wholly or partially conducted by electronic
  means; provided that such electronic transactions, records or signatures
  are carried out in compliance with the conditions provided for in this
  Law."
- **Art. 6(1):** where a law requires records to be kept, an electronic record
  satisfies it if stored "in the form it was generated, sent, or received, or
  in such form that the contents thereof may be verified as being identical",
  "in a manner allowing for future use and reference", and with information
  "indicating the originator, addressee as well as the date and time of
  sending and receiving."
- **Art. 8:** an electronic record is an original "when technical means and
  conditions are observed to ensure the integrity of information included
  therein from the time said record was created in its final form".
- **Art. 9:** "(1) Electronic transactions or signatures shall be admissible
  as evidence if their electronic records satisfy the requirements set forth
  in Article (8) ... (2) Electronic transactions or signatures may be
  admissible as presumptive evidence even if their electronic records do not
  satisfy the requirements set forth in Article (8) ... (3) Electronic
  transactions, signatures and records shall be deemed reliable evidence in
  transactions, and shall be deemed intact unless proven otherwise. (4) When
  assessing the reliability of an electronic transaction the following shall
  be considered: a. The method of creating, storing or communicating an
  electronic record and the possibility of tampering therewith. b. The method
  of maintaining the integrity of information. c. The method of identifying
  the originator."
- **Art. 14(1):** an electronic signature "generated in accordance with this
  Law" equals a handwritten one. **14(3):** presumptions that the signature
  belongs to "the person identified in the relevant digital certificate" and
  that the transaction "has not been altered". **14(4):** if the signature
  does not meet the law and regulations, those presumptions "shall not apply".

So [I]: in Saudi Arabia, our records are admissible and presumed intact; our
tap-to-sign does not get the "who signed" presumption without a certificate.

### 5.2 Civil Transactions Law (2023)

Source: Arabic text stamped by the Bureau of Experts at the Council of
Ministers, filed with the WTO (IP/N/1/SAU/20, 31 Jan 2024; in force 17
December 2023), at https://ip-documents.info/2024/IP/SAU/24_00767_00_x.pdf
via https://www.wipo.int/wipolex/en/legislation/details/22447 [V, A1]. Pages
85 to 88 read as images.

- **Arts. 461 to 478 form the whole contracting chapter** (formation,
  contractor duties, owner duties, subcontracting, termination). **No article
  sets a ten-year liability** [X].
- **Art. 470(1):** on a unit-rate contract, if it becomes clear the estimate
  must be exceeded noticeably, "لزم المقاول أن يعلم في الحال صاحب العمل بذلك"
  (the contractor must inform the owner at once) stating the expected
  increase; if he does not, "سقط حقه في طلب ما جاوز به قيمة المقايسة من نفقات"
  (he loses the right to the excess). Same as Egypt art. 657.
- **Art. 471(3):** if general exceptional circumstances upset the balance, the
  court may "تمديد مدة التنفيذ أو زيادة الأجر أو إنقاصه، أو أن تقضي بفسخ العقد"
  (extend time, raise or cut the price, or end the contract).

### 5.3 Still unverified

Law of Evidence (M/43, 2022); Government Tenders and Procurement Law (M/128,
2019) and its regulations; Etimad; the Public Works Contract template. All
Saudi official portals refused this session. Saudi Arabia is mostly out of
scope for the first sales push (u2), so none of this blocks the landing page.

---

## 6. UAE and Qatar

### 6.1 Electronic records

- **UAE Federal Law 1 of 2006, art. 10** (English on WIPO Lex,
  https://www.wipo.int/wipolex/en/legislation/details/13908) [V-tr, A1]:
  "nothing in the application of the rules of evidence shall apply so as to
  prevent the admission of a Data Message or Electronic Signature in evidence:
  a) on the grounds that the message or signature is in Electronic format".
  Weight depends on "the reliability of the manner in which the integrity of
  the information was maintained" and "the reliability of the manner in which
  the Originator was identified", among others. Presumptions apply only to a
  "Secure Electronic Signature" and "Secure Electronic Record".
  **Caveat:** this law was replaced by Federal Decree-Law 46 of 2021 [K]; the
  2021 text could not be reached. Treat art. 10 as the logic, not the current
  citation.
- **Qatar Decree-Law 16 of 2010, arts. 25 and 26** (unofficial ictQATAR
  English on WIPO Lex,
  https://www.wipo.int/wipolex/en/legislation/details/10393) [V-tr]: no rule
  shall "prevent the admissibility of information or a document as evidence
  on the grounds that it is in the form of data message"; weight depends on
  "the processes and circumstances under which the data message was
  generated, stored or communicated", how its integrity was kept and how the
  originator was identified.

Pattern across Egypt, Saudi Arabia, UAE and Qatar [I from V]: an electronic
record cannot be refused just for being electronic; its weight turns on how
it was made, kept intact, and tied to its author; a strong presumption needs a
certified signature. That is G5's table 8.1, now backed by text for Saudi
Arabia, Qatar and (older) UAE.

### 6.2 UAE Civil Transactions Law art. 880

Still only Wikipedia (citing Charrett 2020) [K/D]. Not cited.

---

## 7. Gulf summer midday ban

| Country | Hours | Dates | Basis | Status |
| --- | --- | --- | --- | --- |
| UAE | 12:30 pm to 3:00 pm | 15 June to 15 September, every year | Ministerial Resolution 44 of 2022 (art. 3); Administrative Decision 19 of 2023 | **V**, A1. u.ae: "All work performed under direct sunlight and in open places shall not be allowed between the peak hours of 12.30 pm and 3 pm". MOHRE: "15 June - 15 September of every year" |
| Saudi Arabia | 12:00 to 3:00 pm | About three months (u2: 15 Jun to 15 Sep) | HRSD decision (number not found) | **K/D**. Wikipedia gives 12:00 to 15:00 and three months, HRSD; no dates |
| Qatar | 10:00 am to 3:30 pm (u2) | 1 June to 15 September (u2), plus a heat-index stop rule | Ministerial Decision 17 of 2021 (u2) | **K** |

UAE exemptions (MOHRE and u.ae): asphalt laying and concrete pouring when
they cannot wait until after the break; urgent work to stop hazards or repair
public services such as water lines; work that needs a government permit
because of traffic or similar.

Sources:
https://u.ae/en/information-and-services/jobs/Workplace-regulations/health-and-safety-at-workplace
and https://www.mohre.gov.ae/en/media-center/awareness-and-guidance/midday-break.aspx
[A1].

Product meaning [I]: for a UAE site from 15 June to 15 September, a sample
report can show "Midday break: 12:30 to 15:00" as a field, and the
exemptions explain why a concrete pour might show work at 13:00. Never say
"compliant".

---

## 8. Which draft site lines are now safe

Rule of thumb: product facts are safe; statements about the law are safe only
in a guide or FAQ, with the exact law named and a lawyer's check; legal
effects ("binding", "admissible", "compliant", "protects") are never safe.

### 8.1 Safe now (no change in status; now better backed)

| Draft line (from) | Verdict | New backing |
| --- | --- | --- |
| "Every report is dated, signed by your engineer and stamped with the time it was sent. Photos keep the time they were taken." (G5 §9) | **Safe**, if built | Time and origin are what the laws weigh: Egypt Decree 109 art. 8(a); Saudi ETL arts. 6(1)(c), 9(4) |
| "Once a report is signed, it can't be quietly changed. Any edit is saved as a new version, with who and when." (G5 §9) | **Safe**, if built | Change detection: Egypt Law 15 art. 18(c); Saudi ETL arts. 8, 9(4)(b); UAE 2006 art. 10(2)(b); Qatar art. 26 |
| "Manpower, equipment, work done, issues and photos, written on the day, not rebuilt at the end of the month." (G5 §9) | **Safe** | Product fact |
| "The records your contract and your consultant ask for, every day, in one place." (G5 §9) | **Safe** | Generic on purpose; FIDIC 2017 still unverified, so keep it generic |
| "Your monthly payment claim, backed by every day's report." (G5 §9, U3 §8 #2) | **Safe**, if the roll-up exists | Egypt Law 182 art. 45 (certificate "supported by the documents"); Decree 692 art. 93 (work "actually executed") |
| "Search any report from any site, years later. Export everything, any time." (G5 §9) | **Safe**, if built | Retention: Egypt arts. 651, 654 (10 years from handover, plus 3) |
| "Every report, kept and searchable for years." (U3 §8 #6) | **Safe** | Same |
| "Spot the problem the day it starts, not the month after." (U3 §8 #4) | **Safe** | Egypt art. 657, Saudi CTL art. 470 ("at once") |
| "If it happened on site, it's on the record." (U3 §8 #3) | **Safe** | Product fact |
| "Dated, signed, with photos. Ready when someone asks." (U3 §8 #5) | **Safe** | Product fact |
| "Your consultant can sign too." (G5 §9) | **Safe**, if countersign exists | Weight rises when the other side acknowledged at the time [I] |
| FAQ: "Will this help with claims and payment disputes? ... It doesn't replace the formal notices your contract requires, and we don't give legal advice." (G5 §9) | **Safe** | *Obrascon* para 315 now backs the "not a notice" part |
| FAQ: "Are the signatures legally valid? Each report records who signed it and when ... How much weight a record carries in a dispute is up to the tribunal and your contract. Ask your lawyer if you need a certified e-signature" (G5 §9) | **Safe** | Egypt Law 15 arts. 14, 18 and Decree 109 arts. 9, 10; Saudi ETL art. 14(4) |
| "Flag issues the day they start, so you can give notice in time." (G5 §10) | **Safe**, if the flag exists, and keep "you" | *Obrascon* paras 17, 315; Egypt 657; Saudi 470 |

### 8.2 Newly safe, but for a guide, FAQ or sales deck only (not the landing hero)

Each names a law, so each needs a lawyer's read before publishing. Wording is
built to match the verified text.

- "In Egypt, the contractor and the architect are jointly liable for ten
  years from handover for collapse or for defects that threaten a building's
  safety (Civil Code, art. 651)."
- "Egypt's Civil Code says that on a unit-rate job, if quantities will clearly
  run over, the contractor must tell the owner at once, or lose the right to
  the extra (art. 657). Saudi Arabia's Civil Transactions Law says the same
  (art. 470)."
- "On Egyptian public works, the client must pay an interim certificate
  within 60 days of receiving it with its supporting documents, and owes a
  financing cost if late (Law 182 of 2018, art. 45)."
- "On Egyptian public works, interim payments cover 95% of work actually
  done and 75% of materials stored on site after a count (Decree 692 of 2019,
  art. 93)."
- "Egypt's e-signature law gives a signature full legal weight only when it
  meets set conditions, such as exclusive control by the signer and a way to
  detect any change (Law 15 of 2004, arts. 14 and 18)."
- "In the UAE, outdoor work in direct sun is banned from 12:30 to 15:00
  between 15 June and 15 September (Ministerial Resolution 44 of 2022)."

### 8.3 Must stay generic (or stay off)

| Line or idea | Why |
| --- | --- |
| Any FIDIC 2017 clause number (20.2.1, 20.2.3, 20.2.4, 6.10, 4.20, 14.3) or "FIDIC-compliant" | 2017 text unverified; contracts are amended |
| "Contemporary records as FIDIC defines them" | 20.2.3 unverified. Use "written on the day" |
| "Ten-year liability across the region / in the Gulf" | Saudi CTL has no such article [X]; UAE art. 880 unverified |
| "Legally binding", "legally valid signature", "court-admissible", "e-signature law compliant" | Every law read ties full weight to certified signatures |
| "Protects your claims", "never lose a claim", "automatic notice" | *Obrascon* para 315: a report is not a notice |
| "Get paid within 60 days" (as our promise) | Art. 45 binds public bodies, not outcomes; practice differs (U1) |
| Saudi midday hours, Qatar hours, "heat-stress compliant" | Unverified, and a compliance claim |
| Etimad, Saudi GTPL, Saudi Evidence Law, UAE 46/2021, UAE 35/2022 citations | Unverified |
| "Data stays in Egypt", "PDPL compliant" | Unchanged from G5 |

---

## 9. Product checklist, sharpened by the text [I]

1. **Independent time.** Stamp submit and sign with server time, and add an
   independent timestamp (for example an RFC 3161 time-stamp authority) on
   each signed PDF hash. This mirrors Decree 109 art. 8(a)'s "independent
   electronic save system, which is not subject to control by the creator".
   Do not claim it meets the decree.
2. **Keep origin, recipient, sent and received times.** Saudi ETL art.
   6(1)(c) lists exactly these. Keep a delivery log of each evening PDF.
3. **Hash plus version history.** Change detection is condition (c) of Egypt
   art. 18 and a weight factor in every Gulf text read.
4. **Named signer, own account.** Shared phones weaken "identifying the
   originator" (Saudi art. 9(4)(c)).
5. **Materials-on-site section.** Decree 692 art. 93 pays 75% of materials
   stored on site after a count. A dated delivery and stock log helps the
   monthly certificate.
6. **"Quantity overrun" flag.** Egypt art. 657 and Saudi art. 470 require
   telling the owner "at once". A flag that drafts a short notice letter for
   the user to send (never auto-sent, never called a notice by us) fits.
7. **Delay-cause field.** Law 182 art. 48 waives delay charges for causes
   outside the contractor's control. Record the cause on the day.
8. **Retention.** Default 13 years (Egypt art. 651 ten years from handover
   plus art. 654 three years), now on verified text.
9. **Later: certified signatures.** ITIDA-licensed certificate (Egypt),
   UAE PASS, Saudi national PKI, for customers who want the statutory
   presumption. Not for launch.

---

## 10. What a lawyer or a follow-up run must still close

1. FIDIC 2017 (2022 reprint): 1.3, 4.20, 6.10, 14.3, 20.2.1 to 20.2.7, from
   a licensed copy.
2. Saudi Law of Evidence (M/43) digital-evidence articles; GTPL (M/128) and
   regulations; Etimad Public Works Contract record clauses. Source:
   laws.boe.gov.sa (unreachable from this session).
3. UAE Decree-Law 46/2021 and 35/2022; Civil Transactions Law art. 880.
   Source: uaelegislation.gov.ae (403 here).
4. Saudi midday ban decision number and 2026 dates (HRSD); Qatar Ministerial
   Decision 17 of 2021 text (Qatar MOL).
5. Egypt: confirm Law 182/2018 and Decree 692/2019 have no later amendments
   to arts. 45 to 48 and 93; confirm what an uncertified signature is worth in
   a commercial dispute. **LAWYER**.
6. Saudi ETL decree number: M/8 (as printed on WIPO's copy) or M/18 (as
   usually cited).
7. Any Saudi ten-year liability rule outside the Civil Transactions Law.

Fixes to make in sibling files: G5 rows 8 and 14 and section 5.3 (Saudi
ten-year rule is not in the CTL); G5 and U3 muqawala range (646 to 667); U3
section 3.1 (the *Obrascon* contract was the Yellow Book; the full clause is
quoted at para 17).

---

## 11. Sources read this run

Official or government-filed texts (A1):

- *Obrascon Huarte Lain SA v HM Attorney General for Gibraltar* [2014] EWHC
  1028 (TCC), UK National Archives, Find Case Law.
  https://caselaw.nationalarchives.gov.uk/ewhc/tcc/2014/1028
- Egypt Law 15 of 2004 (e-signature), ITIDA English translation.
  https://itida.gov.eg/English/Documents/2.pdf
- Egypt Ministerial Decree 109 of 2005 (executive regulations), ITIDA English
  translation. https://itida.gov.eg/English/Documents/4.pdf
- Saudi Electronic Transactions Law (1428H), English, WIPO Lex.
  https://www.wipo.int/wipolex/en/legislation/details/7740
- Saudi Civil Transactions Law, WTO notification IP/N/1/SAU/20 and stamped
  Arabic text. https://www.wipo.int/wipolex/en/legislation/details/22447 ;
  https://ip-documents.info/2024/IP/SAU/24_00767_00_x.pdf
- UAE Federal Law 1 of 2006 (e-commerce and transactions), English, WIPO Lex.
  https://www.wipo.int/wipolex/en/legislation/details/13908
- Qatar Decree-Law 16 of 2010 (e-commerce and transactions), unofficial
  English, WIPO Lex. https://www.wipo.int/wipolex/en/legislation/details/10393
- UAE Government portal, health and safety at the workplace (midday break).
  https://u.ae/en/information-and-services/jobs/Workplace-regulations/health-and-safety-at-workplace
- MOHRE, midday break awareness page.
  https://www.mohre.gov.ae/en/media-center/awareness-and-guidance/midday-break.aspx

Full statute texts on a private legal database (A2):

- Egypt Civil Code, Law 131 of 1948. https://lawhub.info/eg/?p=11319
- Egypt Evidence Law, Law 25 of 1968. https://lawhub.info/eg/?p=11334
- Egypt Commercial Code, Law 17 of 1999. https://lawhub.info/eg/?p=11582
- Egypt Law 182 of 2018 (public contracts). https://lawhub.info/eg/?p=12692
- Egypt Decree 692 of 2019 (regulations of Law 182).
  https://lawhub.info/eg/?p=12694

Weak (D):

- Wikipedia, "Human rights in Saudi Arabia" (midday ban hours).
  https://en.wikipedia.org/wiki/Human_rights_in_Saudi_Arabia
- Wikipedia, "Decennial liability".
  https://en.wikipedia.org/wiki/Decennial_liability

Tried and failed this run: WebSearch (budget used up); laws.boe.gov.sa and
portal.etimad.sa (503 or connection reset); uaelegislation.gov.ae and
uncitral.un.org (403); mol.gov.qa (503); hukoomi.gov.qa and ilo.org project
pages (403); BAILII (bot wall); guessed law-firm FIDIC article URLs (404);
ar.wikisource Civil Code page (404).
