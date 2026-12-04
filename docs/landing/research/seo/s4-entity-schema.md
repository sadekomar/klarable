# S4. Entity and structured data for klarable.com

Track: schema.org `Organization`, `WebSite`, `SoftwareApplication`, `FAQPage` and `Person` for the founders; Google Business Profile, Bing Places, Wikidata, Crunchbase, LinkedIn, GitHub; consistent name, address and phone (NAP). Exact JSON-LD to ship.

Research date: 4 Dec 2026. Read with `s1-technical.md` (Fix 5 drafts `WebSite` + `Organization`; this file replaces that draft with a fuller one) and `s2-geo-llm.md` section 6 (entity clarity for AI assistants; this file turns it into code and profile text).

Method. I read the current code (`apps/website`, commit `136c574`) and the live site with curl. I fetched the primary pages from Google Search Central, schema.org, Next.js, Wikidata, Google Business Profile Help, Google Knowledge Panel Help, LinkedIn Help, Microsoft Advertising and Whitespark in full. The shared web search budget for this run was used up early, so I worked from known primary URLs with WebFetch. Three sources could not be read: Crunchbase Help (HTTP 403), the Bing Places guidelines (the page rendered empty) and LinkedIn's Page verification article. Claims about those three are marked **[K]** (known practice, not verified this session).

Evidence ratings:
- **A**: primary source from the engine or standard itself (Google Search Central, schema.org, Next.js docs, Wikidata policy).
- **B**: primary source from a platform about its own product (LinkedIn Help, Microsoft Advertising blog), or a structured expert survey (Whitespark, 47 experts).
- **C**: my own check of the live site or code.
- **D**: practitioner opinion, no study behind it.
- **[K]**: known practice I could not re-verify this session.

---

## 1. The short version

1. **The live site still has zero JSON-LD** (C, checked today on `/`, `/field`, `/about`). Google has no stated site name, logo, founders or contact for Klarable. Fix this first. It is about 200 lines and needs no design change.
2. **Ship one connected graph, not loose snippets.** Every node gets a permanent `@id` (`https://klarable.com/#org`, `https://klarable.com/field#app`, `https://klarable.com/about#omar-sadek`). Pages point at each other's nodes. This is how machines learn that "Klarable", "Klarable Field", "Omar Sadek" and "Mohammed Shoukry" are one connected thing. Exact code in section 6.
3. **Build the JSON-LD from the same constants the page prints** (`src/lib/copy.ts`, `products.ts`). Google's first rule is "Don't mark up content that is not visible to readers of the page" (A). One source of truth makes drift impossible.
4. **Home page: `WebSite` + `Organization` + founder `Person` stubs + `WebPage`.** `WebSite` is how Google picks the site name, and it must be on the home page (A). `Organization` belongs on the home page or one about page, not every page (A).
5. **`/about`: `AboutPage` + full `Person` nodes for both founders**, each with `sameAs` to their LinkedIn, once those links are visible on the page.
6. **`/field`: `SoftwareApplication` for Klarable Field, with no price, no rating and no reviews.** It earns no Google rich result (Google requires `aggregateRating` or `review`, A) and the Rich Results Test will show that as an error. That is expected and harmless. It still tells Bing, Copilot and other parsers what the product is.
7. **`FAQPage`: optional, generated from `FAQ.items`.** Google stopped showing FAQ rich results on 7 May 2026 and removed the docs on 15 June 2026 (A). Markup costs nothing if it is generated from the visible list, but expect no visible gain from Google.
8. **`sameAs` is the strongest disambiguation lever we control, and today it is empty.** Create the LinkedIn company page and fix both founders' LinkedIn profiles this week, then add the URLs. "Klarable" sits next to "Klarna"; consistent facts across independent profiles are what separates the two.
9. **Google Business Profile and Bing Places: not yet.** Google only accepts a business that "has a physical location that customers can visit, or travels to customers where they are", and a virtual office "isn't eligible" (A). Wait for a staffed Cairo office with signage. A suspended profile is worse than none.
10. **Wikidata and Wikipedia: not yet.** Wikidata needs "serious and publicly available references" and says "you should not create an item about yourself unless you are sure that it fulfils the notability criteria" (A). Revisit after independent press.
11. **Omar must supply six facts before launch** (section 13): legal name, founding date, street address or "Cairo only", a +20 phone or none, the founders' LinkedIn URLs, and how Klarable Field runs (web app in the phone browser, Android app, or both). Until each one is real, its property stays out of the markup.

---

## 2. What the site sends today (C)

| Check | `/` | `/field` | `/about` |
| --- | --- | --- | --- |
| HTTP | 200 | 200 | 200 |
| `<script type="application/ld+json">` | none | none | none |
| `<link rel="canonical">` | none | none | none |
| `og:site_name` | none | none | none |
| `robots.txt`, `sitemap.xml`, `llms.txt` | 404 | | |

Facts already visible on the site, so they may go into markup today:

| Fact | Where it shows | Source constant |
| --- | --- | --- |
| Name "Klarable" | Everywhere, wordmark, titles | |
| Category line "Operations software for construction, contracting and trading companies." | Meta description, home | `DESCRIPTOR` |
| "Egypt first, then the Gulf." and "Cairo." | Footer | `MARKET_LINE`, footer text |
| contact@klarable.com | Footer, contact dialog | `CONTACT.email` |
| Founders Omar Sadek (product and engineering) and Mohammed Shoukry (customers) | Home founders section, `/about` | `ORIGIN.founders`, `V2.founders.people` |
| Klarable Field, its summary and six features | `/field` | `PRODUCTS[0]` |
| The app is in Arabic | Home facts, FAQ | `FACTS`, `FAQ` |
| Real app screenshots (sample data) | `/field` | `public/screens/*.webp` |
| Logo | Header and footer (inline SVG) | `public/brand/logo/klarable-symbol.svg` (240x240 viewBox, ink `#1D2B45`) |

Facts **not** on the site, so they stay out of markup until they are: legal name, founding date, street address, phone, registration or tax numbers, employee count, social profiles, founders' photos and LinkedIn links.

---

## 3. What each piece does, engine by engine

| Markup or profile | Google Search | Bing and Copilot | AI assistants (ChatGPT, Perplexity, Claude, Gemini) | Evidence |
| --- | --- | --- | --- | --- |
| `WebSite` (name, url) on home | Main signal for the **site name** shown above results. "`WebSite` structured data is the most important signal" for stating a preference; also uses `og:site_name`, `<title>`, headings. | Reads schema.org; no specific site-name doc found. | Indirect. | A (Google) |
| `Organization` | No rich result. Feeds logo choice and knowledge facts: Google uses structured data "to gather information about the web and the world in general, such as information about the people, books, or companies". | "Schema can label your content... turning plain text into structured data that machines can interpret with confidence." | Most assistants search through Bing or Google; clean entity facts help them answer "what is Klarable". Not proven to change citations. | A (Google), B (Microsoft), D (assistants) |
| `logo` | Logo can appear in results and knowledge panels. Min 112x112, crawlable, "looks how you intend it to look on a purely white background". | | | A |
| `Person` founders | Google's Organization doc does not list `founder`; valid schema.org. Knowledge facts only. | Same as `Organization`. | Answers "who makes Klarable". | A (schema.org), D |
| `SoftwareApplication` | Rich result needs `aggregateRating` or `review`; we have neither, so no rich result. | Labels the product. | Labels the product. | A, B |
| `FAQPage` | Rich result gone since 7 May 2026. | Unknown, likely parsed. | Visible Q and A text matters more than the markup. | A, B |
| `BreadcrumbList` | Breadcrumbs now show on desktop only (22 Jan 2025 update). Small value on a 5-page site. | | | A |
| Sitelinks search box (`SearchAction`) | Removed 21 Nov 2024. Don't add it. | | | A |
| LinkedIn company page | Not a ranking factor in itself. A trusted profile that confirms the entity. | Bing is Microsoft's, LinkedIn is Microsoft's. | LinkedIn is a top-cited domain in AI Overviews and Perplexity (S2, Profound, C). | B, C |
| Google Business Profile | Maps and local pack. Only for eligible businesses. | Bing Places is the Bing twin. | Local answers. | A |
| Wikidata | Open knowledge base many systems read; Google suggests Wikidata dumps for graph data. | | Widely used in training and entity linking. | A, D |
| NAP consistency | Local pack factor, weakening for a decade; experts now rank citations higher for AI search visibility. | | "In AI SEO, mentions (citations) are the new link." | B (Whitespark 2026) |

Two quotes keep expectations honest:

- Google: "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add" (A, AI features page).
- Google: "Google does not guarantee that your structured data will show up in search results" (A, general guidelines).

So the markup is cheap hygiene and a disambiguation aid. It does not rank the site by itself. What makes assistants recommend Klarable is independent mentions (S2 sections 6 to 8).

---

## 4. The master record (one set of facts, used everywhere)

Store it once in `src/lib/entity.ts` (code in 7.1). Every profile, the footer, `/about`, the JSON-LD, `llms.txt`, email signatures and press notes copy from it, character for character.

| Field | Value now | Rule |
| --- | --- | --- |
| Name | `Klarable` | Always this spelling and case. Never "KLARABLE", "Klarable.com", "Klarable Inc", "Klarable Egypt" in a profile name. |
| Legal name | **Omar to supply** | Only in `legalName` and the footer once the company is registered. Google: "The registered, legal name... if applicable and different from the name property" (A). |
| Website | `https://klarable.com` | Apex, https, no trailing path. Same on every profile. |
| Category line | `Operations software for construction, contracting and trading companies.` | Approved copy (`DESCRIPTOR`). |
| One-sentence definition | Proposed: `Klarable makes operations software for construction, contracting and trading companies in Egypt. Its first product, Klarable Field, sends the owner every site's daily report by evening.` | Needs Omar's approval and must appear as visible text on the home page and `/about` before it goes into `description`. Until then use `DESCRIPTOR`. |
| Product | `Klarable Field` | Always "Klarable Field", never "Field app" or "Klarable Reports" in profiles. |
| City and country | `Cairo, Egypt` | Already in the footer. |
| Street address | **Omar to supply, or leave out** | Only a real, staffed address. Never a virtual office or a home address you would not publish. |
| Phone | **Omar to supply, or leave out** | `+20` international format, e.g. `+20 10 0000 0000` in text and `+201000000000` in markup. Must be a number the company controls. |
| Email | `contact@klarable.com` | Same address everywhere. |
| Founders | `Omar Sadek`, product and engineering; `Mohammed Shoukry`, customers | Same order, same roles, same spelling on LinkedIn, Crunchbase and the site. |
| Founded | **Omar to supply** (year at least) | ISO 8601 in markup (`2026` or `2026-03-01`). Do not guess. |
| Market | `Egypt first, then the Gulf.` | Approved. In markup, `areaServed` is Egypt only until a Gulf customer exists. |
| Logo | Ink symbol on white, square PNG 512x512 | One file, used as avatar on every profile. |

Why this matters, in one line: Google says site names come from "the site's home page content and references to the site across the web" (A), and Whitespark's 2026 expert panel ranks "consistency of citations on primary search engines" and "quality/authority of structured citations" in the top 31 of 187 factors for AI search visibility (B). Inconsistency is how an entity splits into two.

---

## 5. Graph design: the `@id` map

`@id` values are permanent names, not links Google must fetch. Pick them once and never change them.

| Node | `@id` | Lives in full on | Referenced from |
| --- | --- | --- | --- |
| Website | `https://klarable.com/#website` | `/` | every `WebPage.isPartOf` |
| Organization | `https://klarable.com/#org` | `/` | everything (`publisher`, `worksFor`, `about`) |
| Logo | `https://klarable.com/#logo` | `/` | `Organization.logo`, `.image` |
| Omar Sadek | `https://klarable.com/about#omar-sadek` | `/about` (stub on `/`) | `Organization.founder` |
| Mohammed Shoukry | `https://klarable.com/about#mohammed-shoukry` | `/about` (stub on `/`) | `Organization.founder` |
| Klarable Field | `https://klarable.com/field#app` | `/field` (stub on `/`) | home `WebPage.mentions` |
| Klarable CRM | `https://klarable.com/crm#app` | `/crm`, only once sold | |
| Klarable Office | `https://klarable.com/office#app` | `/office`, only once sold | |
| Each page | `<page URL>#webpage` | that page | |

Why stubs repeat a few facts. Google's general rule is "Put the structured data on the page that it describes" (A), and there is no promise that Google joins `@id`s across pages. So each page carries enough to stand alone (`name`, `url`), and the full detail sits on the page that shows it.

Type choices:

- **`Organization`, not a subtype.** Google says to use "the most specific schema.org subtype" (A). `OnlineBusiness` ("a particular online business, either standalone or the online part of a broader organization", schema.org) is close, but Google mentions it only next to e-commerce (`OnlineStore`), and Klarable sells through demos and on-site setup, not online checkout. `Corporation` adds nothing. `LocalBusiness` is wrong until there is a storefront office. Plain `Organization` is the honest fit. Revisit if Google publishes SaaS guidance.
- **`SoftwareApplication`, or `WebApplication` if Field runs in the phone browser.** Both are supported subtypes in Google's doc (A). Pick after Omar confirms how Field is installed.
- **No `ProfilePage` for the founders.** Google built it for pages whose focus is "a single person or organization"; an "employee page on a company website" qualifies, a shared team page is not listed (A). `/about` covers two people and the company, so use `AboutPage` with `Person` nodes. If one-founder pages are ever added (`/about/omar-sadek`), give each a `ProfilePage`.

---

## 6. The exact JSON-LD

All values below are taken from the current copy. Lines that need a fact from Omar are shown commented in the TypeScript (section 7) and left out of the JSON here. Do not ship a placeholder.

### 6.1 Home page `/`

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://klarable.com/#website",
      "url": "https://klarable.com/",
      "name": "Klarable",
      "inLanguage": "en",
      "publisher": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      "name": "Klarable",
      "url": "https://klarable.com/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://klarable.com/#logo",
        "url": "https://klarable.com/brand/logo/klarable-logo-512.png",
        "contentUrl": "https://klarable.com/brand/logo/klarable-logo-512.png",
        "width": 512,
        "height": 512,
        "caption": "Klarable"
      },
      "image": { "@id": "https://klarable.com/#logo" },
      "description": "Operations software for construction, contracting and trading companies.",
      "email": "contact@klarable.com",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Cairo",
        "addressCountry": "EG"
      },
      "areaServed": { "@type": "Country", "name": "Egypt" },
      "knowsAbout": [
        "Daily site reports",
        "Construction site diaries",
        "Construction project records",
        "Contracting company operations"
      ],
      "founder": [
        { "@type": "Person", "@id": "https://klarable.com/about#omar-sadek", "name": "Omar Sadek" },
        { "@type": "Person", "@id": "https://klarable.com/about#mohammed-shoukry", "name": "Mohammed Shoukry" }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "email": "contact@klarable.com",
          "areaServed": "EG",
          "availableLanguage": ["English", "Arabic"]
        }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://klarable.com/field#app",
      "name": "Klarable Field",
      "url": "https://klarable.com/field"
    },
    {
      "@type": "WebPage",
      "@id": "https://klarable.com/#webpage",
      "url": "https://klarable.com/",
      "name": "Klarable: operations software for contractors",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://klarable.com/#website" },
      "about": { "@id": "https://klarable.com/#org" },
      "mentions": { "@id": "https://klarable.com/field#app" },
      "primaryImageOfPage": { "@id": "https://klarable.com/#logo" }
    }
  ]
}
```

Notes:
- `WebPage.name` must equal the live `<title>` (`META_TITLE`). The builder reads it from the constant, so a title change updates both.
- `availableLanguage` "Arabic" is true only if a founder answers demo requests in Arabic. It is true of the product (the FAQ says so); confirm it of the sales contact.
- `description` switches to the one-sentence definition the day that sentence is approved and visible.
- `sameAs` is absent on purpose. An empty array or a dead link is worse than nothing. Add each URL the day the profile exists and links back to klarable.com (section 9).
- Added later, as facts become real: `legalName`, `foundingDate`, `foundingLocation` (`{"@type":"Place","name":"Cairo, Egypt"}`), `address.streetAddress` and `postalCode`, `telephone` (and the same on `contactPoint`), `taxID` and `vatID` (Google calls `vatID` "an important trust signal", A; it must match the address country), `numberOfEmployees` as a range, and `areaServed` adding Saudi Arabia and the UAE when there is a Gulf customer.

### 6.2 `/about`

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://klarable.com/about#webpage",
      "url": "https://klarable.com/about",
      "name": "About · Klarable",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://klarable.com/#website" },
      "about": { "@id": "https://klarable.com/#org" },
      "mainEntity": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      "name": "Klarable",
      "url": "https://klarable.com/",
      "founder": [
        { "@id": "https://klarable.com/about#omar-sadek" },
        { "@id": "https://klarable.com/about#mohammed-shoukry" }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://klarable.com/about#omar-sadek",
      "name": "Omar Sadek",
      "givenName": "Omar",
      "familyName": "Sadek",
      "jobTitle": "Co-founder, product and engineering",
      "description": "He built the apps both companies use, and he builds Klarable.",
      "worksFor": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Person",
      "@id": "https://klarable.com/about#mohammed-shoukry",
      "name": "Mohammed Shoukry",
      "givenName": "Mohammed",
      "familyName": "Shoukry",
      "jobTitle": "Co-founder, customers",
      "description": "He meets each new company and sets up the first team with your engineers.",
      "worksFor": { "@id": "https://klarable.com/#org" }
    }
  ]
}
```

Add to each `Person` once the page shows it:
- `"sameAs": ["https://www.linkedin.com/in/<handle>/"]` once a visible "LinkedIn" link sits under the founder's name. S2, C3 and C7 all ask for these links for trust; they are also the founders' entity anchors. For Omar, a second `sameAs` to `https://sadekomar.com` is possible if he wants his portfolio tied to Klarable (his call; it links the two identities in public).
- `"image"` only with a real photo of the person. The crew characters are not the founders and must never be used as `Person.image`.
- `"knowsLanguage": ["ar", "en"]` if true.
- Rename `/about`'s title first (S1 suggests "About Klarable: the team behind Klarable Field"); `AboutPage.name` follows the constant.

### 6.3 `/field`

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://klarable.com/field#webpage",
      "url": "https://klarable.com/field",
      "name": "Klarable Field: daily site reports",
      "inLanguage": "en",
      "isPartOf": { "@id": "https://klarable.com/#website" },
      "about": { "@id": "https://klarable.com/field#app" },
      "mainEntity": { "@id": "https://klarable.com/field#app" },
      "breadcrumb": { "@id": "https://klarable.com/field#breadcrumb" }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://klarable.com/field#app",
      "name": "Klarable Field",
      "url": "https://klarable.com/field",
      "description": "Your site engineers fill in the day on their phone: people on site, works done, deliveries, photos and delays. You read it the same evening.",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Daily site reports for construction",
      "inLanguage": "ar",
      "countriesSupported": "EG",
      "featureList": [
        "Works without signal",
        "Photos with time and place",
        "Manpower by trade",
        "Deliveries and materials",
        "Delays and issues",
        "Sent before they leave"
      ],
      "screenshot": [
        {
          "@type": "ImageObject",
          "url": "https://klarable.com/screens/field-home.webp",
          "caption": "Klarable Field home screen, with sample data"
        },
        {
          "@type": "ImageObject",
          "url": "https://klarable.com/screens/field-report.webp",
          "caption": "A daily site report in Klarable Field, with sample data"
        }
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Construction, contracting and trading companies"
      },
      "publisher": { "@id": "https://klarable.com/#org" },
      "creator": { "@id": "https://klarable.com/#org" }
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      "name": "Klarable",
      "url": "https://klarable.com/"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://klarable.com/field#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Klarable", "item": "https://klarable.com/" },
        { "@type": "ListItem", "position": 2, "name": "Klarable Field" }
      ]
    }
  ]
}
```

Notes:
- `operatingSystem` is missing on purpose. Google lists it as recommended (A), but only Omar knows the true value. Options: `"Android, iOS"` with `@type: "WebApplication"` and `"browserRequirements": "A current mobile browser"` if it runs in the browser; `"Android"` if it is a Play Store app. Do not write "Web, Android, iOS" unless all three are true.
- `screenshot` uses the files that already ship in `public/screens`. Check that the two filenames are the ones shown on `/field` (the builder should read them from the same array the page uses).
- `inLanguage: "ar"` describes the app; the page itself is `en`. If the app also has English, use `["ar", "en"]`.
- **Never add** `offers` with an invented price, `aggregateRating`, `review`, `award` or `softwareVersion` numbers we do not publish. Google's review guideline (24 Jul 2026 update) targets "fake and undisclosed incentivized reviews" (A).
- The Rich Results Test will report "Software App: missing field aggregateRating or review" as invalid. Expected. Google says unsupported or ineligible markup does not hurt ranking; a structured data manual action "means that a page loses eligibility for appearance as a rich result" and "does not change ranking" (A). The only risk is spam-style markup, which this is not.
- `/crm` and `/office` get the same shape **only once each product is sold**. Until then, no `SoftwareApplication` node for them, so the graph does not claim products a buyer cannot get. (If Omar decides the pages already offer them, use the same builder.)
- The breadcrumb is optional (desktop only since Jan 2025, A). It is four lines; include it.

### 6.4 Optional: `FAQPage` on `/`

Generate it from `FAQ.items`, the exact list the page prints, and include only answers that have lost their `CONFIRM` mark.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://klarable.com/#faq",
  "isPartOf": { "@id": "https://klarable.com/#webpage" },
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is it in Arabic?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Your engineers fill in the report in Arabic." }
    },
    {
      "@type": "Question",
      "name": "Can our consultant get the PDF?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. You choose who gets each project's PDF every evening." }
    }
  ]
}
```

(The real one lists every confirmed item, generated in code.) Value: zero rich results at Google since 7 May 2026 (A); possible parsing by Bing and other readers (B, unproven). Cost: none if generated. My call: ship it, generated, after the FAQ wording is final. If the FAQ moves to its own page later, the markup moves with it.

### 6.5 What not to ship

| Don't | Why |
| --- | --- |
| `SearchAction` / sitelinks search box | Feature removed 21 Nov 2024 (A). |
| `Organization` in full on every page | Google: home page or one about page; "not needed on every page" (A). |
| `LocalBusiness` with a made-up or virtual address | Misrepresents the business; GBP rules call virtual offices ineligible (A). |
| `aggregateRating`, `review`, testimonials, customer `logo`s | None exist. Invented ones break Google's spam and review policies (A) and Klarable's own rule. |
| `sameAs` to profiles that don't exist yet, or to the founders' personal Instagram | `sameAs` must "unambiguously indicate the item's identity" (schema.org, A). |
| `alternateName: "Klarna"`-style disambiguation or any mention of Klarna | Not visible content; also invites the confusion. Disambiguate with consistent facts instead. |
| `WebSite.alternateName: "Klarable Field"` | A product, not another name for the site (S2). |
| Hidden text only in JSON-LD (e.g. a long `description` that the page doesn't show) | "Don't mark up content that is not visible to readers of the page" (A). |
| `next/script` for JSON-LD | Next: JSON-LD "is structured data, not executable code, a native `<script>` tag is the right choice" (A). |

---

## 7. Implementation in `apps/website`

### 7.1 `src/lib/entity.ts`: the master record

```ts
// The facts about Klarable that the site, the JSON-LD and every off-site profile share.
// Change a fact here and everywhere follows. null = not true yet: the property is left out.
import { DESCRIPTOR, CONTACT, META_TITLE } from "@/lib/copy";

export const SITE_URL = "https://klarable.com";

export const ENTITY = {
  name: "Klarable",
  legalName: null as string | null, // CONFIRM: registered name, once the company is registered
  foundingDate: null as string | null, // CONFIRM: ISO 8601, e.g. "2026" or "2026-03-01"
  description: DESCRIPTOR, // swap for the one-sentence definition once it is approved AND visible
  email: CONTACT.email,
  telephone: null as string | null, // CONFIRM: "+20..." no spaces, a number the company controls
  address: {
    streetAddress: null as string | null, // CONFIRM: only a real, staffed office
    postalCode: null as string | null,
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  areaServed: ["Egypt"], // add "Saudi Arabia", "United Arab Emirates" with the first Gulf customer
  logo: { path: "/brand/logo/klarable-logo-512.png", width: 512, height: 512 },
  sameAs: [] as string[], // add a URL only once the profile exists and links back to klarable.com
  founders: [
    { id: "omar-sadek", givenName: "Omar", familyName: "Sadek", jobTitle: "Co-founder, product and engineering", sameAs: [] as string[] },
    { id: "mohammed-shoukry", givenName: "Mohammed", familyName: "Shoukry", jobTitle: "Co-founder, customers", sameAs: [] as string[] },
  ],
  homeTitle: META_TITLE,
} as const;
```

The founders' `description` comes from `ORIGIN.founders[i].text` in the builder, so the markup always says what the card says.

### 7.2 `src/lib/schema.ts`: builders

```ts
import { ENTITY, SITE_URL } from "@/lib/entity";
import { ORIGIN, FAQ } from "@/lib/copy";
import type { Product } from "@/lib/products";

const id = (path: string) => `${SITE_URL}${path}`;
export const ORG_ID = id("/#org");
export const WEBSITE_ID = id("/#website");
const LOGO_ID = id("/#logo");
const personId = (slug: string) => id(`/about#${slug}`);
const appId = (slug: string) => id(`/${slug}#app`);

// Drop null, undefined and empty arrays so unfinished facts never ship.
function clean<T>(v: T): T {
  if (Array.isArray(v)) return v.map(clean).filter((x) => x != null) as T;
  if (v && typeof v === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) {
      const c = clean(x);
      if (c == null || (Array.isArray(c) && c.length === 0)) continue;
      if (typeof c === "object" && !Array.isArray(c) && Object.keys(c).length === 0) continue;
      out[k] = c;
    }
    return out as T;
  }
  return v;
}

const graph = (...nodes: object[]) => clean({ "@context": "https://schema.org", "@graph": nodes });

const orgStub = { "@type": "Organization", "@id": ORG_ID, name: ENTITY.name, url: `${SITE_URL}/` };

function fullName(f: (typeof ENTITY.founders)[number]) {
  return `${f.givenName} ${f.familyName}`;
}

export function homeGraph(field: Product) {
  const a = ENTITY.address;
  return graph(
    { "@type": "WebSite", "@id": WEBSITE_ID, url: `${SITE_URL}/`, name: ENTITY.name, inLanguage: "en", publisher: { "@id": ORG_ID } },
    {
      ...orgStub,
      legalName: ENTITY.legalName,
      foundingDate: ENTITY.foundingDate,
      logo: { "@type": "ImageObject", "@id": LOGO_ID, url: id(ENTITY.logo.path), contentUrl: id(ENTITY.logo.path), width: ENTITY.logo.width, height: ENTITY.logo.height, caption: ENTITY.name },
      image: { "@id": LOGO_ID },
      description: ENTITY.description,
      email: ENTITY.email,
      telephone: ENTITY.telephone,
      address: { "@type": "PostalAddress", ...a },
      areaServed: ENTITY.areaServed.map((name) => ({ "@type": "Country", name })),
      knowsAbout: ["Daily site reports", "Construction site diaries", "Construction project records", "Contracting company operations"],
      founder: ENTITY.founders.map((f) => ({ "@type": "Person", "@id": personId(f.id), name: fullName(f) })),
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: ENTITY.email, telephone: ENTITY.telephone, areaServed: "EG", availableLanguage: ["English", "Arabic"] }],
      sameAs: ENTITY.sameAs,
    },
    { "@type": "SoftwareApplication", "@id": appId(field.slug), name: field.name, url: id(`/${field.slug}`) },
    {
      "@type": "WebPage", "@id": id("/#webpage"), url: `${SITE_URL}/`, name: ENTITY.homeTitle, inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID }, about: { "@id": ORG_ID }, mentions: { "@id": appId(field.slug) }, primaryImageOfPage: { "@id": LOGO_ID },
    },
  );
}

export function aboutGraph(pageTitle: string) {
  return graph(
    { "@type": "AboutPage", "@id": id("/about#webpage"), url: id("/about"), name: pageTitle, inLanguage: "en", isPartOf: { "@id": WEBSITE_ID }, about: { "@id": ORG_ID }, mainEntity: { "@id": ORG_ID } },
    { ...orgStub, founder: ENTITY.founders.map((f) => ({ "@id": personId(f.id) })) },
    ...ENTITY.founders.map((f, i) => ({
      "@type": "Person", "@id": personId(f.id), name: fullName(f), givenName: f.givenName, familyName: f.familyName,
      jobTitle: f.jobTitle, description: ORIGIN.founders[i]?.text, worksFor: { "@id": ORG_ID }, sameAs: f.sameAs,
    })),
  );
}

export function productGraph(p: Product, opts: { title: string; screenshots: { src: string; caption: string }[]; operatingSystem?: string; inLanguage?: string | string[] }) {
  return graph(
    {
      "@type": "WebPage", "@id": id(`/${p.slug}#webpage`), url: id(`/${p.slug}`), name: opts.title, inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID }, about: { "@id": appId(p.slug) }, mainEntity: { "@id": appId(p.slug) }, breadcrumb: { "@id": id(`/${p.slug}#breadcrumb`) },
    },
    {
      "@type": "SoftwareApplication", "@id": appId(p.slug), name: p.name, url: id(`/${p.slug}`), description: p.summary,
      applicationCategory: "BusinessApplication", applicationSubCategory: p.short, operatingSystem: opts.operatingSystem,
      inLanguage: opts.inLanguage, countriesSupported: "EG", featureList: p.features.map((f) => f.title),
      screenshot: opts.screenshots.map((s) => ({ "@type": "ImageObject", url: id(s.src), caption: s.caption })),
      audience: { "@type": "BusinessAudience", audienceType: "Construction, contracting and trading companies" },
      publisher: { "@id": ORG_ID }, creator: { "@id": ORG_ID },
    },
    orgStub,
    {
      "@type": "BreadcrumbList", "@id": id(`/${p.slug}#breadcrumb`),
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ENTITY.name, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: p.name },
      ],
    },
  );
}

// Only answers Omar has confirmed. Mark confirmed items in copy.ts (e.g. a `confirmed: true` field) rather than parsing comments.
export function faqGraph(items: readonly { q: string; a: string }[] = FAQ.items) {
  return clean({
    "@context": "https://schema.org", "@type": "FAQPage", "@id": id("/#faq"), isPartOf: { "@id": id("/#webpage") },
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
}
```

`applicationSubCategory: p.short` gives "Daily site reports", which is visible on the page; the hand-written JSON in 6.3 used a longer phrase for readability. Either is fine; the code version is safer because it is visible.

### 7.3 `src/components/site/json-ld.tsx`

Same as S1 Fix 5 (Next's escaping advice: replace `<` with `<`, A):

```tsx
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
```

### 7.4 Wiring

- `app/page.tsx`: `<JsonLd data={homeGraph(PRODUCTS[0])} />` and, once the FAQ is confirmed, `<JsonLd data={faqGraph(confirmedFaq)} />`.
- `app/about/page.tsx`: `<JsonLd data={aboutGraph("About · Klarable")} />` (read the title from the same constant as `metadata.title`; make it a constant first).
- `app/[product]/page.tsx`: render `productGraph` only when `p.slug === "field"` (or when a product is marked `sold: true` in `products.ts`).
- Next recommends rendering JSON-LD "as a `<script>` tag in your `layout.js` or `page.js` components" (A). Put it in each `page.tsx`, not the root layout, so it never repeats on pages it does not describe.
- Optional typing: `schema-dts` (Next suggests it, A). It is a dev dependency only; the `clean()` helper means types must allow `null`, so type the inputs, not the output.

### 7.5 The logo file

Export `public/brand/logo/klarable-logo-512.png`: the ink symbol (`klarable-symbol.svg`, `#1D2B45`) centered on a solid white square, 512x512, with the same padding as the app icon. Reasons: Google wants at least 112x112, a format Google Search supports (BMP, GIF, JPEG, PNG, WebP, SVG, AVIF, A), and a look that works "on a purely white background" (A). SVG is allowed, but the current SVG relies on `currentColor` set by a root `color` attribute; a PNG removes any doubt about how a crawler renders it. Use the same PNG as the avatar on LinkedIn, Crunchbase and GitHub, so the image is identical everywhere.

### 7.6 A build check, so markup can't rot

No test runner exists in `apps/website`. Add a 40-line Node script, `apps/website/scripts/check-jsonld.mjs`, run after `next build` in CI (`node scripts/check-jsonld.mjs .next/server/app`):

- Find every prerendered `.html`; extract each `application/ld+json` block; `JSON.parse` it (fail on error).
- Fail if any of these keys appear anywhere: `aggregateRating`, `review`, `potentialAction`, `award`.
- Fail if any value is the string `"CONFIRM"`, `"TODO"`, `"null"` or empty.
- Fail if `/` lacks a `WebSite` node with `name: "Klarable"` and `url: "https://klarable.com/"`, or an `Organization` with `@id` `https://klarable.com/#org`.
- Fail if `Organization` appears in full (has `logo`) on any page other than `/`.
- Fail if any `url`, `item`, `sameAs` or `@id` is not `https://`.
- Fail if the home `WebPage.name` differs from the page's `<title>`.

This keeps the "visible equals marked up" rule enforced as the copy changes, which matters because the copy changes almost daily right now.

---

## 8. Validate, then watch

At ship:
1. Deploy the preview, then run the [Rich Results Test](https://search.google.com/test/rich-results) on `/`, `/about`, `/field`. Expect: Organization detected and valid; Breadcrumbs valid; Software App invalid for missing rating (expected, see 6.3).
2. Run the [Schema Markup Validator](https://validator.schema.org/) on the same URLs. Expect zero errors; the graph should show one `Organization` with two founders.
3. Search Console: URL Inspection on `/` after deploy, "Request indexing". Google's Organization doc gives exactly this order: validate, deploy, inspect, submit a sitemap (A). The sitemap comes from S1 Fix 2.
4. Bing Webmaster Tools: import from Search Console (S1 Fix 10), then inspect `/`.

Watch, monthly for the first six months:
- **Site name.** Search `site:klarable.com` and a brand query. Google says re-crawling "can take days to weeks" (A). If the result shows "klarable.com" or something odd after a month, check that the `<title>`, `og:site_name` and headings say "Klarable" too, then add `"alternateName": ["klarable.com"]` as the documented fallback (A).
- **Logo and knowledge panel.** A panel appears only "when there is enough information available on the open web" (A, Knowledge Panel Help). Expect none in the first months. When one appears, claim it with "Get verified on Google".
- **Knowledge Graph.** The Knowledge Graph Search API (`kgsearch.googleapis.com/v1/entities:search?query=Klarable&key=...`) shows whether Google has a Klarable entity yet. It needs an API key and Google says not to depend on it in production (A), so use it as an occasional manual check only.
- **Assistants.** Ask ChatGPT, Perplexity, Copilot, Gemini and Claude "What is Klarable?" once a month and log the answers (S2 has the prompt set). The test of this whole track is that they stop guessing "fintech" or "Klarna".

---

## 9. Off-site profiles, in order

Each profile uses the master record (section 4) verbatim. Each one links to `https://klarable.com`. Add its URL to `ENTITY.sameAs` the same day.

### 9.1 LinkedIn company page (this week)

LinkedIn requires only a LinkedIn account and ticking the box that "you have the right to act on behalf of the company" (B, LinkedIn Help). Fields to fill:

| Field | Value |
| --- | --- |
| Name | Klarable |
| Public URL | `linkedin.com/company/klarable` (claim it now, before someone else) |
| Website | https://klarable.com |
| Industry | Software Development |
| Company size | 2-10 employees (or 0-1 if only one founder is full time; pick the true band) |
| Company type | Privately held |
| Headquarters | Cairo, Egypt (street only if real) |
| Founded | The year from section 4, once confirmed |
| Tagline | Operations software for construction, contracting and trading companies. |
| About | The one-sentence definition, then two short lines: what Klarable Field does, and "Egypt first, then the Gulf." Same words as the site. |
| Specialties | Daily site reports, construction software, contracting companies, site engineers, project records |
| Logo | `klarable-logo-512.png` (or the 400x400 crop LinkedIn asks for) |

Why first: LinkedIn is a top-cited domain in Google AI Overviews and Perplexity (S2, Profound, C), it is the trust check Gulf and Egyptian buyers run (C7: 44.6% of Saudi adults and 17.6% of Egyptian adults have accounts, DataReportal, A-as-reported), and both founders already have a place to point their "current role" at. A Showcase page for Klarable Field: not now. One page, posted to by the founders, beats two thin ones.

### 9.2 Both founders' LinkedIn profiles (this week)

- Current role: "Co-founder" at the Klarable company page (so the logo links), with the role line from section 4.
- Headline includes "Klarable" and the category, e.g. "Co-founder, Klarable. Daily site reports for construction companies in Egypt."
- Website field: https://klarable.com.
- Then show a "LinkedIn" link under each founder's card on `/about`, and add the URL to that founder's `sameAs`.

### 9.3 Crunchbase organization profile (week 2) [K]

Free with a Crunchbase account; submissions are reviewed before they go live; a company email on the same domain as the website speeds approval [K, Crunchbase Help returned 403]. Fill: name, website, the one-sentence definition, Cairo HQ, founders (link their Crunchbase person profiles, which they create too), founded year, industries "Construction" and "Software" (or the closest Crunchbase categories), LinkedIn URL. Leave funding blank; never list investors or revenue that do not exist. Crunchbase is a widely scraped company database, so it is a cheap independent-looking confirmation of the facts. Evidence for its effect on search: D.

### 9.4 GitHub organization (reserve, don't feature)

Create `github.com/klarable` to hold the name; set the display name, the website and the logo. Do **not** add it to `sameAs` while it has no public content: an empty org adds no identity signal and looks abandoned. Add it if Klarable ever publishes something real (an open data template for site reports, an SDK). Evidence: D.

### 9.5 Other handles: reserve now, list later

Reserve `klarable` on X, Instagram, YouTube, TikTok and Facebook with the same logo, name and one-line bio and a link to klarable.com. Add one to `sameAs` only once it posts real content on a schedule. The cheap win is preventing squatting and impersonation. Evidence: D.

### 9.6 Google Business Profile: not yet

Rules (A, GBP guidelines): eligible if the business "has a physical location that customers can visit, or travels to customers where they are"; a virtual office "isn't eligible"; a coworking office qualifies only with "clear signage", customers received "during business hours", and staff "during business hours"; P.O. boxes are "not acceptable"; the name must not carry "unnecessary information" (no "Klarable construction software Cairo"); service-area businesses "should hide your business address".

Klarable's case: today the founders visit customers' offices for demos and setup ("At your office or on a call"). Read literally, that is "travels to customers". But the service-area model is built for plumbers and cleaners, and a SaaS company listing itself that way is a gray area that video verification can fail. A suspension, or a profile that later gets removed, leaves a bad trail. My recommendation: **wait for a real, staffed Cairo office with a sign.** Then create the profile with the exact master-record name, the primary category closest to "Software company", the same phone and website as the site, and hours that are true. Then add `address.streetAddress` and `telephone` to the JSON-LD on the same day so the two match. Whitespark's panel ranks "HTML NAP matching GBP NAP" 15th of 187 factors for the local pack (B): match them exactly once both exist.

### 9.7 Bing Places and Apple Business Connect: same rule, same day as GBP [K]

Bing Places lets you import a verified Google Business Profile, which keeps the two identical [K, the guidelines page did not render]. S2 cites Microsoft telling businesses to register for location-based AI answers. Apple Business Connect (Apple Maps, Siri) follows the same physical-location logic [K]. Do all three in one sitting, from the same record, after the office exists.

### 9.8 Wikidata: not yet, and not by us

Wikidata accepts an item if it has a Wikipedia sitelink, or is "a clearly identifiable conceptual or material entity" that "can be described using serious and publicly available references", or fills a structural need (A). Its autobiography page says "you should not create an item about yourself unless you are sure that it fulfils the notability criteria", and your own website may be cited only "for information about yourself" (A). Today Klarable has no independent references, so an item would likely be deleted and would look self-promotional. Revisit when two or three independent articles exist (trade press, a startup outlet, an accelerator's public cohort page). If someone independent creates it, check that its "official website" (P856), "inception" (P571), "headquarters" (P159), "founded by" (P112) and LinkedIn ID (P4264) match the master record, and only then add the Wikidata URL to `sameAs`. Paid editing must be declared (A).

### 9.9 Wikipedia: no

Company notability needs "significant coverage in multiple reliable secondary sources that are independent of the subject" and excludes launch news, funding news and directory listings (A, cited in S2). A founder-written page is a conflict of interest and would be removed. Out of scope for at least a year.

### 9.10 Directories

Software directories (G2, Capterra, GetApp, SaaSworthy, Product Hunt) are in S2 section 8.2. Rule for this track: each listing uses the master record verbatim, the same logo and the same URL. A directory listing with a different description is a small vote for a different entity.

---

## 10. NAP: the rules

"NAP" is name, address, phone. For Klarable now it is name, city, email, website.

1. **One master record** (section 4), and every surface copies from it.
2. **Exact match, not near match.** "Klarable" vs "Klarable Egypt" vs "Klarable Software" are three strings to a parser.
3. **Add a field everywhere on the same day, or nowhere.** When the phone exists, it goes to the footer, `/about`, JSON-LD, LinkedIn, Crunchbase and GBP in one sitting.
4. **Never publish a field that is not real**: no virtual office, no borrowed phone, no founder's home.
5. **Changes are logged.** If the address changes, update every surface the same week and keep a list of where the record lives (a short table in `brand/` or this file).

How strong is the evidence? For the local pack, citations and NAP consistency have been losing weight for a decade (Whitespark 2026, 47 experts, B). For AI visibility the same panel puts unstructured mentions near the top (the quality of unstructured citations ranks 4th of 187 for AI search) and says "In AI SEO, mentions (citations) are the new link" (B). So for a pre-office SaaS company, NAP matters less as a ranking factor and more as an identity factor: it keeps every mention pointing at the same Klarable.

---

## 11. Sequence

| When | Do | Owner |
| --- | --- | --- |
| Before the PR | Omar answers section 13 (at least founders' LinkedIn URLs and how Field runs). Export `klarable-logo-512.png`. | Omar, designer |
| PR 1 (with S1 Fixes 1 to 6) | `entity.ts`, `schema.ts`, `json-ld.tsx`, wiring on `/`, `/about`, `/field`, the build check. | Session |
| Day of deploy | Rich Results Test, Schema validator, Search Console inspection, Bing import. | Session, Omar |
| Week 1 | LinkedIn company page; both founders' profiles; "LinkedIn" links on `/about`; add URLs to `sameAs`; redeploy. | Omar, Mohammed |
| Week 2 | Crunchbase org and founder profiles; reserve X, Instagram, YouTube, TikTok, Facebook, GitHub handles. | Omar |
| When approved | Visible one-sentence definition on home and `/about`; switch `ENTITY.description`. | Omar, session |
| When registered | `legalName`, `foundingDate`, tax and VAT numbers in footer, `/legal` and JSON-LD on one day. | Omar |
| When FAQ is final | `FAQPage` generated from confirmed items. | Session |
| When an office exists | GBP, Bing Places, Apple Business Connect; street address and phone everywhere on the same day. | Omar |
| When CRM or Office is sold | `SoftwareApplication` on its page. | Session |
| After independent press | Wikidata check (by an independent editor or with the paid-editing disclosure). | Later |

---

## 12. Risks and how to avoid them

| Risk | Avoid it by |
| --- | --- |
| Markup says something the page does not (e.g. a definition not yet on the page) | Build from `copy.ts`; the build check fails on mismatched titles; never hand-write JSON in a page. |
| A placeholder ships (`"CONFIRM"`, an empty phone) | `null` facts are dropped by `clean()`; the build check fails on placeholder strings. |
| Google picks the wrong site name | Same "Klarable" in `<title>`, `og:site_name`, `WebSite.name`, header; fallback `alternateName` documented. |
| Confusion with Klarna | Consistent category, city and product name across every profile; LinkedIn and Crunchbase first. Never name Klarna in markup. Also worth a separate trademark check on "Klarable" in Egypt and the GCC (out of scope here; WIPO Global Brand Database is the place to start). |
| GBP suspension | Wait for a real office; exact name; no keywords in the name. |
| Founders' privacy | Only roles and LinkedIn in markup; no personal email, phone or home city. `sadekomar.com` in `sameAs` only if Omar wants it. |
| Over-claiming products | `SoftwareApplication` only for products a buyer can get now. |
| Rich Results Test red marks worry someone | Documented here as expected for Software App; no ranking effect (A). |

---

## 13. Questions for Omar

1. **Legal name and registration**: what is it (or when)? Until then `legalName` stays out.
2. **Founding date**: the year (or month) to publish.
3. **Address**: is "Cairo, Egypt" all we say for now? Is there an office with a sign, staffed in working hours? (Decides GBP.)
4. **Phone**: is there a +20 number the company controls? Also unlocks the WhatsApp CTA.
5. **Founders' LinkedIn URLs**, and OK to show them on `/about`. Omar: should `sadekomar.com` be linked to Klarable?
6. **How does Klarable Field run** on the site engineer's phone: in the browser (PWA), an Android app, an iOS app? Does it also have English?
7. **Do CRM and Office count as on sale today?** Decides whether their pages get `SoftwareApplication`.
8. **The one-sentence definition**: approve the wording in section 4 (or change it) and where it shows on the page.
9. **Who answers demo requests in Arabic?** Decides `availableLanguage`.

---

## Sources

Primary, engines and standards (A):

- Google, Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Google, Site names: https://developers.google.com/search/docs/appearance/site-names
- Google, General structured data guidelines: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google, Introduction to structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Google, Software app structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Google, ProfilePage structured data: https://developers.google.com/search/docs/appearance/structured-data/profile-page
- Google, Latest Search Central updates (FAQ rich result deprecated 8 May 2026 and removed 15 Jun 2026; breadcrumbs desktop only 22 Jan 2025; review guideline 24 Jul 2026): https://developers.google.com/search/updates
- Google, FAQPage (now redirects to the updates log): https://developers.google.com/search/docs/appearance/structured-data/faqpage
- Google Search Central blog, Simplifying the search results page: sitelinks search box (21 Oct 2024): https://developers.google.com/search/blog/2024/10/sitelinks-search-box
- Google, AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Google, Image SEO best practices (supported formats): https://developers.google.com/search/docs/appearance/google-images
- Google, Favicon in Search: https://developers.google.com/search/docs/appearance/favicon-in-search
- Google, Knowledge Graph Search API: https://developers.google.com/knowledge-graph
- Google Business Profile Help, Guidelines for representing your business: https://support.google.com/business/answer/3038177
- Google Business Profile Help, Add or claim your Business Profile: https://support.google.com/business/answer/2911778
- Google Knowledge Panel Help, Claim your knowledge panel: https://support.google.com/knowledgepanel/answer/9787176
- Google Knowledge Panel Help, About knowledge panels: https://support.google.com/knowledgepanel/answer/9163198
- schema.org, Organization: https://schema.org/Organization
- schema.org, OnlineBusiness: https://schema.org/OnlineBusiness
- schema.org, SoftwareApplication: https://schema.org/SoftwareApplication
- schema.org, Person: https://schema.org/Person
- Next.js, JSON-LD guide (last updated 2 Mar 2026): https://nextjs.org/docs/app/guides/json-ld
- Wikidata, Notability: https://www.wikidata.org/wiki/Wikidata:Notability
- Wikidata, Autobiography: https://www.wikidata.org/wiki/Wikidata:Autobiography
- Wikipedia, Notability (organizations and companies) (via S2): https://en.wikipedia.org/wiki/Wikipedia:Notability_(organizations_and_companies)

Platforms about their own products, and structured surveys (B):

- LinkedIn Help, Create a LinkedIn Page: https://www.linkedin.com/help/linkedin/answer/a543852
- Microsoft Advertising blog, Optimizing your content for inclusion in AI search answers (Krishna Madhavan, 8 Oct 2025): https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers
- Whitespark, 2026 Local Search Ranking Factors (47 experts, 187 factors, published 6 Nov 2025): https://whitespark.ca/local-search-ranking-factors/

Own checks (C): curl of https://klarable.com `/`, `/field`, `/about`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` on 4 Dec 2026; read of `apps/website` at `136c574`.

Tried and not read: Crunchbase Help "How do I add my company" (HTTP 403); Bing Places home and help (redirected to `bing.com/forbusiness`, which rendered no guideline text); Bing Webmaster Guidelines (rendered title only); the Bing blog URL for AI answers (404; the Microsoft Advertising copy above was read instead). The shared web search budget for this run was spent before this track started, so no open-ended search was possible; every claim above comes from a page fetched directly.
