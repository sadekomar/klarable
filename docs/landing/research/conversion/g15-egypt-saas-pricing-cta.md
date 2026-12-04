# G15. How B2B software is priced and sold in Egypt and the Gulf

Track: fill the gap left by C2 (CTA and demo booking), C6 (FAQ, objections,
pricing) and C7 (MENA UX). How do Egyptian and Gulf B2B software companies
show price, currency, unit, trial, billing period, VAT and payment methods, and
how do they ask for contact? What should Klarable copy, and where should it
break the norm?

Researched 4 Dec 2026. Nothing here is a Klarable number. Klarable has no
customers, prices or data yet, and this file invents none.

## Read this first: method and limits

- **Search was not available.** The session's shared web-search budget (200
  searches) was used up before this track started. Every vendor page below was
  read directly by URL on 4 Dec 2026: raw HTML with curl (to pull links,
  currencies, `wa.me` and `tel:` targets) plus WebFetch (a small-model page
  reader) for the visible text. Vendor URLs came from earlier Klarable files
  (C2, C7, K4) and from probing likely domains. A follow-up run with search
  should close the gaps in section 9.
- **WebFetch summaries can garble toggles.** Where a page has monthly and
  yearly toggles, the reader sometimes could not tell which number belongs to
  which period. Those cells are marked "(toggle unclear)". Currencies, WhatsApp
  numbers and phone links were checked in the raw HTML.
- **Geo-pricing.** Some vendors change currency by visitor location (Odoo
  showed CAD to this session; its HTML holds an EGP currency entry). Prices
  seen from this session's location may differ from what a visitor in Cairo
  sees. Marked where relevant.
- **What this file can prove:** what 19 regional and regional-facing vendors
  publish today. **What it cannot prove:** which of those choices convert
  better. No public A/B test or survey of Egyptian SMB software buyers was
  found (search was not possible; see Gaps). Recommendations combine these
  observations with the global evidence already in C2 and C6, and the Egyptian
  economy data in `docs/landing/research/buyers/u1-egypt-market.md`.

Evidence labels (same as C7):

- **A**: primary source, read in full this session (vendor's own page, official rule).
- **B**: reputable research or earlier Klarable file that verified it.
- **K**: background knowledge, not re-checked this session. Verify before publishing.
- **I**: inference.

---

## 1. The answer in twelve lines

1. **Publishing a number is the norm for SMB software in the region, not the
   exception.** 9 of the 16 regional software products show real prices
   (Daftra, Wafeq, Qoyod, Edara, Dexef, Foodics, Zid, Tashyeed, PlanRadar);
   so do Zoho, Odoo and the Egyptian gateway Kashier. The ones that hide price sell to larger firms or bundle hardware
   (Bayzat, ZenHR, Jisr, Rewaa, Bnody, Fawaterak, Opteam). Klarable sells to
   SME contractors. A page with no number puts it in the "big and expensive"
   group that insight #7 says owners fear. (A, I)
2. **Egyptian vendors mostly price in US dollars.** Edara says "all prices are
   in US dollars". Daftra shows $. Dexef sells USD lifetime licences. Only
   Wafeq's Egypt page, Foodics' Egypt page and Kashier price in EGP. After the
   2024 float (pound down over 40%) dollar pricing pushes currency risk onto
   the buyer. (A; FX from u1)
3. **Klarable should break that norm: price in EGP and lock it for 12 months.**
   An Egyptian contractor already carries currency risk on steel, cement and
   fuel (u1). "Priced in pounds, fixed for 12 months" answers a fear no
   competitor addresses. (I, founders decide)
4. **Gulf vendors price in SAR, not USD.** Qoyod, Zid, Jisr and Tashyeed all
   show riyals. PlanRadar, the one global field tool that is priced, offers
   USD, EUR, GBP, AUD and no SAR or AED. When Klarable enters the Gulf, a SAR
   price is expected; it is also a gap PlanRadar leaves open. (A)
5. **Nobody in the set prices per site or per project** (only ProTenders, per 5
   projects, from K4). The units are per company with included users or
   branches (Qoyod, Zoho, Daftra), per user (PlanRadar $32 to $159 per user,
   Odoo, Edara $5 to $12 per user plus a base fee), per branch or bundle
   (Foodics), or per organisation on quote (ZenHR, Bayzat). "Per active site,
   everyone included" is new here and fits how a contractor budgets. (A, I)
6. **14 days is the trial norm; 30 days is the generous outlier.** Daftra,
   Wafeq, Qoyod, Rewaa, Tashyeed and Zoho give 14 days, no card. PlanRadar
   gives 30 days. A daily-report habit needs more than two weeks to show its
   value, and a month matches one payment-claim cycle. Klarable's "one site
   first" should run about 30 days. (A, I)
7. **Annual discounts run 10% to 33%.** Daftra up to 30%, Qoyod up to 20%,
   Edara 20%, Wafeq "2 months free" (about 17%) plus a quarterly option,
   PlanRadar "more than 10%". Foodics sells annual only. If Klarable offers
   yearly, "2 months free" is the familiar frame. (A)
8. **Refund windows exist locally.** Qoyod: 30 days on annual, 7 days on
   monthly. Dexef: "100% money-back" within 7 days. A Klarable "first month
   back" promise has local precedent. (A)
9. **VAT is mostly silent, and that is a gap.** Only Qoyod shows "VAT (15%)" in
   its summary; Zoho says "exclusive of local taxes". Egyptian buyers pay 14%
   VAT (K) and VAT-registered firms need an e-invoice through the Egyptian Tax
   Authority system (A, weak; K for scope). Say "plus 14% VAT, with an
   e-invoice". (A, K)
10. **Payment methods are rarely named.** Qoyod (tamara, SADAD), Foodics (mada,
    Sadad logos), PlanRadar (bank transfer, card, PayPal) and Dexef (electronic,
    bank transfer, cash) are the exceptions. InstaPay caps a transfer at
    EGP 70,000 and EGP 120,000 a day per bank (A), so a yearly invoice may need
    a bank transfer. Name the two that work: bank transfer and InstaPay. (A, I)
11. **WhatsApp is the local SMB contact channel.** Daftra (a sales WhatsApp per
    country and a floating button), Qoyod (WhatsApp labelled "Live chat"),
    Foodics, Dexef (three country numbers), Bnody, Fawaterak (WhatsApp is its
    only number) and Rewaa (prefilled text with the source page, from C2) all
    use it. Enterprise and HR vendors (Bayzat, Jisr, ZenHR, Wafeq, PlanRadar)
    use forms and phones instead. Calendar links are rare: ZenHR ("Let's
    Meet!") and Dexef ("Book an appointment") only. (A)
12. **Reply promises are slow, so a fast one stands out.** Foodics and
    Fawaterak promise contact "within 24 hours"; Edara "within 48 working
    hours". Klarable can promise a WhatsApp reply in working hours within the
    hour, and a slot on the calendar now. (A, I)

---

## 2. Comparison table

All read on 4 Dec 2026. "WA" = WhatsApp. Prices as shown, not converted.

| # | Vendor (country, category) | URL read | Currency | Prices shown | Unit | Trial | Billing | VAT note | Payment methods named | Contact options | Ev. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Daftra** (Egypt and KSA, accounting/ERP, has a contracting page) | https://www.daftra.com/en/plans , https://www.daftra.com/en/contact | $ (no EGP seen) | Basic $30 / $20 a month, Advanced $55 / $41.25, Premium $70 / $50 ("Best Seller") | Per account a month; add-ons per extra user ($7 to $9.33), branch, device | 14 days, "No Credit Card Required", "No Setups" | Monthly or yearly, "Save up to 30%" | None for plans | None for subscription | Sales WA per country (Egypt 0248837601), floating WA button, phones per country with hours "Saturday to Thursday", "10 AM - 6 PM (Cairo)"; "Contact Sales" form; 24/7 support by phone, WA, email | A |
| 2 | **Wafeq** (UAE and KSA, accounting; Egypt edition) | https://www.wafeq.com/en-eg/pricing , https://www.wafeq.com/en/pricing | EGP on /en-eg; USD on global | Egypt: Starter EGP 805 a month (EGP 9,660 a year), Plus EGP 1,155 (13,860), Premium EGP 1,991 (23,900, "Most Popular"), Enterprise "Request pricing". Global: $32 / $39 / $67 | Not stated | "14 days free trial - no credit card needed" | Monthly, quarterly ("12% off"), yearly ("2 months free", "12 months for the price of 10"); Enterprise yearly only | Only "for non-VAT registered businesses" on Starter | None | UAE sales and support phones (+971) even on the Egypt page; "Contact sales"; no WA, no calendar | A |
| 3 | **Qoyod** (KSA, accounting) | https://www.qoyod.com/en/pricing , https://www.qoyod.com/en | SAR (in calculator) | Basic 1,200 a year (1 user, 1 branch), Pro 1,800 (3 users, 3 branches, "Recommended"), Advanced 2,211 "instead of 3,300" (5 users, 5 branches), QEnterprise "Custom pricing" | Per company with included users and branches; add-ons a year: user 240, location 480, POS 600 | 14 days on Basic, no card | Monthly or annual, "Save up to 20%" | Yes: "VAT (15%)" line, "before VAT", "Total including VAT" | tamara, SADAD, "Direct payment" | WA as "Live chat" (wa.me/9668004330088), phone 800 number, "Talk to sales", partner session booking, plan-chooser chat | A |
| 4 | **Rewaa** (KSA, retail POS) | https://rewaa.com/en/pricing | None on page | None | n/a | "Try Rewaa free for 14 days", "no commitments" | n/a | n/a | n/a | "Contact us" buttons; support by phone, email, portal. C2 found WA links with prefilled Arabic text naming the source page | A (C2 for WA) |
| 5 | **Foodics** (KSA, restaurant POS; Egypt page) | https://www.foodics.com/foodics-pricing-egypt/ , https://www.foodics.com/pricing/ , https://www.foodics.com/request-a-demo/ | EGP on Egypt page; USD on main page | Egypt: Basic EGP 2,848.95 / 3,019.89 a month, Advanced EGP 3,733.67 / 3,957.69 (toggle unclear). Main: Starter $684, Basic $900, Advanced $1,500 a year | Bundles (unit not stated; hardware quoted separately) | None | Annual on main page; quarterly or yearly on Egypt page | None | Mada and Sadad logos (Foodics Pay, Saudi) | Demo form, "within 24 hours"; floating WA to a **Saudi** number on the Egypt page; Egypt short code 15796, but the footer Egypt link dials the KSA number | A |
| 6 | **Edara** (Egypt, cloud ERP) | https://getedara.com/pricing.ar.html | USD: "all prices in US dollars" | Basic $29 base + $5 per user a month, Professional $49 + $9 ("most common"), Final $79 + $12 | Base fee plus per user | No trial; "free demo session" | Monthly or annual, "save 20%" | None | None | Demo request form, sales reply "within 48 working hours"; no WA or phone for sales | A |
| 7 | **Dexef** (Egypt, desktop ERP) | https://dexef.com/dexef-softwares-prices-compare-us/ | USD (and riyal mentions) | POS $400, GREEN $700, BLUE $900 ("Best seller"), RED $1,500 | One-time lifetime licence, limited by companies, branches, warehouses | "Try for free" download | Lifetime | None | Electronic payment, bank transfer, cash | WA for Egypt (+20 1000246222), KSA and Iraq; phone; "Book an appointment" form; "100% money-back" in 7 days | A |
| 8 | **PlanRadar** (Austria; Arabic UAE and KSA sites; construction field) | https://www.planradar.com/ae-en/pricing/ , https://www.planradar.com/sa-en/pricing/ | USD default; EUR, GBP, AUD. No AED, SAR, EGP | Basic $32 (1 user), Starter $107, Pro $159 per user a month; Enterprise on quote | Per user; subcontractors free | 30 days, "No credit card required" | Monthly or annual ("Save more than 10%"); 4% "innovation fee" from year 2; one month notice | None | Bank transfer, credit card, PayPal (self-service) | "Book a demo"; contact form with 6 fields (first name, last name, email, company, phone with country code, message) plus consent; UK phone number; Calendly assets loaded | A |
| 9 | **Opteam** (region, construction project controls over WA) | https://opteam.ai/ | None (USD 0 "Offer" in schema, per K4) | None | n/a | "Start free trial" (self signup) | n/a | n/a | n/a | No contact channel on home page; "See how it works" | A |
| 10 | **Bnody** (KSA, ERP with contracting module) | https://bnody.com/ | None | None (pricing page linked, no figures captured) | n/a | Free trial and free demo | n/a | n/a | n/a | Floating WA (api.whatsapp.com, Saudi number), two phones, contact page | A |
| 11 | **Jisr** (KSA, HR and payroll) | https://www.jisr.net/en/pricing | SAR | Only "Monshaat Exclusive offer, starts from 3,000 SAR per year", up to 49 employees | Not stated | None | Annual (offer) | None | None | "Request quotation", "Book demo" (same form), sales and support phones, emails; no WA | A |
| 12 | **ZenHR** (Jordan; KSA, UAE; HR) | https://www.zenhr.com/en/zenhr-pricing | None | None: "Pricing is quoted per organization based on headcount, countries, and bundle" | Per organisation | None | n/a | None | None | "Request Demo", **"Let's Meet!" scheduling link**, sales email, phones for KSA, UAE, Jordan; no WA | A |
| 13 | **Bayzat** (UAE, HR and payroll) | https://www.bayzat.com/ | None | None: "flexible pricing based on your company size, modules needed" | Quote | None; "Get a free demo" | n/a | None | None | Hero form with **one field** ("Company Email Address"); later form: name, company email, company name, contact number; no WA, phone or calendar visible | A |
| 14 | **Zid** (KSA, e-commerce platform) | https://zid.sa/en/pricing/ | SAR | Starter free, Rise 99 SAR a month, Growth 299 SAR, Professional "Let's talk" | Per store | Free plan | Monthly or yearly | None (VAT number in footer) | None | "Contact Sales Team"; no phone or WA on pricing page | A |
| 15 | **Tashyeed** (KSA, contracting SaaS) | https://tashyeed.app/ | SAR (ر.س) | Professional 249 SAR a month ("most requested", "best fit for most contracting companies") | Not stated | 14 days, no card | Monthly | None | None | Saudi mobile, email, contact page | A |
| 16 | **Fawaterak** (Egypt, invoicing and payments) | https://fawaterak.com/ | None | None: "No hidden fees"; percentage "determined according to the industry" | % of payments | "Try it Free" (sign-up) | n/a | None | Accepts "Visa, MasterCard, Meeza, Fawry, Mobile wallets, cash collection" | **WA is the only number** (+20 15 09099497), email, Giza street address, demo form (5 fields: full name, email, company, phone, subject), reply "within 24 hours" | A |
| 17 | **Kashier** (Egypt, payment gateway) | https://www.kashier.io/pricing | EGP | Cards and Meeza "2.75% + EGP 3"; wallets, InstaPay, instalments "quoted by sales" | Per transaction | n/a | "No setup fee, no monthly fee" | "Kashier's fees are VAT-exempt" | Cards, Meeza, wallets, InstaPay, ValU | "Talk to sales" form; support short code 15883, email, chat; no WA | A |
| 18 | **Odoo** (global; many Egypt partners) | https://www.odoo.com/pricing | Geo-priced (CAD to this session; EGP present in page currency data) | Standard and Custom per user a month (toggle unclear); "One App Free" | Per user | Free trial | Monthly or yearly; first-year discount | Not stated | Not stated | Self-serve; partners sell locally | A (geo caveat) |
| 19 | **Zoho Books** (global; Gulf editions, no Egypt edition listed) | https://www.zoho.com/us/books/pricing/ | USD | Free, Standard $15 to $20, Professional $40 to $50, up to Ultimate $240 to $275 a month | Per organisation, users included; extra user $2.50 to $3 | 14 days; free plan | Monthly or yearly | "Prices are exclusive of local taxes" | Not stated | Self-serve | A |

Also in K4 (read earlier, not re-read here): ProTenders (UAE) "from $2,200 a
month for 5 projects", the only per-project price found in the region (B).

### Counts (checked against the table)

- Real prices on the page: Daftra, Wafeq, Qoyod, Foodics, Edara, Dexef,
  PlanRadar, Zid, Tashyeed, Kashier, Odoo, Zoho = **12 of 19**. Regional
  software products only (excluding the payment gateway and the two global
  suites): **9 of 16**.
- No price at all: Rewaa, Opteam, Bnody, Jisr (one offer only), ZenHR, Bayzat,
  Fawaterak = **7**.
- Local currency shown somewhere: Wafeq (EGP), Foodics (EGP), Kashier (EGP),
  Qoyod, Zid, Jisr, Tashyeed (SAR) = **7**. Dollars only: Daftra, Edara,
  Dexef, PlanRadar, Zoho = **5**.
- Free trial or free plan: Daftra, Wafeq, Qoyod, Rewaa, Dexef, PlanRadar,
  Opteam, Bnody, Zid, Tashyeed, Fawaterak, Odoo, Zoho = **13**. Trial length
  stated as 14 days: Daftra, Wafeq, Qoyod, Rewaa, Tashyeed, Zoho = **6**;
  30 days: PlanRadar = **1**.
- WhatsApp as a sales or contact channel: Daftra, Qoyod, Rewaa, Foodics, Dexef,
  Bnody, Fawaterak = **7**.
- A self-booking calendar link: ZenHR, Dexef (appointment form) = **2**;
  PlanRadar loads Calendly scripts but the page shows a form.
- VAT stated on the price: Qoyod (and Zoho's "exclusive of local taxes") = **2**.
- Payment methods named for the subscription: Qoyod, Foodics (logos),
  PlanRadar, Dexef = **4**.

---

## 3. What the table says, theme by theme

### 3.1 To show a number or not

- The split is by buyer size, not by region. SMB tools sold self-serve
  (accounting, POS, e-commerce, small contracting) publish prices. Tools sold
  to HR departments or bundled with hardware (Bayzat, ZenHR, Jisr, Foodics'
  hardware) quote. (A)
- Even the quote-only vendors say **how** they price: ZenHR "per organization
  based on headcount, countries, and bundle"; Bayzat "company size, modules";
  Fawaterak "percentage determined by industry". That matches C6's level C
  ("how pricing works, no number"). (A)
- The two contracting-specific SMB tools in the set both show a number:
  Tashyeed 249 SAR a month, Daftra (with a contracting page) from $20. An
  Egyptian contractor who compares will meet these anchors. (A; K4)
- C6 found NN/g evidence that hiding price reads as evasive and that the first
  site to show a price anchors expectations (C6 E1, E3). Here, the local
  anchors are already set by others. (B)

**For Klarable (I):** C6's "level C now, level B after three founding
companies" is defensible, but in this market it leaves Klarable as the only SMB
contracting tool with no number. Push for a published **founding price** at
launch ("Founding companies: EGP [X] per site a month, fixed for 12 months")
even before a list price exists. This is a real price for a real offer, so it
is not invented.

### 3.2 Currency

- **Egypt:** Egyptian vendors themselves (Edara, Daftra, Dexef) price in
  dollars. Regional vendors that built an Egypt edition (Wafeq, Foodics) price
  in pounds. Payment players (Kashier) price in pounds. (A)
- Why vendors use dollars (I): the pound lost over 40% in the March 2024 float
  and was 53.92 to the dollar on 4 Dec 2026, down 13% in a year (u1, B). A
  dollar price protects the vendor. It moves the risk to a buyer whose own
  contracts are in pounds, and who already loses money when costs track the
  dollar (u1 section 8).
- Saudi: every Saudi vendor shows SAR. PlanRadar does not, despite Arabic
  Gulf sites. (A)
- Note Wafeq's Egypt page shows Egyptian prices but lists UAE phone numbers,
  and Foodics' Egypt page sends WhatsApp to a Saudi number. A local currency
  with a foreign contact reads half-local. (A, I)

### 3.3 Unit

| Unit | Who uses it | Fit for a contractor |
|---|---|---|
| Per user (seat) | PlanRadar, Odoo, Edara (base + per user), Daftra add-ons | Poor: punishes adding the foreman and the client; site staff change often (I) |
| Per company with included users or branches | Qoyod, Zoho, Daftra, Wafeq (likely) | Fair: simple, but does not scale with work |
| Per branch or bundle | Foodics | Branch is the restaurant's "site" |
| Per organisation on quote | ZenHR, Bayzat | Opaque |
| Per project | ProTenders (per 5 projects) | Close to Klarable |
| One-time licence | Dexef | Old desktop model; still sold in Egypt |
| **Per active site, all users** | **Nobody found** | Matches how a contractor thinks: cost per project, recoverable in overheads (I) |

Foodics' per-branch logic is the closest analogue: a restaurant group adds a
branch, a contractor adds a site. (I)

### 3.4 Trial

- 14 days, no card, is the regional default for self-serve tools. (A)
- PlanRadar, the only construction field tool in the set with a stated trial,
  gives 30 days. (A)
- Demo-led vendors (Bayzat, Jisr, ZenHR, Edara, Foodics) give a "free demo"
  instead. (A)
- Klarable is demo-led **and** needs setup with the site team (C6 "how it
  starts"). The fair offer is a set-up pilot on one site for about 30 days, not
  a self-serve 14-day trial. (I, founders decide)

### 3.5 Billing period and refunds

- Monthly plus a yearly discount is near universal. Wafeq also offers quarterly.
  Foodics and Wafeq Enterprise are yearly only. (A)
- Discount framing: "Save up to 20%" (Qoyod), "Save up to 30%" (Daftra), "2
  months free" (Wafeq), "save 20%" (Edara). (A)
- Refunds: Qoyod 30 days annual, 7 days monthly; Dexef 7 days, 100%. PlanRadar
  asks one month's notice and adds a 4% yearly "innovation fee", a clause a
  buyer can read as a hidden increase. (A, I)

### 3.6 VAT and invoices

- Egypt's standard VAT rate is 14% (K, Law 67 of 2016; verify). Saudi 15% (A,
  Qoyod shows it).
- Only Qoyod shows tax on the price. (A)
- Egypt's Tax Authority runs an e-invoicing system that "taxpayer ERP and POS
  systems" integrate with to "register their issued documents" (A, ETA SDK
  page https://sdk.invoicing.eta.gov.eg/). Which firms must issue e-invoices
  and from when is K; ask Klarable's accountant. A contractor's finance team
  will want an e-invoice to book the cost and claim input VAT (K).
- Kashier writes "fees are VAT-exempt" right on the price: a one-line tax note
  is normal and reassuring. (A)

### 3.7 Payment methods in Egypt

- Fawaterak, an Egyptian invoicing and payments company, lists the local mix:
  "Visa, MasterCard, Meeza, Fawry, Mobile wallets, cash collection". (A)
- Kashier charges "2.75% + EGP 3" on cards and Meeza, and quotes wallets and
  InstaPay separately. (A)
- InstaPay (Egypt's instant bank transfer app) limits: "EGP 70,000 per
  transaction. EGP 120,000 daily per bank. EGP 400,000 monthly per bank."
  Fee 0.1%, minimum EGP 0.50, maximum EGP 20 (from 1 April 2025).
  https://www.instapay.eg/ (A)
- So: a monthly Klarable invoice fits InstaPay easily; a yearly invoice for
  several sites may not, and needs a bank transfer. Company-to-company
  payments in Egypt are usually bank transfer or cheque against a tax invoice
  (K; confirm with Mohammed Shoukry). Cards suit owner-paid small accounts.

### 3.8 Contact

- WhatsApp is standard for SMB-facing local vendors: per-country sales
  numbers (Daftra), WhatsApp presented as "Live chat" (Qoyod), floating
  buttons (Daftra, Foodics, Bnody), prefilled text with the source page
  (Rewaa). Fawaterak lists no phone line at all, only WhatsApp. (A)
- Daftra prints hours per country, "Saturday to Thursday", "10 AM - 6 PM
  (Cairo)". This is the only vendor that states hours. (A)
- Calendar self-booking is rare (ZenHR, Dexef). Most demo flows are "fill the
  form, we call you within 24 or 48 hours". (A)
- Forms range from one field (Bayzat hero: company email) to six plus consent
  (PlanRadar). Fawaterak uses five (name, email, company, phone, subject). (A)
- Labels: "Talk to sales" (Qoyod, Foodics, Kashier), "Request a demo" / "Book
  a demo" (Foodics, PlanRadar, Jisr), "Get a free demo" (Bayzat), "Request
  quotation" (Jisr). Nobody names the demo length or the person. (A)
- Broken local details: Foodics' Egypt footer number dials Saudi Arabia. This
  is the kind of slip C7's trust list warns about. (A, I)

---

## 4. Evidence on what Egyptian SMB buyers expect

Honest summary: **no public primary research was found** on Egyptian SMB
software buyers' price, currency or contact preferences, because search was
not possible in this run. What exists:

| What | Source | Strength |
|---|---|---|
| Pound fell from about 30.9 to about 49.5 per dollar in the March 2024 float; 53.92 on 4 Dec 2026; inflation peaked at 38% in Sep 2023 | u1-egypt-market.md (Trading Economics and others) | B |
| "Cash is tight, so software must be cheap to try. A long contract ... is a hard sell" | u1 section 8 (inference from the economy data) | I |
| Contractors run site talk through WhatsApp groups and voice notes | brand/discovery/insights.md, C7 | B (qualitative) |
| 79.3% of people want proof of legitimacy before engaging a business on messaging (22 markets incl. KSA and UAE, not Egypt) | Meta and Kantar, cited in C2 | B |
| Local vendors converge on: dollar or local price shown, 14-day trial, WhatsApp, yearly discount | This file, section 2 | A (behaviour of sellers, not proof of buyer preference) |
| Egypt has a working instant-transfer rail with a EGP 70,000 per transaction cap | instapay.eg | A |

What sellers do is weak evidence of what buyers want: they may all copy each
other. The founders' interviews (`brand/discovery/interview-guide.md`) should
ask the five questions in section 8.

---

## 5. Norms Klarable should follow

1. **Show how pricing works, in plain text, near the CTA.** Every vendor that
   hides a number still explains its unit. (A)
2. **A yearly option framed as "2 months free"** once monthly is live. (A)
3. **A no-card start.** Every trial in the set is card-free. Klarable's pilot
   is set up by the founders, so this is natural. (A)
4. **WhatsApp as a first-class contact**, with an Egyptian +20 number, the
   official glyph, and a prefilled message that carries the source section
   (Rewaa pattern, C2). (A)
5. **Print the working hours in Cairo time** (Daftra). C7 says the private
   sector week is commonly Sunday to Thursday; Daftra says Saturday to
   Thursday. Pick the true one for Klarable. (A, K)
6. **A one-line tax note** next to the price (Kashier, Qoyod). (A)
7. **A refund or exit promise** (Qoyod, Dexef). (A)

## 6. Norms Klarable should break

1. **Break dollar pricing: EGP, fixed for 12 months.** Edara, Daftra and Dexef
   put currency risk on the buyer. Klarable takes it. (I, founders decide;
   check margin against the dollar cost of hosting and tools.)
2. **Break per-seat pricing: per active site, everyone included.** No regional
   vendor does it. It answers "will it cost more when I add the foreman or
   the client's engineer?" (I)
3. **Break the 14-day trial: about 30 days on one site, set up with the team.**
   A daily report proves itself over a month, not two weeks. (I)
4. **Break "Talk to sales": name the founders and the length.** "Book a
   30-minute demo with Omar or Mohammed" (C2). Nobody in the set does this.
   (A for the absence, I for the effect)
5. **Break "we'll call you within 24 to 48 hours".** Offer a calendar slot now
   (only 2 of 19 do) and a WhatsApp reply in working hours within the hour
   (C2 speed-to-lead). (A, B)
6. **Break the foreign-contact slip.** Wafeq (UAE phones on the Egypt page) and
   Foodics (Saudi WhatsApp on the Egypt page) show local prices with foreign
   contacts. Klarable: Cairo address, +20 number, Egyptian WhatsApp. (A, I)
7. **Break silent extras.** No "innovation fee" (PlanRadar), no setup fee, no
   price change mid-contract. State it. (A, I)
8. **Break silence on payment.** Name "bank transfer or InstaPay, against a tax
   invoice". Only 4 of 19 name any method. (A)

---

## 7. Concrete changes to C6 (pricing block) and C2 (CTA)

### 7.1 Replace the C6 section 5.3 draft "How pricing works" block

Plain HTML text, server-rendered, open by default, near the hero CTA and as
the first FAQ answer. Brackets are founder decisions; nothing in brackets
ships until it is true.

> **How pricing works**
>
> - **One price per active site, per month.** A site counts in a month if it
>   sent at least one report. Quiet sites cost nothing.
> - **Everyone on the site is included:** engineers, foremen, project
>   managers, the owner, the client's engineer.
> - **In Egyptian pounds, fixed for [12 months].** No dollar pricing, no
>   increase during your term.
> - **No setup fee.** We set up your first site with your team.
> - **Monthly, stop any month.** Or pay yearly and get [2 months free].
> - **Plus 14% VAT,** with an e-invoice. Pay by bank transfer or InstaPay.
> - **Start with one site for [30 days].** If your engineers aren't sending a
>   report every working day by then, you don't pay.
>
> [Founding companies: EGP [X] per site a month, fixed for 12 months. We take
> [N] in 2027.] / You get the price in writing [within one working day] after
> the demo.

Changes against the C6 draft, and why:

| C6 draft | Change | Why |
|---|---|---|
| "Prices in [EGP], with a tax invoice." | "In Egyptian pounds, fixed for 12 months." + "Plus 14% VAT, with an e-invoice." | Egyptian peers price in USD; the price lock answers devaluation fear (3.2). VAT stated like Qoyod and Kashier (3.6) |
| "[Monthly. Cancel any month.] / [Yearly, paid monthly.]" | "Monthly, stop any month. Or pay yearly and get 2 months free." | "2 months free" is Wafeq's local frame; 10 to 33% is the regional range (3.5) |
| No payment line | "Pay by bank transfer or InstaPay." | InstaPay covers monthly invoices; bank transfer covers yearly ones above EGP 70,000 (3.7) |
| No trial line in the block | "Start with one site for 30 days ..." | 14 days is the norm; 30 days matches PlanRadar and one payment-claim cycle (3.4) |
| Founding price "if adopted" | Publish it at launch | 9 of 16 regional products show a number, including both contracting SMB tools (3.1) |

### 7.2 New and changed FAQ answers for C6 section 4

- **"Which currency? Is VAT included?"** "Egyptian pounds. Prices are before
  14% VAT. You get an e-invoice every month." (Fills C6's FOUNDERS DECIDE row
  "Monthly or yearly? Which currency? Invoice?")
- **"How do we pay?"** "Bank transfer or InstaPay, against the invoice. [Card
  later.]"
- **"Will the price go up?"** "Not during your [12-month] term. We tell you any
  new price [60 days] before it applies."
- **"Do you charge per user?"** "No. One price per active site. Add as many
  people as the site needs."
- **"We work in Saudi Arabia too."** (later) "Gulf prices are in riyals. Ask us
  on WhatsApp."

### 7.3 Typical-scenario table (C6 5.4, level B) units

Keep C6's three rows, but add a currency and VAT note under the table: "Per
month, in EGP, before 14% VAT. Everyone on the site included." Nothing else in
the region shows scenario prices; it would be a first. (A for the absence)

### 7.4 Changes to the C2 CTA chooser

C2 recommends WhatsApp first, then calendar, then email. Keep that order and
add these regional details:

1. **WhatsApp row:** Egyptian +20 number (never a foreign one), label "WhatsApp
   us", subline "Omar or Mohammed reply, Sun to Thu, 10:00 to 18:00 Cairo"
   (hours to be confirmed). Prefilled text: "Hello, I'd like a 30-minute demo
   of Klarable Field. (from: [section])". (Daftra hours, Rewaa source tag)
2. **Pick a time row:** "Pick a time: see free slots this week". Only 2 of 19
   regional vendors offer self-booking, so this is a visible difference.
3. **Email row:** unchanged.
4. **Phone as text** under the three rows, "+20 ...", so a buyer who wants to
   call can. Local vendors all show a phone (A); NN/g says hidden phones read
   as suspicious (C7 E10).
5. **Reply promise in the chooser:** "We reply on WhatsApp within the hour in
   working hours." Foodics and Fawaterak promise 24 hours, Edara 48 working
   hours. Only promise a time the founders can keep (C2).
6. **One pricing line under the main button** (hero and closing section):
   "Priced per active site, in pounds. Everyone included." This answers the
   number-one B2B question at the point of action, which no regional vendor
   does next to its demo button. (I)
7. **Keep the label "Book a 30-minute demo".** Do not adopt the local "Talk to
   sales" or "Request a demo": there is no sales team, and "request" implies
   waiting (C2).
8. **If a form is ever needed** (ads landing page): three fields as C2 says,
   with the contact field "WhatsApp number or email". Bayzat proves a
   one-field start works as a pattern in the region; PlanRadar's six fields
   plus consent is the version to avoid. (A for the patterns, B for field
   evidence in C2)

### 7.5 Machine readability (adds to C6 5.6)

Write units and currency in words in the HTML ("EGP", "per active site per
month", "before 14% VAT"). PlanRadar is the only regional vendor with price
structured data (`unitText: "per user per month"` seen in its HTML). When a
real price is public, add `Offer` with `priceCurrency: "EGP"` and a
`UnitPriceSpecification` with `unitText: "per active site per month"` and
`valueAddedTaxIncluded: false`. Never mark up a price that is not shown.

---

## 8. Founder decisions this file feeds

| Decision | Options | Recommendation |
|---|---|---|
| Show a number at launch? | Level C only / founding price / list price | Founding price at launch |
| Currency | USD (local norm) / EGP | EGP, locked 12 months |
| Unit | Per user / per company / per active site | Per active site, all users |
| Pilot length | 14 days (norm) / 30 days | 30 days, one site, set up together |
| Yearly discount | None / 2 months free | 2 months free, after monthly is live |
| Payment methods to name | Bank transfer, InstaPay, card | Bank transfer and InstaPay now |
| Working hours shown | Sun to Thu / Sat to Thu | Whatever is true |
| Refund promise | None / first month back | Pick per C6 7.2; local precedent exists |

Questions for the customer interviews (add to `brand/discovery/interview-guide.md`):

1. "Do you prefer software priced in pounds or dollars? Why?"
2. "Per user, per project, or one price for the company: which is easier to
   approve?"
3. "Who pays software bills in your company, and how: transfer, InstaPay,
   cheque, card?"
4. "Do you need an e-invoice from a software supplier?"
5. "Would you rather message a supplier on WhatsApp, book a time, or call?"

---

## 9. Gaps (search budget used up; do these next)

1. **Egyptian SMB software buyer research**: any survey by ITIDA, MCIT, the
   Central Bank of Egypt (financial inclusion), Paymob, Fawry or Wamda on how
   SMEs buy and pay for software. None could be found without search.
2. **Egyptian VAT and e-invoice rules for software**: confirm the 14% rate
   applies to SaaS, who must issue e-invoices and e-receipts, and the
   simplified regime for small firms. The ETA pages fetched gave only the SDK
   overview.
3. **Odoo and Zoho partners in Egypt**: their local price lists (EGP or USD)
   and how they sell (WhatsApp, visits). Odoo is geo-priced and showed CAD to
   this session.
4. **Daftra Egypt pricing seen from Egypt**: confirm whether an Egyptian
   visitor sees EGP or $.
5. **Saudi price-display rules**: whether B2B prices must be shown VAT
   inclusive (ZATCA guidance; the Ministry of Commerce page returned 503 in
   C7).
6. **Foodics Egypt toggle mapping** and Edara yearly figures (both unclear in
   what the page reader returned).
7. **More construction-specific local tools** (Egyptian contracting ERPs such
   as ONYX, Al Ameen, and Gulf ones) with public pricing pages.

---

## Sources (all read 4 Dec 2026)

- Daftra: https://www.daftra.com/en/plans , https://www.daftra.com/en/contact , https://www.daftra.com/en
- Wafeq: https://www.wafeq.com/en-eg/pricing , https://www.wafeq.com/en/pricing
- Qoyod: https://www.qoyod.com/en/pricing , https://www.qoyod.com/en
- Rewaa: https://rewaa.com/en/pricing
- Foodics: https://www.foodics.com/foodics-pricing-egypt/ , https://www.foodics.com/pricing/ , https://www.foodics.com/request-a-demo/
- Edara: https://getedara.com/pricing.ar.html
- Dexef: https://dexef.com/dexef-softwares-prices-compare-us/
- PlanRadar: https://www.planradar.com/ae-en/pricing/ , https://www.planradar.com/sa-en/pricing/
- Opteam: https://opteam.ai/
- Bnody: https://bnody.com/
- Jisr: https://www.jisr.net/en/pricing
- ZenHR: https://www.zenhr.com/en/zenhr-pricing
- Bayzat: https://www.bayzat.com/
- Zid: https://zid.sa/en/pricing/
- Tashyeed: https://tashyeed.app/
- Fawaterak: https://fawaterak.com/
- Kashier: https://www.kashier.io/pricing
- Odoo: https://www.odoo.com/pricing
- Zoho Books: https://www.zoho.com/us/books/pricing/
- InstaPay limits and fees: https://www.instapay.eg/
- Egyptian Tax Authority e-invoicing SDK: https://sdk.invoicing.eta.gov.eg/
- Earlier Klarable files: `docs/landing/research/conversion/c2-cta-demo-booking.md`, `c6-faq-objections-pricing.md`, `c7-mena-ux.md`, `docs/landing/research/competitors/k4-mena.md`, `docs/landing/research/buyers/u1-egypt-market.md`
