# C2. CTAs and demo booking

Track: wording, placement, repetition, sticky CTAs, form length, calendar vs email vs WhatsApp, speed to lead, friction for B2B demos, and MENA where WhatsApp dominates.

Researched 4 Dec 2026. Every claim has a source and an evidence rating. Nothing here is a Klarable number; Klarable has no customers or data yet.

Evidence ratings used below:

- **Strong**: controlled study, large eyetracking or lab study, standards body, or large independent survey with stated method (NN/g, Baymard, Google/CHI, W3C, Gartner).
- **Moderate**: large observational dataset from a vendor, or a commissioned survey with stated method (Chili Piper, Meta/Kantar, the HBR lead audit).
- **Weak**: single A/B test, case study by the firm that ran it, vendor blog, anecdote.

---

## 1. The answer in ten lines

1. Keep one primary action, worded the same everywhere: **"Book a 30-minute demo"** (short form on small screens: "Book a demo"). It names the action and the cost in time. Do not use "Contact us" or "Get started".
2. One button, one small chooser: **WhatsApp first (once there is a number), then "Pick a time" (calendar), then email**. The current modal already does this shape. Three options is fine; choice overload is not a real risk at three.
3. Put the button in a compact sticky header, the hero, after each proof section, and in a closing section. About five placements on a long scroll page, all identical.
4. Add a second, no-commitment action that is not a sales call: **the interactive "Try it" phone and an ungated sample evening PDF**. Most B2B buyers now prefer to look without a rep first.
5. No form for now. If a form ever appears, it is three fields at most, and the contact field is "WhatsApp or email".
6. Calendar: open it on click (popup or separate page), never inline on the home page. Show both founders' free time pooled, in the visitor's time zone, on the local work week, with same and next-day slots.
7. Speed to lead is the biggest lever we control: answer WhatsApp within minutes in working hours and within one hour at worst. Set WhatsApp Business greeting and away messages so nobody waits in silence.
8. Say what happens next, right in the chooser: who replies (Omar or Mohammed by name), how fast (only a time you can keep), and what the 30 minutes contain.
9. Trust before contact: a WhatsApp Business profile with the logo, klarable.com, and the same email; an indexable `/demo` page; Organization schema with a contactPoint.
10. Measure every placement and channel from day one, but do not A/B test yet. Traffic is too low for valid tests; watch real sessions and ask every lead how they found us.

---

## 2. What the site does today

From `apps/website/src/lib/copy.ts` and `components/site/contact-button.tsx`:

- Label: `CTA_LABEL = "Book a 30-minute demo"`; the small header button shows "Book a demo" on phones.
- The button opens a native `<dialog>` titled "Talk to Omar or Mohammed." with the email shown in full, a WhatsApp row (hidden while `CONTACT.whatsapp` is null), "Write an email" (mailto with subject), and "Copy the email". Note: "Tell us your company and how many sites you run."
- The button is used in about 26 places across components.

This is already a good base. It avoids the bare-mailto trap (a mailto link does nothing on a computer with no mail client) and puts real names on the contact. The gaps are: no WhatsApp number yet, no calendar option, no stated reply time, no desktop path into WhatsApp, no tracking per placement, and no indexable demo page.

---

## 3. Wording

### What the evidence says

- **Specific labels beat vague ones.** NN/g's "Learn More" article (Katie Sherwin, 2015) says generic labels give "poor information scent", create uncertainty about what happens next, and fail screen-reader users who hear links out of context. Front-load the keywords. *Strong (guidance from usability research).* https://www.nngroup.com/articles/learn-more-links/
- **Most B2B sites are vague.** Navattic coded 5,625 US B2B SaaS sites (Dec 2020): about 40% used a demo CTA, 12% a trial CTA, and **47% a non-specific one ("contact us", "get in touch")**. Being specific is itself a way to stand out. *Moderate (large sample, vendor, no wording frequencies published).* https://www.navattic.com/blog/saas-cta-analysis
- **What construction software uses.** Fetched live on 4 Dec 2026: Procore "Request a demo", Fieldwire "Request Demo" plus "Get Started Free", Raken "Schedule Demo", Buildertrend "Schedule a demo" plus "Watch demo now", Foodics (Saudi) "Request a Demo". Nobody in the category states the length of the demo. "Book a 30-minute demo" says the cost up front, which none of them do. *Observation, not evidence of effect.*
- **"Request" vs "Book".** "Request" implies the visitor asks and waits for approval. "Book" implies they get a slot. With a calendar behind it, "Book" is literally true. No controlled test found on this pair. *Reasoning, no data.*
- **First person ("my") vs second person ("your").** Michael Aagaard (ContentVerve) reported a 90% lift for "Start my free trial" over "Start your free trial" and said he saw 30 to 90% lifts across sites; also "Create My Account" beat "Create Your Account" by about 25%. Single-site tests, no sample sizes published. *Weak.* https://marketingexperiments.com/?p=12262 , https://clickz.com/me-vs-you-how-pronouns-affect-click-conversion-rates/32596/
- **Tour vs demo.** In an Unbounce-hosted case, FORM's "Take a Tour" cut cost per lead almost in half against "Request a Demo" in ABM ads. Free-trial CTAs got nearly double the click rate of demo CTAs in non-branded search, while demo CTAs converted better after the click. *Weak (single cases, vendor-reported).* https://www.navattic.com/blog/saas-ab-testing-examples , https://martech.org/free-trial-vs-demo-whats-more-effective-in-b2b-saas-ads
- **Buyers want to look before they talk.** Gartner: 61% of B2B buyers prefer a rep-free buying experience (632 buyers, Aug to Sep 2024, release 25 Jun 2025), rising to 67% (646 buyers, Aug to Sep 2025, release 9 Mar 2026). The same releases say buyers still want a seller for "contextual" questions such as whether it fits their company, and 69% found the vendor website and the seller saying different things. *Strong (large survey with method).* https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience , https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience

### Recommendations

- **Primary, everywhere:** "Book a 30-minute demo". Phone header: "Book a demo". Do not vary it by section ("Let's talk", "Get in touch", "See it live" in different places). NN/g's point about repeated labels cuts both ways: identical labels must mean identical destinations, and different labels make visitors wonder if they are different things.
- **Secondary, no sales call:** "Try it on a phone" (scrolls to the interactive demo) and "See a sample evening report" (opens an ungated PDF of an invented site). The PDF is the product's single best artefact: it is what the owner gets every evening. It answers the Gartner "I want to look first" buyer, and it gives AI assistants and search engines something concrete to cite.
- **Microcopy under the primary button** (one line, every claim must stay true):
  - "30 minutes on a call or WhatsApp video. We show Field on a sample site."
  - or "With Omar or Mohammed, the founders. No slides."
  - Do not write "free" unless pricing context makes it needed; do not write "no credit card" (there is no card).
- **Do not** test "my" vs "your" now. It does not fit "Book a demo" anyway.

---

## 4. Placement and repetition

### What the evidence says

- **Attention is front-loaded but not limited to the top.** NN/g's 2018 eyetracking: 57% of page-viewing time above the fold (down from 80% in 2010), 74% in the first two screenfuls, and a sharp drop after the fold remains. *Strong.* https://www.nngroup.com/articles/scrolling-and-attention/
- **Long pages work when the offer needs explaining, and they need the action repeated.** Conversion Rate Experts' Moz test: a page six times longer than the control lifted sales 52% on more than 5,000 visitors. *Weak to moderate (single test, published by the firm that ran it).* https://conversion-rate-experts.com/moz-case-study/
- **Where people look for contact.** NN/g: users look for contact in the top right and in the footer. *Strong.* https://www.nngroup.com/articles/contact-us-pages/
- **Granola, the stated model.** Fetched 4 Dec 2026: the home page repeats one action, "Download for free", four times; secondary links ("For sales", "Contact us") are quiet. One action, repeated, nothing competing. *Observation.*

### Recommendations

On the long scroll page, place the same primary button in these spots and nowhere else:

| # | Where | Form |
|---|---|---|
| 1 | Sticky header, top right | Small ink button |
| 2 | Hero, under the one-line promise | Large button + "Try it on a phone" text link + microcopy |
| 3 | After the owner's evening PDF section (the proof) | Button + "See a sample evening report" |
| 4 | After the interactive "Try it" phone | Button, since this is the moment of highest interest |
| 5 | After the FAQ | Button + "Questions first? WhatsApp us" |
| 6 | Closing section above the footer | Large button, names and faces of both founders |
| - | Footer | Plain email text and (later) WhatsApp number, not a button |

That is five buttons plus the sticky header. Each placement sits right after a section that answers a doubt, so the ask comes when the visitor has a reason to say yes. Do not put a button inside every section; a button with no new reason before it is noise.

---

## 5. Sticky CTAs

### What the evidence says

- **NN/g on sticky headers** (Page Laubheimer, 2021): worth it when they give quick access to what users need; keep them small; on touch screens tap targets at least 1 cm by 1 cm; keep them opaque; a partially persistent header that comes back on scroll-up "works moderately well" and should slide in over roughly 300 to 400 ms; never a delayed "stalker" header. *Strong (guidance from research).* https://www.nngroup.com/articles/sticky-headers/
- **Sticky buttons in e-commerce are mixed.** One mobile sticky add-to-cart test lowered conversion 7.7% while raising add-to-cart 6.8%; another raised conversion 6.5%. No Baymard study found on sticky buttons. *Weak and conflicting.* https://cleancommit.io/ab-tests/mobile-bottom-sticky-add-to-cart-button/
- **Accessibility.** WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum, AA): sticky content must not fully hide the focused element. The W3C note names persistent chat windows as a likely failure. *Strong (standard).* https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- **Google on overlays.** Google Search Central says to avoid interstitials and dialogs that block the content; small banners are not in scope. *Strong (primary guidance).* https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials

### Recommendations

- **Desktop:** fully sticky compact header with the button at top right. Height as small as readable text allows.
- **Phone:** one persistent thing only. Either the sticky header with "Book a demo", or (once WhatsApp exists) a single round WhatsApp button bottom right. Not both a bottom bar and a bubble and a header button. Foodics uses a fixed-position WhatsApp button on its Saudi site (seen in its HTML, `position: fixed`), so a WhatsApp bubble is a familiar pattern in the region.
- **Show the WhatsApp bubble only after the hero** (once the hero button has scrolled away), so it never doubles the hero CTA.
- Use `scroll-padding-top` equal to the header height so anchor jumps and keyboard focus are not hidden under it (WCAG 2.4.11).
- No pop-ups on load, no exit-intent modals, no timed overlays. The only modal is the chooser the visitor opened.

---

## 6. Channels: email vs form vs calendar vs WhatsApp

### What the evidence says

**Calendar right after the ask converts far better than "we'll get back to you".**

- Chili Piper, 2024 data, about 4 million submissions from its customers: offering booking right after the form roughly doubled booking, from 30% to 66.7%. *Moderate (very large, but observational and the vendor sells this).* https://www.chilipiper.com/post/form-conversion-rate-benchmark-report
- Chili Piper, Jul 2025 to Jun 2026, 2.9 million mid-market submissions: typical form-to-meeting 42 per 100 (bottom quartile 26, top 58). Of qualified buyers who reach the booking step, 38% leave without booking. *Moderate.* https://www.chilipiper.com/reports/mid-market-conversion-benchmark
- Same report: **pooled availability across reps booked 76% of routed submissions vs 18% for one rep's calendar**; a named owner about 50%. **40% of meetings are booked outside the buyer's business hours, 14% on weekends.** About 50% of meetings are set for the same or next day; 90% within a week. Offering an instant call next to scheduling: 38 vs 35 meetings per 100 (directional). *Moderate.*
- Chat as an entry point: 2.6% of mid-market chat sessions booked a meeting. *Moderate.* This argues against a chatbot.

**Messaging is the preferred way to reach a business in the Gulf.**

- Meta's 2026 "State of business messaging" (Kantar, 11,056 adults 18 to 64, 22 markets including **KSA and UAE, not Egypt**, Apr and Sep 2025): 73.3% prefer messaging to contact a business; 74.6% trust a business more when they can message it; 66.8% are frustrated when messaging isn't offered; **79.3% require proof of legitimacy before engaging**; 69% say waiting on hold is a waste of time. Global weighted figures; no per-country split published. Consumer, not B2B. *Moderate (commissioned by Meta, method stated).* https://whatsappbusiness.com/resources/resource-library/state-of-business-messaging/
- Saudi Arabia: WhatsApp is the most used app, 94.4% of men and 90.4% of women (Saudi Gazette, Aug 2026; underlying survey not named in what I could read). Statista Q3 2023 put WhatsApp at 83.1% of Saudi internet users. *Moderate to weak (methods not visible).* https://saudigazette.com.sa/article/664123/saudi-arabia/whatsapp-dominates-saudi-arabias-messaging-landscape-with-over-94-users
- UAE: Zbooni's 2024 poll of 1,000 residents: 85% want businesses to offer support on WhatsApp, vs 55% call centres and 48% email (reported by Entrepreneur Middle East). *Weak to moderate (vendor survey).* https://mena.entrepreneur.com/growth-strategies/seven-of-the-biggest-findings-from-zboonis-2024-mena/469678
- Egypt: I could not find a primary WhatsApp share for Egypt. DataReportal gives 96.3 million internet users (81.9%) in early 2025 and 98.2 million in Oct 2025, but its pages I could read do not show WhatsApp reach. Secondary claims range from about 52 million users to "90% of internet users" and do not agree. NTRA reports 34.8 million active users across WhatsApp, Telegram and Messenger combined. Do not quote a WhatsApp percentage for Egypt on the site or in decks. *Gap.* https://datareportal.com/reports/digital-2025-egypt
- Klarable's own brand discovery says the same thing qualitatively: site status today lives in WhatsApp groups and voice notes, and best-fit customers already run work through WhatsApp (`brand/platform.md`, `brand/discovery/insights.md`). The buyer already has WhatsApp open all day.

**Regional peers use WhatsApp next to the demo button.** Fetched 4 Dec 2026:

- Foodics (Saudi restaurant software): "Request a Demo" plus a fixed WhatsApp button (`wa.me/9665...`).
- Rewaa (Saudi retail software): WhatsApp links with a prefilled Arabic message that **includes the page the visitor came from** ("Hello, I'm contacting you from page: home"). This is cheap attribution with no tracking script.

**Email.**

- NN/g: users expect an email or form reply within 24 hours; for phone and chat they tolerate only minutes. Offer a form only in addition to direct contact, and keep any form to 3 to 5 fields. *Strong.* https://www.nngroup.com/articles/contact-us-pages/
- Email is the slowest feedback loop of the four, but it is the one an owner forwards to a partner or a procurement person. Keep it visible.

**Relationship-first business culture.** Sources on Arab and Egyptian business culture agree that trust and a personal relationship come before the deal, and communication is indirect and high-context. *Weak to moderate (cultural guides and qualitative papers, no quantitative test of channel choice).* https://culturalatlas.sbs.com.au/egyptian-culture/egyptian-culture-business-culture , https://uhra.herts.ac.uk/id/eprint/15010/1/Houjeir_Brennan_IMP_2014_final_paper.pdf . This supports leading with named founders and a direct chat, not an anonymous form.

**Choice overload is not a reason to show only one channel.** Scheibehenne, Greifeneder and Todd's meta-analysis (Journal of Consumer Research 2010; 50 experiments, N = 5,036) found a mean choice-overload effect of virtually zero. Three clearly different channels will not paralyse anyone. *Strong.* https://ideas.repec.org/a/oup/jconrs/v37y2010i3p409-425.html

### Recommendations

The one button opens the chooser. In this order:

1. **WhatsApp us** (first, once the company number exists). Prefilled English text with a source tag, for example: "Hello, I'd like a 30-minute demo of Klarable Field. (from: hero)". The visitor can delete or rewrite it, including in Arabic. The tag tells you which placement worked.
2. **Pick a time** (calendar link, opens in a popup or new page). 30-minute event, pooled Omar + Mohammed availability.
3. **Email us**: the address shown in full, "Write an email" and "Copy" as today.

Add one line under the options: "Omar or Mohammed replies, usually within the hour, Sat to Thu, Cairo time." Only publish a reply time you meet more than nine times in ten. If you can't promise that yet, write "the same working day".

On **desktop**, WhatsApp links try WhatsApp Desktop or WhatsApp Web and otherwise prompt to install. A quarter to a third of Egyptian web traffic is desktop (StatCounter, mid to late 2026: mobile 62 to 76% depending on view, desktop 23 to 35%). *Moderate.* https://gs.statcounter.com/platform-market-share/desktop-mobile/egypt . So on desktop, show a **QR code of the wa.me link** inside the chooser next to the WhatsApp row ("Scan with your phone"). An owner at a desk will scan it with the phone that already has WhatsApp. This is a small thing competitors don't do.

Do **not** add a chatbot or live-chat widget. It underperforms (2.6% of chat sessions booked in Chili Piper's data), it risks failing WCAG 2.4.11, and it puts a robot between the buyer and the founders, which is the opposite of the relationship-first ask.

---

## 7. Form length (if a form is ever added)

### What the evidence says

- **NN/g:** contact forms 3 to 5 fields, only what is needed to reply. *Strong.* https://www.nngroup.com/articles/contact-us-pages/
- **Baymard (checkout):** average checkout in 2024 had 11.3 fields, most sites need about 8; **field count hurts usability far more than step count**. Different context (purchase), same principle. *Strong.* https://baymard.com/blog/checkout-flow-average-form-fields
- **Google / University of Basel (CHI 2014, 65 participants, lab):** applying 20 form guidelines significantly improved completion time, first-try success and satisfaction. Most valued: say format rules up front, put errors next to the field, mark optional vs required clearly; labels above fields scanned faster. *Strong.* https://research.google/blog/simple-is-better-making-your-web-forms-easy-to-use-pays-off/
- **Fewer fields is not always better.** Aagaard cut a 9-field form by 3 and conversion fell 14%; rewording labels on the full form raised it 19.2%. The famous Imagescape "11 to 4 fields" result is from 2007 to 2008 and its exact figures are not traceable (quoted as 120% or 160%). *Weak.* https://cxl.com/reduce-form-fields/
- **Phone fields.** Dan Zarrella's HubSpot analysis of 40,000+ landing pages found pages asking for phone numbers converted lower. A retreat-centre test making phone optional nearly doubled leads but halved leads with a phone number. *Weak to moderate (correlational / single test).* https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx , https://disruptiveadvertising.com/landing-pages/optional-form-fields
- **Unbounce:** top-converting finance forms often have two fields; asking for a name correlated with fewer submissions. *Weak (correlational, one vertical).* https://unbounce.com/industry/finance-and-insurance/
- **Small changes can be large.** Expedia's analytics lead said removing one optional "Company" field (people typed their bank name, breaking card verification) was worth about $12 million a year in profit (2010, company's own account). *Weak (anecdote) but a good warning about ambiguous fields.* https://flowingdata.com/2010/11/05/simple-analysis-makes-expedia-extra-12m

### Recommendations

- **Today: no form.** The chooser is lower friction than any form, and with a two-founder team a form adds a queue, not value.
- **If a form is needed later** (for example a `/demo` page for ads), three fields, labels above, nothing else:
  1. Your name
  2. Company and how many active sites (one field, free text, placeholder only as a hint, never as the label)
  3. WhatsApp number or email (one field, accepts either)
- Then send them straight to the calendar on the thank-you step (the Chili Piper "30% to 66.7%" pattern), with WhatsApp as the fallback.
- Under Egypt's Personal Data Protection Law (Law 151 of 2020; Executive Regulations issued Nov 2025, one-year grace period, so compliance falls due around Nov 2026), consent rules and marketing record-keeping are stricter. Add a one-line privacy note and a link to a privacy policy beside any form; keep demo contacts separate from any marketing list. Get a lawyer to confirm. *Moderate (law firm summaries).* https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins

---

## 8. Calendar tools: Calendly, Cal.com, Chili Piper, HubSpot

### What the evidence says

- **Performance cost of embeds.** An inline Calendly embed adds an iframe with a slight INP cost; pop-up widgets loaded on every page cause more Core Web Vitals trouble; users report 1 to 2 seconds added to page load. Loading on click avoids most of it. *Weak to moderate (performance consultants plus anecdotes).* https://corewebvitals.io/pagespeed/speed-up-calendly-integration , https://www.debugbear.com/blog/calendly-web-performance-audit
- **Scheduler load time matters.** Chili Piper's own note says its scheduler loads in 3 to 4 seconds and that buyers who wait assume nothing is happening. *Weak (vendor).*
- **Chili Piper** is built for teams routing large inbound volume across many reps. Wrong size and price for two founders.
- **Cal.com vs Calendly.** Both do round-robin / collective events and routing forms. Cal.com advertises workflows with SMS, email and WhatsApp reminders and was open source (one review says the main codebase went closed-source in April 2026; verify before relying on self-hosting). *Weak (comparison blogs, several by Cal.com).* https://cal.com/blog/cal-com-vs-calendly-the-ultimate-guide
- **No-shows** fall when the meeting is sooner: vendor data puts no-show at about 7% same-day, 12 to 15% at 1 to 3 days, and about 25% at 7+ days. *Weak (vendor marketing, figures disagree between vendors).* https://naoma.ai/blog/article-01-demo-no-shows

### Recommendations

- Use **Cal.com or Calendly**, whichever handles WhatsApp reminders and the local work week more cleanly when tested. Decide on a test, not on a blog.
- One event: "Klarable Field demo, 30 minutes". Collective/round-robin across **Omar and Mohammed**, so the visitor sees the most slots (the 76% vs 18% pooled-availability finding).
- **Work week by visitor's country** where the tool allows: Egypt Sat to Thu, KSA Sun to Thu, UAE Mon to Fri (from `brand/FINAL.md`). Show times in the visitor's time zone.
- Offer **same and next-day slots**, including some early-evening ones (owners visit sites by day; 40% of bookings in Chili Piper data happen outside business hours).
- Booking questions: two at most (company and number of sites; WhatsApp number for the reminder). Everything else is asked on the call.
- **Load on click**, as a pop-up or a separate `/demo` page. Never inline on the home page.
- Location field: "Google Meet, Zoom, or WhatsApp video: your choice". Reminder by WhatsApp 2 hours before, by email the day before.
- Style the booking page to the brand (cream ground, ink button, IBM Plex if allowed) so the handover doesn't feel like leaving the site.

---

## 9. Speed to lead

### What the evidence says

- **The HBR audit.** Oldroyd, McElheran and Elkington, "The Short Life of Online Sales Leads", HBR March 2011. Widely reported findings: firms that tried to contact a lead within an hour were nearly 7 times as likely to qualify it as those that waited longer, and the average first response among firms that replied within 30 days was 42 hours. I could not read the full HBR text; sample sizes are reported differently across secondary sources. *Moderate (audit, observational, real firms).* https://hbr.org/2011/03/the-short-life-of-online-sales-leads , https://scholarsarchive.byu.edu/facpub/9711
- **The "5 minutes" study.** Oldroyd with InsideSales.com (2007, often wrongly called "the MIT study"): odds of contacting a lead fall about 100 times and odds of qualifying it about 21 times between a 5-minute and a 30-minute call. Vendor platform data, not peer-reviewed. *Weak to moderate.* https://www.mortech.com/hs-fs/hub/25649/file-13535879-pdf/docs/mit_study.pdf
- **Most vendors are slow.** Drift's secret-shopper test of 433 B2B companies (2017): about 7% replied within 5 minutes; 55% didn't reply within 5 business days. Chili Piper's 2022 test: 7% instant, about 55% took over an hour, nearly 30% never replied, average 4 h 50 min among those who did. *Moderate (audits, vendor-run).* https://salesloft.com/resources/blog/lead-response-survey , https://www.chilipiper.com/article/chili-insights-vendor-response-time
- **Slow replies read as less sincere.** Ziano and Wang (Journal of Personality and Social Psychology, 2021): people judge slower answers as less sincere, unless they think the delay came from effort. *Strong for the perception effect; it is not a sales study.* https://www.apa.org/news/press/releases/2021/02/answer-quickly
- **Messaging expectations.** NN/g: minutes for chat-like channels, 24 hours for email. *Strong.*
- No randomised field experiment on lead response time and sales was found. The direction is consistent across every source, the exact multipliers are not reliable.

### Recommendations (operations, not design, but they decide conversion)

- **Targets:** WhatsApp reply in under 5 minutes during working hours, under 1 hour at worst; email same working day; outside hours, an honest away message.
- **WhatsApp Business app now** (the Business Platform/API later): set a **greeting message** for first contact and an **away message** outside hours, and save **quick replies** (up to 50). Official features. https://whatsappbusiness.com/products/business-app-features/
  - Greeting draft: "Hi, this is Omar from Klarable. Thanks for reaching out. Which works for you: a 30-minute call this week, or a quick look on WhatsApp video now? Here are open times: <calendar link>"
  - Away draft: "Thanks for writing. We're off now and reply from 9:00 Cairo time, Sat to Thu. If you'd like, pick a time here: <calendar link>"
- **One person owns the inbox each day** (Omar or Mohammed), both get notifications, and the other covers during demos.
- On the Business Platform (later), note Meta's 24-hour customer-service window: free-form replies are allowed for 24 hours after the customer's last message; after that only pre-approved templates. Build the follow-up flow around it. https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
- Offer an **instant option** when someone is online now: "Free right now? Reply 'now' and we'll call you." Chili Piper's data hints at a small gain from instant calls; the cost to two founders is low.

---

## 10. What lowers friction for a B2B demo here

Ranked by how much each likely helps, from the evidence above:

1. **A named person replies fast.** Founders by name and face in the chooser and closing section. Relationship-first culture, the sincerity research, and speed-to-lead all point here.
2. **Pick-your-channel, WhatsApp first.** Meets the buyer where work already happens.
3. **See it before talking.** Interactive phone demo and the sample PDF, ungated (Gartner rep-free preference).
4. **Say what the 30 minutes contain.** Example: "We fill a real-looking day's report together on your phone, then show the PDF your owner gets that evening, and answer your questions. No slides." This sets expectations and cuts no-shows.
5. **Proof of legitimacy.** 79.3% want proof before engaging (Meta/Kantar). Provide: a WhatsApp Business profile with the logo, description, klarable.com and the same email; email from the klarable.com domain; a real company address or city on the About page; a privacy policy. Never fake proof (no invented logos, numbers or quotes: brand rule).
6. **Pooled, near-term calendar slots on the local work week.**
7. **Nothing to fill in before contact.** No form on the home page.
8. **A risk line that is true.** "No commitment. If it's not a fit, we'll say so." Only if the founders will actually say so.

---

## 11. SEO, AI assistants and accessibility of the CTA

- **Make a real `/demo` page.** Title like "Book a demo of Klarable Field", one paragraph on what the 30 minutes contain, the same three channels, the founders, and the sample PDF. It gives Google, Bing and AI assistants an exact URL to send people who ask "how do I see Klarable Field" and works when JavaScript fails. The home page buttons can still open the chooser in place.
- **Organization schema** on every page: `name`, `url`, `logo`, `email`, and a `contactPoint` with `contactType: "sales"`, `email`, and later `telephone` (the WhatsApp number in international format), `areaServed: ["EG","SA","AE"]`, `availableLanguage: ["English","Arabic"]` (the site is English, but the founders take calls in Arabic; only state it if true).
- **Contact details in the footer as text**, not only behind a button. NN/g: users look in the footer; the email should be selectable.
- **Buttons are `<button>` for the dialog and `<a href>` for every destination** (wa.me, calendar, mailto, /demo) so crawlers and screen readers can follow them. Link text is descriptive ("WhatsApp us", "Pick a time"), never "Click here".
- **No intrusive overlays** (Google guidance). The chooser opens only on click.
- **Focus and keyboard:** the dialog already returns focus to its button. Keep focus inside the dialog while open; keep sticky elements from covering focused items (WCAG 2.4.11); tap targets at least 44 px.

---

## 12. Measuring it

Low traffic means A/B tests would take months to mean anything. Measure, watch, and ask instead.

- Give every button a placement id (`data-cta="header|hero|proof|try|faq|closing"`). Fire events for: chooser opened, WhatsApp clicked, calendar opened, booking completed (calendar webhook), email clicked, email copied, QR shown.
- **WhatsApp source tag** in the prefilled text (Rewaa pattern), so each conversation shows its placement even without analytics.
- **UTM on every outbound link** (LinkedIn posts, WhatsApp shares, email signatures) and keep `?utm_` through to the calendar booking.
- Use privacy-friendly analytics without a consent banner where the law allows (check PDPL with counsel).
- Weekly: opens per placement, channel split, booked, showed, and time to first reply. Time to first reply is the number to watch most.
- **Ask every lead** "How did you find us, and what made you write?" Log answers. With small numbers, this beats any dashboard.
- Run session recordings (for example Microsoft Clarity) for the first months to see where people hesitate. Clarity says it limits its Core Web Vitals impact; check it in PageSpeed anyway. https://clarity.microsoft.com/blog/how-microsoft-clarity-minimizes-impact-on-core-web-vitals/
- Tests worth running **later**, once there are hundreds of chooser opens a month: WhatsApp first vs calendar first; "Book a 30-minute demo" vs "See it on your site"; sample PDF next to the hero button vs not.

---

## 13. Do not

- Do not label the main action "Contact us", "Get started", "Learn more" or "Submit".
- Do not use more than one primary action style on the page ("Start free trial" does not exist; don't imply it).
- Do not gate the sample PDF behind a form.
- Do not add a chatbot, exit-intent pop-up, timed modal, countdown, or "only 3 slots left".
- Do not embed the calendar inline on the home page.
- Do not show a WhatsApp bubble, a bottom sticky bar and a header button all at once on phones.
- Do not promise a reply time you miss.
- Do not quote WhatsApp percentages for Egypt; no primary source exists in what I could find.
- Do not invent customers, logos, numbers, testimonials or prices anywhere near the CTA (brand rule).

---

## 14. Concrete changes for the codebase

In `apps/website/src/lib/copy.ts` and `components/site/contact-button.tsx`:

1. Add `CONTACT.whatsapp` (digits only, country code) as soon as a company WhatsApp Business number exists. The row already appears first when set.
2. Add `CONTACT.calendar` (Cal.com or Calendly URL) and a "Pick a time" row between WhatsApp and email, opening in a new tab or a click-loaded pop-up.
3. Pass the placement into the button (`<ContactButton source="hero" />`) and add it to the WhatsApp prefilled text, the calendar URL (`?utm_content=hero`), and the mailto subject.
4. On wide screens (pointer: fine), render a QR code of the wa.me URL beside the WhatsApp row. Generate it at build time as inline SVG (no runtime library, no third-party request).
5. Replace the note with a reply promise that is true, for example "Omar or Mohammed replies within the hour, Sat to Thu, 9 to 6 Cairo time."
6. Add a `/demo` route with the same content as the dialog plus what the 30 minutes contain, and link it from the footer.
7. Add `contactPoint` to the Organization JSON-LD.
8. Add the "See a sample evening report" link (ungated PDF of an invented site) beside the hero and proof-section buttons.

---

## 15. Open questions for Omar and Mohammed

- Which number becomes the company WhatsApp Business number, and who carries the phone?
- Which reply time can you both keep every working day?
- Calendar tool choice (test Cal.com and Calendly for WhatsApp reminders and per-country work weeks).
- Will demos be in Arabic, English, or either? If either, say so in the chooser.
- Is a WhatsApp video demo acceptable as well as Meet/Zoom? Many site engineers and owners will prefer it.

---

## Sources

Primary and research sources:

- NN/g, "Learn More" Links: You Can Do Better (Sherwin, 2015): https://www.nngroup.com/articles/learn-more-links/
- NN/g, Scrolling and Attention (2018): https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g, Sticky Headers: 5 Ways to Make Them Better (Laubheimer, 2021): https://www.nngroup.com/articles/sticky-headers/
- NN/g, "Contact Us" Page Guidelines (Kaley, 2019): https://www.nngroup.com/articles/contact-us-pages/
- Baymard, checkout average form fields: https://baymard.com/blog/checkout-flow-average-form-fields
- Google Research / Univ. of Basel, Simple is better (CHI 2014): https://research.google/blog/simple-is-better-making-your-web-forms-easy-to-use-pays-off/
- W3C, Understanding SC 2.4.11 Focus Not Obscured: https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- Google Search Central, Avoid intrusive interstitials and dialogs: https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- Gartner press release, 61% prefer rep-free (25 Jun 2025): https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience
- Gartner press release, 67% prefer rep-free (9 Mar 2026): https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience
- Oldroyd, McElheran, Elkington, The Short Life of Online Sales Leads, HBR 2011: https://hbr.org/2011/03/the-short-life-of-online-sales-leads (record: https://scholarsarchive.byu.edu/facpub/9711)
- Lead Response Management study (Oldroyd / InsideSales, 2007): https://www.mortech.com/hs-fs/hub/25649/file-13535879-pdf/docs/mit_study.pdf
- Scheibehenne, Greifeneder, Todd, choice overload meta-analysis, JCR 2010: https://ideas.repec.org/a/oup/jconrs/v37y2010i3p409-425.html
- Ziano and Wang, slow responses judged less sincere, JPSP 2021 (APA release): https://www.apa.org/news/press/releases/2021/02/answer-quickly
- Meta / Kantar, The state of business messaging 2026: https://whatsappbusiness.com/resources/resource-library/state-of-business-messaging/
- WhatsApp click-to-chat FAQ: https://faq.whatsapp.com/5913398998672934/
- WhatsApp Business app features: https://whatsappbusiness.com/products/business-app-features/
- Meta developer docs, service messages and 24-hour window: https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
- DataReportal, Digital 2025: Egypt: https://datareportal.com/reports/digital-2025-egypt
- StatCounter, Egypt desktop vs mobile: https://gs.statcounter.com/platform-market-share/desktop-mobile/egypt
- CMS law firm, Egypt PDPL executive regulations: https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins

Vendor data and case studies (directional only):

- Chili Piper, form conversion benchmark: https://www.chilipiper.com/post/form-conversion-rate-benchmark-report
- Chili Piper, 2026 mid-market web conversion benchmark: https://www.chilipiper.com/reports/mid-market-conversion-benchmark
- Chili Piper, vendor response times (2022): https://www.chilipiper.com/article/chili-insights-vendor-response-time
- Drift lead response survey (via Salesloft): https://salesloft.com/resources/blog/lead-response-survey
- Navattic, 5,625 B2B SaaS CTAs: https://www.navattic.com/blog/saas-cta-analysis
- Navattic, A/B test examples (FORM tour vs demo): https://www.navattic.com/blog/saas-ab-testing-examples
- MarTech, free trial vs demo in B2B SaaS ads: https://martech.org/free-trial-vs-demo-whats-more-effective-in-b2b-saas-ads
- MarketingExperiments, Aagaard "my" vs "your": https://marketingexperiments.com/?p=12262
- ClickZ, Me vs You pronouns: https://clickz.com/me-vs-you-how-pronouns-affect-click-conversion-rates/32596/
- CXL, Should you really reduce form fields: https://cxl.com/reduce-form-fields/
- HubSpot (Zarrella), form fields that lower conversion: https://blog.hubspot.com/blog/tabid/6307/bid/6746/Which-Types-of-Form-Fields-Lower-Landing-Page-Conversions.aspx
- Disruptive Advertising, optional phone field: https://disruptiveadvertising.com/landing-pages/optional-form-fields
- Unbounce, finance and insurance benchmark: https://unbounce.com/industry/finance-and-insurance/
- FlowingData, Expedia $12m field: https://flowingdata.com/2010/11/05/simple-analysis-makes-expedia-extra-12m
- Conversion Rate Experts, Moz case study: https://conversion-rate-experts.com/moz-case-study/
- Clean Commit, mobile sticky add to cart test: https://cleancommit.io/ab-tests/mobile-bottom-sticky-add-to-cart-button/
- corewebvitals.io, speed up Calendly: https://corewebvitals.io/pagespeed/speed-up-calendly-integration
- DebugBear, Calendly performance audit: https://www.debugbear.com/blog/calendly-web-performance-audit
- Cal.com vs Calendly (Cal.com): https://cal.com/blog/cal-com-vs-calendly-the-ultimate-guide
- Naoma, demo no-shows: https://naoma.ai/blog/article-01-demo-no-shows
- Saudi Gazette, WhatsApp in Saudi Arabia: https://saudigazette.com.sa/article/664123/saudi-arabia/whatsapp-dominates-saudi-arabias-messaging-landscape-with-over-94-users
- Entrepreneur ME, Zbooni 2024 MENA cCommerce report: https://mena.entrepreneur.com/growth-strategies/seven-of-the-biggest-findings-from-zboonis-2024-mena/469678
- Cultural Atlas, Egyptian business culture: https://culturalatlas.sbs.com.au/egyptian-culture/egyptian-culture-business-culture
- Houjeir and Brennan, trust in UAE business relationships (IMP 2014): https://uhra.herts.ac.uk/id/eprint/15010/1/Houjeir_Brennan_IMP_2014_final_paper.pdf

Live sites checked on 4 Dec 2026 (HTML fetched): foodics.com, rewaatech.com, procore.com, fieldwire.com, rakenapp.com, buildertrend.com, bayzat.com, granola.ai.

Gaps: no primary WhatsApp reach figure for Egypt; no controlled test of "Book" vs "Request"; no peer-reviewed field experiment on lead response time; no B2B-specific MENA channel-preference study. If Klarable runs its own small survey of site owners, these are the questions to ask.
