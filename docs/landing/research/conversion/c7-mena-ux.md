# C7: MENA web UX and trust for klarable.com (Egypt first, then the Gulf)

Track: how Egyptian and Gulf B2B buyers judge a vendor online, English vs
Arabic expectations, WhatsApp Business norms, local trust signals, mobile
share, and device and network realities. Written 4 Dec 2026.

## Read this first: what this file can and cannot claim

- The session's shared web-search budget was used up before this track
  started. Every source below was fetched directly by URL and read on 4 Dec
  2026, or is cited from an earlier Klarable file that verified it. Nothing
  was found by search in this track. Topics that needed search are listed
  under "Gaps" at the end, with what to look for next.
- There is **no published primary research** in the set below on how
  Egyptian or Gulf construction buyers judge a vendor's website. The local
  part of this file combines hard device and network data (strong), global
  trust research (strong, but not local), and background knowledge and
  inference (marked). Treat the marked items as hypotheses for the customer
  interviews in `brand/discovery/interview-guide.md`.

Evidence labels:

- **A**: primary data or an official rule, read in full this session.
- **B**: reputable research firm, qualitative, or not local.
- **C**: one expert's view or a single study.
- **K**: background knowledge, not re-checked this session. Check before
  publishing anything based on it.
- **I**: inference from the evidence.

---

## 1. Summary: twelve things to do

1. **Design for a 360 x 800 Android phone on Chrome first.** That one
   viewport is 18.6% of Egyptian mobile traffic; Android is 83% of mobile
   and Chrome is 81% of all browsing (E3, E4, E5). Test every section,
   every piece of art and every animation at 360 px wide on a mid-range
   Samsung or Oppo, not on an iPhone.
2. **But do not design for the phone only.** Mobile is about 64% of web
   traffic in Egypt and Saudi Arabia and 70% in the UAE, so desktop is still
   about a third (E1). That is consumer-weighted; an owner reading the site
   at his office desk on a weekday is more likely on desktop (I). The hero
   must work in both, and the demo booking must be one tap on a phone.
3. **Keep the page light. Egypt's median mobile speed is about a fifth of
   Saudi Arabia's** (24 Mbps vs 125 Mbps; UAE 442 Mbps) (E2). Today's home
   page is light (about 60 KB of compressed HTML plus about 270 KB of
   scripts, CSS and one 40 KB font, measured 4 Dec). The scroll-art build
   must hold the line: a budget of under 1 MB on first load, art as AVIF or
   WebP or SVG, lazy-loaded below the fold, and Core Web Vitals passing at
   the 75th percentile on mobile (E14).
4. **English is right for the site, but write plain English.** Many
   readers will be Arabic-first engineers reading English as a working
   language (K). Short sentences, common words, the trade's own English
   terms (BOQ, site engineer, daily report, MEP, subcontractor), and no
   idioms or puns that only land for native speakers.
5. **Show that the product works in Arabic, if and only if it does.** The
   brand is English only (`brand/FINAL.md`), but a phone screenshot of a
   daily report with Arabic worker names and an Arabic note, next to the
   clean English PDF, says "this was made for here" in one glance. Never
   claim Arabic support that does not ship.
6. **Put a real, local company in the footer and on /about.** Legal name,
   commercial registration number, tax card number, street address in
   Cairo, a +20 phone number, contact@klarable.com, both founders by full
   name with LinkedIn links. NN/g found people look for exactly this and
   read a hidden phone number as "suspicious" (E9, E10). C3 already
   recommends the footer line; this track adds the Egypt-specific items
   (tax card, +20, Cairo street address, Egyptian working hours).
7. **Make WhatsApp the second door, done the WhatsApp way.** When the
   number goes live, use a `wa.me` link with a prefilled message
   ("Hi, I'd like a demo of Klarable Field") and also print the number as
   text, so a buyer can save it as a contact (E7). Put it on a WhatsApp
   Business account with the company name, hours, address and an away
   message. Do not start conversations with people who have not opted in;
   WhatsApp's policy forbids it (E6).
8. **State hours and reply times in local terms.** "We reply within one
   working day. Sunday to Thursday, 9:00 to 17:00 Cairo time." People
   expect a reply to a form or email within 24 hours (E10). The Egyptian
   private-sector week is commonly Sunday to Thursday (K; confirm with
   Mohammed Shoukry what his buyers keep).
9. **Be honest about the Gulf.** Say "Based in Cairo. Working with
   companies in Egypt now, the Gulf next." Do not show a Riyadh or Dubai
   address, a +966 or +971 number, or Gulf flags until there is a real
   entity and a real person there (E19, E20 on deceptive impressions; I).
10. **Say where customer data lives and who owns it.** In Saudi
    construction, data security and compliance were the largest barrier to
    cloud adoption (E22). Egypt's PDPL is fully enforceable since 1 Nov
    2026 and Saudi PDPL limits cross-border transfers (E20, E21). One plain
    paragraph ("Your reports are yours. Stored on [provider] in [region].
    Export everything any time.") answers the question an owner asks before
    he asks it.
11. **Index for Google, and for Bing because of AI assistants.** Google
    holds 97% of search in Egypt and 96% in Saudi Arabia; Bing holds 1.6%
    and 2.2% (E8). Bing still matters because it feeds several AI
    assistants (K). Set up Google Search Console and Bing Webmaster Tools,
    submit the sitemap, and add a local address and phone on the page,
    which Google lists as a signal of who a site serves (E12).
12. **Build a Google Business Profile and a LinkedIn company page now.**
    NN/g's trust research found every participant checks third-party
    sources and trusts them over a company's own site (E9). With no
    reviews yet, the next best thing is to exist where buyers check: a
    verified Maps listing at the Cairo address and a LinkedIn page that the
    founders post from. LinkedIn reaches 44.6% of Saudi adults and 17.6% of
    Egyptian adults (E15, E16).

---

## 2. Evidence table

| # | Finding | Source | Strength |
|---|---|---|---|
| E1 | Share of web traffic, Nov 2026. Egypt: mobile 63.7%, desktop 33.5%, tablet 2.7%. Saudi Arabia: mobile 64.3%, desktop 34.3%, tablet 1.4%. UAE: mobile 69.8%, desktop 29.3%, tablet 0.9%. | Statcounter: [Egypt](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/egypt), [Saudi Arabia](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/saudi-arabia), [UAE](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/united-arab-emirates) | A (page views on sites with Statcounter; consumer-weighted, not B2B) |
| E2 | Median download speeds, start of 2025 (Ookla via DataReportal). Egypt: mobile 24.17 Mbps, fixed 76.67 Mbps. Saudi Arabia: mobile 124.61, fixed 116.96. UAE: mobile 441.89, fixed 300.65. | DataReportal Digital 2025: [Egypt](https://datareportal.com/reports/digital-2025-egypt), [Saudi Arabia](https://datareportal.com/reports/digital-2025-saudi-arabia), [UAE](https://datareportal.com/reports/digital-2025-united-arab-emirates) | A (Ookla's own index page could not be fetched this session; figures are almost two years old) |
| E3 | Egypt mobile OS, Nov 2026: Android 83.4%, iOS 16.5%. Saudi Arabia: Android 60.6%, iOS 39.4%. | Statcounter: [Egypt](https://gs.statcounter.com/os-market-share/mobile/egypt), [Saudi Arabia](https://gs.statcounter.com/os-market-share/mobile/saudi-arabia) | A. Note: `brand/research/06` cited 88 to 91% Android for Jun to Aug 2026 from the same source. The share moves month to month; the point (Android-dominant in Egypt, mixed in Saudi) holds. |
| E4 | Egypt mobile vendors, Nov 2026: Samsung 24.3%, Oppo 18.5%, Apple 16.5%, Xiaomi 13.3%, Realme 7.7%, Infinix 4.2%. | [Statcounter](https://gs.statcounter.com/vendor-market-share/mobile/egypt) | A |
| E5 | Egypt top mobile viewports, Nov 2026: 360x800 18.6%, 414x896 9.2%, 384x832 7.0%, 393x873 4.2%, 360x780 3.6%, 412x915 2.9%. Browsers (all platforms): Chrome 80.6%, Safari 8.7%, Edge 3.5%, Firefox 2.6%, Samsung Internet 2.3%. | Statcounter: [resolutions](https://gs.statcounter.com/screen-resolution-stats/mobile/egypt), [browsers](https://gs.statcounter.com/browser-market-share/all/egypt) | A |
| E6 | WhatsApp Business policy: businesses may message people only with "opt-in permission from the recipient"; outside a 24-hour window that "opens and resets with each user message", only approved templates may be sent; automated replies must offer a path to a human, phone, email or form. | [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) | A (official rule) |
| E7 | Click to chat: `https://wa.me/<number>` with the full international number and no zeros, brackets or dashes; prefilled text with `?text=urlencodedtext`. | [WhatsApp Help Center](https://faq.whatsapp.com/5913398998672934) | A (official) |
| E8 | Search share, Nov 2026. Egypt: Google 97.4%, Bing 1.6%, Yandex 0.7%. Saudi Arabia: Google 96.3%, Bing 2.2%, Yandex 1.1%. | Statcounter: [Egypt](https://gs.statcounter.com/search-engine-market-share/all/egypt), [Saudi Arabia](https://gs.statcounter.com/search-engine-market-share/all/saudi-arabia) | A |
| E9 | Four factors of trust (Nielsen 1999, reconfirmed in a 2016 study in Singapore with both Western and Asian users): design quality, upfront disclosure, complete and current content, connection to the rest of the web. Every participant would read reviews before hiring, and trusted third-party reviews over on-site testimonials. A misspelling: "This is their face to the world." | [NN/g, Trustworthy Design](https://www.nngroup.com/articles/trustworthy-design/) | B (qualitative; the cross-cultural finding is the useful part for MENA) |
| E10 | Contact pages: users still look for address, phone and email; hiding the phone makes a company seem "suspicious"; forms make users feel they give up control; most expect a reply to email or forms within 24 hours; a full address helps local search. | [NN/g, Contact Us pages](https://www.nngroup.com/articles/contact-us-pages/) | B |
| E11 | About pages: users want to know what the company does, where it is based, and who the people are; real photos of staff raise trust; "corporate speak and stock photography" lower it; layouts that fail on mobile hurt trust. 20 users, 3 rounds over a decade, 85 guidelines (2019). | [NN/g, About Us information](https://www.nngroup.com/articles/about-us-information-on-websites/) | B |
| E12 | Google: ccTLDs are a strong country signal and .com needs other signals; server location "is not a definitive signal"; "local addresses and phone numbers on the pages" count as signals; "Don't use IP analysis to adapt your content"; no automatic redirects by assumed language. | [Google Search Central, multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) | A (official) |
| E13 | hreflang must be reciprocal and fully qualified; x-default is for language-selector or fallback pages. | [Google Search Central, localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) | A (official) |
| E14 | Core Web Vitals, judged at the 75th percentile of page loads, split by mobile and desktop: LCP within 2.5 s, INP 200 ms or less, CLS 0.1 or less. | [web.dev, Web Vitals](https://web.dev/articles/vitals) | A (official) |
| E15 | LinkedIn, early 2025. Egypt: 13.0M members, 17.6% of adults, 68.8% male, +30% in a year. Saudi Arabia: 11.0M members, 44.6% of adults, 76.3% male. These are registered members, not active users. | DataReportal: [Egypt](https://datareportal.com/reports/digital-2025-egypt), [Saudi Arabia](https://datareportal.com/reports/digital-2025-saudi-arabia) | A (LinkedIn ad tools, as reported) |
| E16 | Egypt, early 2025: 96.3M internet users (81.9%), 116M mobile connections, Facebook ad reach 48.7M, YouTube 50.7M, Instagram 20.1M. Saudi Arabia: 33.9M internet users (99%), 48.1M mobile connections (140% of population). | DataReportal: [Egypt](https://datareportal.com/reports/digital-2025-egypt), [Saudi Arabia](https://datareportal.com/reports/digital-2025-saudi-arabia) | A |
| E17 | klarable.com home page, measured 4 Dec 2026: about 60 KB compressed HTML, about 270 KB of JS, CSS and one 40 KB WOFF2 font, `lang="en"`, no hreflang, no `<img>`, contact by `mailto:` only (12 mailto links, no phone, no WhatsApp). | Measured with curl from this session | A (snapshot) |
| E18 | Gulf SMEs buy software and keep using paper; adoption is won by implementation and time. "Trust is not something you can force on people." | [Wamda, 2 Nov 2026](https://www.wamda.com/2026/11/gulf-businesses-buy-software-using-paper), via C3 E31 | C |
| E19 | Egypt Consumer Protection Law 181/2018 treats as deceptive anything that creates a false or misleading impression. | Via C3 E26: [Law 181/2018](https://eg.andersen.com/wp-content/uploads/2025/07/Law-No.-181-of-2018.pdf) | Official, via C3 |
| E20 | Egypt PDPL 151/2020 fully enforceable from 1 Nov 2026 (licence, DPO, 72-hour breach notice, transfer limits). | Via C3 E27: [A&O Shearman](https://www.aoshearman.com/en/insights/ao-shearman-on-data/egypt-personal-data-protection-law-grace-period-ends-and-full-compliance-is-required) | Official, via C3 |
| E21 | Saudi PDPL fully enforceable since 14 Sep 2024, with cross-border transfer rules. | Via C3 E28: [Clyde & Co](https://www.clydeco.com/en/insights/2024/09/saudi-arabia-s-personal-data-protection-law-become) | Official, via C3 |
| E22 | In Saudi construction, data security and compliance were the biggest barrier to cloud adoption (43.7% of variance). | Via C3 E32: [Springer 2025](https://link.springer.com/article/10.1007/s44196-025-01101-1) | C (one study) |

---

## 3. Device and network: what the page must survive

### 3.1 The visitor's phone

The typical Egyptian visitor on a phone is on an Android handset from
Samsung, Oppo, Xiaomi, Realme or Infinix, in Chrome, at 360 px wide
(E3 to E5). Many of these are mid-range or budget devices with slower CPUs
than a recent iPhone (K). Saudi and UAE visitors are much more often on
iPhones (39% iOS in Saudi Arabia, E3) and on far faster networks (E2).

What this means for a Granola-style scroll page:

- **Base width 360 px.** Headlines must fit without breaking a word mid-line
  at 360 px. Test long words the site uses ("subcontractors", "Klarable
  Field", "consultants") at the hero size.
- **Art must still read at 360 px.** A wide illustration that becomes a
  postage stamp on a phone loses its job. Plan a portrait crop or a mobile
  composition for each piece, not a scaled-down desktop one (I).
- **Animation on a slow CPU.** Scroll-linked motion that is smooth on a
  MacBook can stutter on a budget Android (K). Rules:
  - Animate only `transform` and `opacity`. No layout-shifting scroll
    effects; they also hurt CLS (E14).
  - Test with Chrome DevTools CPU throttling at 4x or 6x, and on one real
    budget Android before shipping.
  - Respect `prefers-reduced-motion`.
  - Keep INP under 200 ms (E14): no heavy JavaScript on scroll.
- **Sunlight and small screens.** Site engineers and owners read phones
  outdoors. High contrast text, no thin light-grey body copy (K;
  also in `brand/research/06` §3.1).

### 3.2 The network

Egypt's median mobile download (24 Mbps, early 2025) is fine for a
well-built page but leaves no room for waste, and medians hide the slow
tail: a site visit, a basement, a crowded cell (I). Mobile data in Egypt is
largely prepaid bundles, so a heavy page also costs the visitor money (K).

Budget for the landing page (I, informed by E14 and E17):

| Item | Budget |
| --- | --- |
| First load, total transfer, mobile | under 1 MB; aim for 600 KB |
| Largest Contentful Paint, 75th percentile, mobile | under 2.5 s |
| Hero art | SVG or AVIF, under 100 KB, no video in the hero |
| Below-the-fold art | lazy-loaded, AVIF or WebP with width-based `srcset` |
| Video | none on first load; if used, poster image plus click to play |
| Fonts | 2 files at most on first load, WOFF2, subset to Latin |
| Third-party scripts | none that block rendering; no chat widget on first load |

The current page already fits this budget (E17). The risk is the redesign.
Add a performance check (Lighthouse CI or a bundle-size check) to the PR
checklist for `apps/website` so the scroll page does not quietly grow to
5 MB (I).

### 3.3 Desktop still matters

About a third of traffic is desktop in Egypt and Saudi Arabia (E1), and that
is across all sites, including consumer browsing. A general manager who
gets a link from a peer on WhatsApp may open it on his phone first and come
back on a laptop to look properly (I). So:

- The desktop layout is where the craft shows. Do not ship a stretched
  phone layout.
- The demo action must be easy in both: on desktop, the email address
  visible and copyable (many office users have no mail app wired to
  `mailto:`, K); on phone, one tap to email or WhatsApp.

---

## 4. Language: English site, Arabic-first readers

### 4.1 Why English is fine

The brand decision is English only (`brand/FINAL.md`). For the buyer, this
is defensible: engineers in Egyptian and Gulf contracting companies work in
English for drawings, BOQs, submittals and contracts, and code-switch
English terms into Arabic speech (`brand/research/06` §3.1, K). Global
construction software (Procore, Aconex, Primavera) is English (K). An
English site does not look foreign to this buyer; a badly built site does.

The risk is different: `brand/discovery/insights.md` #7 says big English
software reads as "not for us". The answer is not Arabic copy on the site;
it is making the site obviously about their sites, their roles and their
problems (I).

### 4.2 How to write English for these readers

Rules (I, from K about second-language readers, consistent with NN/g's
"plain language" finding in E11):

- **One idea per sentence.** Short sentences survive a second-language read
  and machine translation (some visitors will press Chrome's Translate
  button; Chrome is 81% of Egyptian browsing, E5).
- **Use the trade's English, not marketing English.** "Daily site report",
  "manpower", "equipment", "site engineer", "project manager", "owner",
  "consultant", "subcontractor", "BOQ", "MEP". These are the words they
  already use in English.
- **No idioms, puns or cultural references that need native English.**
  "Close the day" is already banned in `FINAL.md`; apply the same test to
  every headline: would it survive Google Translate into Arabic and still
  mean the same thing?
- **Numbers as digits, units spelled clearly**, dates as "4 Dec 2026", not
  "12/4" (ambiguous between US and local formats, K).
- **Names local.** Sample data in screenshots uses Egyptian and Gulf names,
  sites and districts (invented, per `CLAUDE.md` rules on customer data).

### 4.3 Showing the product speaks Arabic (only if it does)

The fastest local signal on an English page is a product screenshot that
shows Arabic where it naturally appears: worker names, a note from the
foreman, a site name. Paired with the clean English PDF the owner gets, it
shows "the foreman can write in Arabic, the owner gets a clean report" in
one image (I). If the app does not support Arabic input and RTL display at
launch, do not show this; say nothing rather than overclaim (E19).

### 4.4 Technical language settings

- Keep `<html lang="en">` (already set, E17).
- No hreflang is needed while there is one language (E13). If an Arabic
  page is added later, add reciprocal hreflang (`en`, `ar`, and possibly
  `ar-SA` vs `ar-EG` if the copy differs) and a visible language link. Do
  not redirect by IP or browser language (E12).
- `klarable.com` is a gTLD, so country targeting comes from content: the
  Cairo address, +20 phone and Egyptian context on the page (E12).

---

## 5. WhatsApp: the second door

### 5.1 Why it matters here

Daily site talk in Egyptian contracting runs on WhatsApp groups
(`brand/discovery/insights.md` #1, K). Buyers are used to reaching a
supplier on WhatsApp first (K; not verified with data this session, see
Gaps). Omar has already planned WhatsApp as a later CTA. This section is
how to do it right when it goes live.

### 5.2 Rules from WhatsApp itself

- **Inbound is fine; cold outbound is not.** A visitor who taps a
  `wa.me` link and writes first opens a 24-hour window in which Klarable
  can reply freely. Starting a conversation needs opt-in and, on the
  Business Platform, an approved template (E6).
- **Automation must hand off to a human.** A bot can greet, but must offer
  a person, phone, email or form (E6). For a two-founder company, simply
  answer as a person.
- **Link format:** `https://wa.me/20XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20Klarable%20Field`
  (international number, no leading zero, no plus, no spaces) (E7).

### 5.3 How to show it on the page (I)

- A WhatsApp button next to the email button, same weight as secondary, with
  the official WhatsApp glyph (follow Meta's brand rules, K) and the label
  "WhatsApp us".
- **Also show the number as text** (+20 1XX XXX XXXX). People save
  suppliers as contacts, and NN/g found hiding a phone number reads as
  suspicious (E10).
- Prefill the message so the first message is not blank, and include the
  page it came from if useful ("...from the pricing page").
- State hours next to it: "Sunday to Thursday, 9:00 to 17:00 Cairo time.
  We reply within a working day." (E10 on stated response windows.)
- Use a **WhatsApp Business account** (the free app is enough at this
  stage) with: company name "Klarable", the logo, the Cairo address,
  website, email, business hours, a greeting message and an away message
  (K: these are standard Business app features). Consider Meta's
  verification for businesses once eligible (K; check current terms).
- Do not use a founder's personal number. If someone leaves, the number
  stays with the company (I).
- Do not add a floating WhatsApp chat bubble widget. They often load
  third-party scripts and cover content on a 360 px screen (I). A plain
  link does the same job with zero weight.

### 5.4 Email stays

`mailto:` links are the only contact today (E17). Keep them, but on
desktop also show the address as selectable text with a copy button,
because a `mailto:` click does nothing useful on a machine without a mail
app configured (K).

---

## 6. Local trust signals

C3 covers trust with zero customers in depth. This section lists only what
is specific to Egypt and the Gulf.

### 6.1 Egypt (now)

| Signal | Why it matters here | Where on the site |
| --- | --- | --- |
| Legal company name and form (for example "Klarable LLC") | Answers "is this a real company?"; small vendors that vanish are a known fear (insights #6) | Footer, /about, /legal |
| Commercial Registration number (السجل التجاري) | The standard proof of a registered Egyptian business; procurement teams ask for it (K) | Footer, /legal |
| Tax Card number (البطاقة الضريبية) and VAT registration if registered | Buyers need it to issue POs and pay invoices; showing it early says "we can be a supplier" (K) | /legal, and in the demo follow-up email |
| Full street address in Cairo, with district | NN/g: users read the contact page as the HQ source; Google uses it as a local signal (E10, E12) | Footer, /about, contact block |
| A +20 phone number, as text | NN/g: hidden phone reads as suspicious (E10) | Contact block, footer |
| Founders with full names, photos, roles, LinkedIn | NN/g: real people raise trust (E11); "founders who have been on sites" (insights #6) | /about, near the demo CTA |
| Egyptian working week and Cairo time | Shows the company runs on the buyer's calendar (I) | Contact block, booking |
| Google Business Profile at the Cairo address | Third-party presence; shows on Maps when a buyer checks (E9) | Off-site; link from footer optional |
| LinkedIn company page with posts | Third-party presence; LinkedIn reaches 13M members in Egypt (E15) | Off-site; link in footer |
| Domain email (contact@klarable.com) | Already in place; a Gmail address would undo the rest (K) | Everywhere |

Do not show a logo of a ministry, an "Egyptian-made" badge, or a
certification you do not hold. Under Egypt's consumer law a misleading
impression is the offence, not only a false fact (E19).

### 6.2 Gulf (later, and only when real)

Gulf buyers, especially Saudi, tend to prefer vendors with a local legal
presence, local support hours and, for some buyers, a local contact who
speaks their dialect (K, I; not verified this session). Saudi procurement
also weights local presence through local-content and Saudization rules
(K). Klarable should not imitate any of this before it exists.

When it is real, add (K, check each before use):

- The Saudi Commercial Registration number and the foreign-investment
  licence if applicable, or the UAE trade licence number and emirate.
- A +966 or +971 number and a local address.
- Hosting and data-transfer statement that answers Saudi PDPL questions
  (E21, E22).
- A Gulf Arabic register for any Arabic material; Egyptian dialect can read
  as foreign in Saudi Arabia (`brand/research/06` §3.1).

Until then, the honest line already on the site ("Cairo. Egypt first, then
the Gulf.") is the right one. Make it slightly more concrete: "Based in
Cairo. Working with companies in Egypt now; the Gulf next." (I)

### 6.3 Data and ownership, said locally

Write one short block, visible from the home page (I, from E20 to E22):

> Your reports belong to your company. We store them on [provider] in
> [region]. You can export every report as PDF and data at any time. We
> follow Egypt's Personal Data Protection Law.

Fill the brackets only with facts. If the PDPC licence is pending, do not
say "licensed"; say "We are registering with Egypt's data protection
centre" or leave the sentence out (E19, E20).

---

## 7. How these buyers check a vendor online (model, mostly inference)

No primary study was found for this exact audience. Combining insights #6
and #7, NN/g's trust factors (E9 to E11), the channel data (E15, E16) and
background knowledge, the likely path for an Egyptian contracting owner is
(I):

1. **Hears of Klarable from a person**: a peer, a consultant, an Odoo
   partner, a LinkedIn post, a WhatsApp forward.
2. **Opens the link on his phone**, often inside WhatsApp's in-app browser
   or Chrome (E3, E5). He gives it seconds. He needs to see: what it is
   (daily site reports), who it is for (contractors like him), and that it
   looks serious (design quality, E9).
3. **Checks if the company is real**: footer, /about, the founders' names,
   maybe the founders on LinkedIn, maybe Google Maps (E9 to E11).
4. **Looks for the price.** NN/g's "upfront disclosure" factor (E9) applies:
   if there is no price, say why and what affects it ("Priced per active
   site. We'll quote in the demo.") rather than saying nothing. C2 and C3
   cover this; the local point is that negotiated pricing is normal here
   (`brand/research/06` §3.1), so "we'll quote" does not read as hiding (I).
5. **Contacts on the channel he trusts**: WhatsApp or a phone call before
   email, in Egypt (K). This is why section 5 matters.
6. **Asks his site engineer** whether the app is usable. The engineer may
   visit the site too, on a phone, and judges the app screenshots (I).

Design the page so steps 2, 3 and 5 can each be done in under 30 seconds on
a 360 px phone.

Test these steps in the first five customer interviews (questions to add to
`brand/discovery/interview-guide.md`):

- "When you hear about new software, how do you check if the company is
  real?"
- "Would you message a supplier on WhatsApp, call, or email first?"
- "Does it matter to you if the website is in English or Arabic?"
- "Would you open a link like this on your phone or your laptop?"
- "What would you need to see before you give a company your project
  data?"

---

## 8. Search and AI assistants: the local angle

- Google is effectively the only search engine in Egypt and Saudi Arabia
  (E8). Rank there first.
- Bing's direct share is small (E8), but submit to Bing Webmaster Tools and
  use IndexNow anyway; Bing's index feeds several AI assistants (K). This
  matters for Omar's goal of being recommended by AI.
- Put "Cairo, Egypt" and the industries (contractors, MEP, facades,
  equipment rental) in plain text on the page, plus `Organization` and
  `LocalBusiness` structured data with the address, phone, founders and
  `sameAs` links to LinkedIn and the Google Business Profile (E12; schema
  details in the SEO track).
- Do not create thin city pages ("Klarable Riyadh", "Klarable Dubai")
  without a real presence; they are low-quality pages and misleading (I).

---

## 9. Calendar and timing

- Working week: Egypt private sector commonly Sunday to Thursday, Friday
  off, some firms half-day Saturday; Saudi Arabia Sunday to Thursday; UAE
  federal Monday to Friday since 2022 (K, verify). Show hours in Cairo time
  and say "Sunday to Thursday" now.
- Ramadan (expected around mid-February to mid-March 2027, K) shortens
  working hours and shifts activity to evenings. Plan launches and outreach
  around it; do not run jokes about it (`brand/research/06` §4).
- Egypt observes daylight saving time again (since 2023, K). If a booking
  tool is added, use the `Africa/Cairo` time zone, not a fixed UTC offset.

---

## 10. What to check in the current site (from E17)

| Item | Now | Change |
| --- | --- | --- |
| Contact options | `mailto:` only | Add visible email text with copy; add +20 phone; add WhatsApp when live |
| Address | "Cairo. Egypt first, then the Gulf." | Full street address and legal line in footer |
| Legal | No CR, tax card, privacy page | Add (C3 has the full list) |
| Hours | None | "Sunday to Thursday, 9:00 to 17:00 Cairo time" |
| Weight | About 330 KB compressed, fine | Keep under 1 MB after the redesign; add a size check to CI |
| Language tag | `lang="en"` | Keep; no hreflang needed yet |
| Structured data | Not checked in this track | Organization with address, phone, founders, sameAs |

---

## 11. Gaps (not researched; search budget ran out)

Search next, in this order:

1. **WhatsApp business use in Egypt and the Gulf**: Meta or WhatsApp
   statements on business messaging in Egypt; Northwestern University in
   Qatar's "Media Use in the Middle East" survey (mideastmedia.org was down
   for maintenance when fetched); Arab Social Media Report. Need a number
   for "share of people who contact businesses via WhatsApp".
2. **Arabic vs English preference for B2B content** in Egypt and the Gulf:
   any study by Google MENA (Think with Google), Arab Youth Survey (now
   under Burson), or academic work on bilingual web preference.
3. **Saudi disclosure rules for websites**: Saudi E-commerce Law (2019)
   and its implementing regulation on displaying the CR number and
   address; the Saudi Business Center's e-commerce verification. The
   Ministry of Commerce page returned 503 this session.
4. **Egyptian B2B procurement norms**: what documents a contractor's
   procurement asks a software vendor for (CR, tax card, VAT, bank letter);
   confirm with Mohammed Shoukry, who will know faster than any search.
5. **Current Ookla Egypt speeds** for late 2026 (speedtest.net blocked the
   fetch) and data on prepaid bundle prices.
6. **Mobile vs desktop for B2B specifically** in MENA: Statcounter is all
   traffic. Klarable's own analytics after launch will answer this better
   than any study; set up privacy-respecting analytics with device split.
7. **Verification of all K items** in sections 5, 6 and 9 (work week, tax
   card practice, WhatsApp Business features, Meta verification terms).
