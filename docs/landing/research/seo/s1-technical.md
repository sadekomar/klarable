# S1. Technical SEO for klarable.com (Next.js 16.4, static)

Track: metadata API, sitemap, robots, canonical, OG and X cards, hreflang plan for Arabic, Core Web Vitals, images and fonts. Live audit of https://klarable.com done on 4 Dec 2026, plus a read of `apps/website` at commit `136c574`.

Method. I fetched the live HTML of `/`, `/field`, `/crm`, `/office` and `/about`, plus `robots.txt`, `sitemap.xml`, `llms.txt`, the OG image, redirects and odd URLs, with curl. I measured lab vitals with Playwright and real Chrome (mobile viewport, 4x CPU slowdown, network shaping on). PageSpeed Insights hit its daily quota (HTTP 429) and a local Lighthouse run was blocked in this session, so there are **no Lighthouse scores here**. Run PSI once by hand after the fixes land. Next.js guidance comes from the docs bundled with the installed version (`node_modules/next/dist/docs`, Next 16.4.6), so it matches exactly what we run. The web search budget ran out partway through. Every claim below cites a page I fetched in full.

Evidence ratings: **A** = primary source from the search engine or framework itself (Google Search Central, Bing, Next.js docs, web.dev). **B** = a primary source from a standards body or a vendor about its own crawler (ogp.me, OpenAI, IndexNow). **C** = my own measurement on the live site (one run, lab only).

---

## 1. The short version

The site is in good shape where it matters most. Every page is prerendered static HTML (`x-nextjs-prerender: 1`, served from Vercel cache). Real text sits in the HTML, there is one `h1` per page, titles and descriptions are mostly unique, the OG image renders at build time, HTTPS has HSTS, www and http both 308 to `https://klarable.com`, trailing slashes 308 away, unknown URLs return a real 404, and CLS measured 0.000.

What is missing is the plumbing search engines use to find, trust and label a new site:

1. **No `robots.txt`** (404).
2. **No `sitemap.xml`** (404).
3. **No canonical tag on any page.** `/?utm_source=x` returns 200 with no canonical, so every tagged link creates a duplicate.
4. **No structured data** (no JSON-LD at all). So Google has no `WebSite` site name and no `Organization` logo or contact.
5. **OG tags are incomplete.** `og:url`, `og:type`, `og:site_name` and `og:locale` are all missing (`og:url` and `og:type` are *required* by the protocol). Every page shares the same OG image.
6. **`/about` reuses the homepage description**, word for word.
7. **The homepage LCP is held back by our own entrance animation.** The LCP element is the hero sub-line, which fades in after a 600 ms delay. Lab LCP: 2.46 s on a throttled phone. That is right at Google's 2.5 s "good" line, with no margin.
8. **The homepage HTML is heavy:** 317 KB raw (60 KB brotli), 1,461 DOM nodes (above Lighthouse's 1,400 "excessive" line), 215 KB of inline SVG, and **11 copies of the contact dialog**.
9. **On `/field`, the LCP image is `loading="lazy"`.** It should be eager, with high fetch priority.
10. **Search Console and Bing Webmaster Tools are not set up yet.** No verification tag shows, and DNS may already hold one, so check. Without them we cannot see indexing at all.

Do fixes 1 to 6 in one small PR. Together they are about 150 lines and need no design change. Do 7 to 9 in a second PR, because they touch the hero. Then do 10 by hand.

---

## 2. What the live site sends today

### 2.1 Status codes and URL hygiene (evidence C)

| Request | Result | Verdict |
| --- | --- | --- |
| `https://klarable.com/` | 200, prerendered, `x-vercel-cache: HIT` | Good |
| `http://klarable.com/` | 308 to `https://klarable.com/` | Good |
| `https://www.klarable.com/` | 308 to `https://klarable.com/` | Good. Apex is the canonical host. |
| `/field/` and `/about/` | 308 to the no-slash URL | Good |
| `/Field` | 404 | Fine (no mixed-case duplicates) |
| `/this-does-not-exist` | 404 with the branded page | Good (a real 404, not a soft 404) |
| `/?utm_source=x` | 200, **no canonical** | **Fix**: needs a canonical |
| `/robots.txt` | **404** (34 KB HTML 404 page) | **Fix** |
| `/sitemap.xml` | **404** | **Fix** |
| `/llms.txt` | 404 | Optional, see section 9 |
| `/opengraph-image?…` | 200, PNG, 1200x630, 40 KB | Good |
| `/favicon.ico`, `/apple-icon.png`, `/manifest.webmanifest` | 200 | Good |
| Response headers | `strict-transport-security: max-age=63072000`; static chunks are `max-age=31536000, immutable` | Good |

### 2.2 The `<head>` on each page (evidence C)

| Page | `<title>` | Description | Canonical | og:url / type / site_name / locale | JSON-LD |
| --- | --- | --- | --- | --- | --- |
| `/` | Klarable: operations software for contractors | "Operations software for construction, contracting and trading companies." | none | none | none |
| `/field` | Klarable Field: daily site reports | Field-specific, good | none | none | none |
| `/crm` | Klarable CRM: sales and quotes | CRM-specific, good | none | none | none |
| `/office` | Klarable Office: technical office | Office-specific, good | none | none | none |
| `/about` | About · Klarable | **same as the homepage** | none | none | none |

What is present on every page: `charset`, `viewport`, `theme-color`, `color-scheme`, a manifest link, favicon (48x48), apple-touch-icon (180x180), one font preload, `og:title`, `og:description`, `og:image` (with type, width, height and alt), `twitter:card=summary_large_image`, and Twitter title, description and image. `<html lang="en">` is set.

Other things I noticed:

- **Title on `/about`.** "About · Klarable" is thin. Google's title guidance asks for "descriptive and concise" titles and warns against vague labels ([Google, title links](https://developers.google.com/search/docs/appearance/title-link), A). Better: "About Klarable: the team behind Klarable Field".
- **Homepage title versus h1.** The title says "operations software for contractors". The h1 says "Every site's daily report, on your phone by evening." Google builds title links from the `<title>`, the h1, `og:title`, prominent text and anchors ([title links](https://developers.google.com/search/docs/appearance/title-link), A). When the two disagree, Google may rewrite the title. The homepage now sells Field first, so the title should name the product and the job. One option: "Klarable: daily site reports for construction companies". Keyword choice belongs to the keyword track; the technical point is to make the title and h1 agree.
- **Product titles drop the brand separator.** They use `title.absolute`, so "Klarable Field: daily site reports" carries the brand because the product name contains it. That is fine. Keep it.
- **One OG image for all five pages.** It always shows the descriptor line. Product pages should get their own card (see 4.4).
- **No `robots` meta and no `X-Robots-Tag`.** That is correct for production. Vercel adds `noindex` to preview deployments by itself, so preview URLs will not leak into the index.

### 2.3 Weight and structure (evidence C, one lab run)

| | `/` | `/field` | `/about` |
| --- | --- | --- | --- |
| HTML raw / brotli | 317 KB / 60 KB | 113 KB | 68 KB |
| DOM nodes | **1,461** | 586 | 432 |
| Inline `<svg>` elements | 61 (215 KB of markup) | 14 | 7 |
| `<dialog>` elements | **11** | 4 | (n/a) |
| `<img>` elements | 0 | 4 | 0 |
| JS (decoded) | 581 KB | 581 KB | 581 KB |
| CSS (decoded) | 68 KB (14.5 KB brotli) | same | same |
| Fonts | 59 KB | 49 KB | 49 KB |
| RSC prefetch (`fetch`) | 138 KB | 138 KB | 138 KB |

The JS is about 213 KB brotli across 11 chunks. About 190 KB of that is React DOM, the Next router and the runtime: the App Router baseline. Our own code is about 23 KB brotli. So JS is **not** the place to look for big wins. The HTML is.

---

## 3. Fixes, in priority order

Each fix lists the file, the change and why. Code is written for this repo (`apps/website/src/...`).

### P0. Discovery and identity (one PR, about 150 lines)

#### Fix 1. Add `app/robots.ts`

Next serves `app/robots.ts` as `/robots.txt` and caches it as static ([Next docs, robots.txt](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots), A). Google takes a `Sitemap:` line in robots.txt as one way to submit a sitemap ([Google, build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), A).

```ts
// apps/website/src/app/robots.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
```

Decision for Omar: AI crawlers. The `*` rule already lets in `OAI-SearchBot` (ChatGPT search), `GPTBot` (OpenAI training), `PerplexityBot`, `ClaudeBot`, `Google-Extended` and the rest. Goal 2 says we want AI assistants to recommend us, so **allow all of them**. OpenAI says plainly that `OAI-SearchBot` decides whether a site appears in ChatGPT search answers, and that each OpenAI bot is controlled on its own ([OpenAI, crawlers](https://developers.openai.com/api/docs/bots), B). A marketing site has nothing to protect from training. Blocking `GPTBot` would only make the model know less about us. Keep the file simple, with one `*` rule. Do not block `/_next/`: Google has to fetch JS and CSS to render the page.

#### Fix 2. Add `app/sitemap.ts`

Google says a site under about 500 well-linked pages "might not need" a sitemap. It names "a new site with few external links" as a case where a sitemap helps ([Google, sitemaps overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), A). That is us. Google and Bing both **ignore `priority` and `changefreq`** ([Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap); [Bing](https://blogs.bing.com/webmaster/July-2023/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search), A). Both use `lastmod` only if it is accurate. Bing says not to set it to the date the sitemap was built ([Bing](https://blogs.bing.com/webmaster/July-2023/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search), A). So **do not write `lastModified: new Date()`**, even though the Next docs example does. Keep a hand-set date per page, and change it when the page's content really changes.

```ts
// apps/website/src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";

// lastModified = the day the page's words or pictures last changed in a way a reader would notice.
// Update it by hand in the PR that changes the page. Never new Date(): Bing and Google ignore lastmod that lies.
const PAGES: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-12-04" },
  { path: "/about", lastModified: "2026-12-04" },
  ...PRODUCTS.map((p) => ({ path: `/${p.slug}`, lastModified: p.lastModified ?? "2026-12-04" })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, lastModified }) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
```

Add `lastModified?: string` to the product type in `src/lib/products.ts`, or keep the dates in this file. No image sitemap yet. Google indexes images from `<img src>`, and an image sitemap is for "images Google might not otherwise find" ([Google, image SEO](https://developers.google.com/search/docs/appearance/google-images), A). Ours are linked from the page.

#### Fix 3. A self-referencing canonical on every page

A canonical is a "strong signal". Google asks for a self-referencing canonical with an absolute URL ([Google, consolidate duplicate URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), A). It fixes the `?utm_…` and `?gclid=…` duplicates every campaign link will create. Next resolves relative `alternates.canonical` values against `metadataBase` and prints an absolute URL ([Next docs, generateMetadata › metadataBase](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadatabase), A).

**Trap.** Next merges metadata **shallowly**: a page that sets `alternates` or `openGraph` replaces the whole object from the layout ([Next docs, generateMetadata › Merging](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#merging), A). Do not set `alternates.canonical: "/"` in the root layout. Every page that forgot to override it would then point its canonical at the homepage, which tells Google to drop that page. Set the canonical **in each page**, with a small helper:

```ts
// apps/website/src/lib/site.ts
import type { Metadata } from "next";

export const SITE_URL = "https://klarable.com";
export const SITE_NAME = "Klarable";

/** Per-page metadata with canonical + full OG. Use in every page.tsx so nothing inherits the wrong URL. */
export function pageMeta({ path, title, description, ogImage }: {
  path: string;            // "" for home, "/field", "/about"
  title: Metadata["title"];
  description: string;
  ogImage?: string;        // omit to use the route's opengraph-image file
}): Metadata {
  const url = path || "/";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      title: typeof title === "string" ? title : undefined,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    twitter: { card: "summary_large_image" },
  };
}
```

`page.tsx` (home): `export const metadata = pageMeta({ path: "", title: { absolute: META_TITLE }, description: DESCRIPTOR_LONG })`.
`about/page.tsx`: `pageMeta({ path: "/about", title: "About Klarable: …", description: ABOUT.meta })`.
`[product]/page.tsx` → in `generateMetadata`: `pageMeta({ path: \`/${p.slug}\`, title: { absolute: … }, description: p.summary })`.

Check the `opengraph-image` file convention after this change. Those files should still win for `og:image` when `images` is left out, but confirm in the built HTML. If the page-level `openGraph` object drops the file image, pass the image URL explicitly.

#### Fix 4. Complete the OG tags (`og:url`, `og:type`, `og:site_name`, `og:locale`)

ogp.me lists four required properties for every page: `og:title`, `og:type`, `og:image` and `og:url` ([ogp.me](https://ogp.me/), B). We send two of the four. `og:site_name` and `og:locale` are "generally recommended". The `pageMeta` helper above adds all of them. LinkedIn and WhatsApp previews (where Egyptian contractors will share us) read these tags. A missing `og:url` can make shared tagged links show up as separate objects.

#### Fix 5. Structured data: `WebSite` + `Organization` on the homepage only

- `WebSite` with `name` and `url` is how Google picks the **site name** shown above the result. It must be on the home page ([Google, site names](https://developers.google.com/search/docs/appearance/site-names), A).
- `Organization` goes on the home page or the about page, and not on every page. It has no required properties. The recommended ones are `name`, `url`, `logo` (at least 112x112, crawlable, readable on white), `sameAs`, `contactPoint`, `email`, `legalName` and `foundingDate` ([Google, Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), A).
- **Do not add `SoftwareApplication` for a rich result.** Google requires `offers.price` and either `aggregateRating` or `review` ([Google, software app](https://developers.google.com/search/docs/appearance/structured-data/software-app), A). We have no public price and no reviews, and we must not invent any. Plain `SoftwareApplication` with no offer or rating is valid schema.org, and it helps machines read "Klarable Field is a web app for daily site reports". But it will not earn a rich result. Add it to `/field` only if Omar wants it. It costs nothing.
- **FAQPage markup no longer earns a rich result.** Google retired the FAQ rich result in 2026 ("no longer shown in Google Search results", 15 June entry, [Google, FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage), A). Keep the FAQ as visible HTML. That is what Google and AI assistants read.

```tsx
// apps/website/src/components/site/json-ld.tsx
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Next's JSON-LD guide: escape "<" so a string can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

// in app/page.tsx (home only)
const org = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://klarable.com/#website",
      name: "Klarable",
      url: "https://klarable.com/",
      publisher: { "@id": "https://klarable.com/#org" },
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": "https://klarable.com/#org",
      name: "Klarable",
      url: "https://klarable.com/",
      logo: "https://klarable.com/brand/logo/klarable-mark-512.png", // a PNG of the mark, at least 112x112, on white
      email: "contact@klarable.com",
      description: "Operations software for construction, contracting and trading companies.",
      founder: [{ "@type": "Person", name: "Omar Sadek" }, { "@type": "Person", name: "Mohammed Shoukry" }],
      areaServed: ["EG"],
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: "contact@klarable.com", availableLanguage: ["en", "ar"] }],
      sameAs: [ /* LinkedIn company page, X, etc. once they exist. Leave out until real. */ ],
    },
  ],
};
```

Notes. Google's Organization page does not list `founder`. It is valid schema.org, and other engines and AI systems can read it, but do not expect Google to show it. Add `legalName` and `foundingDate` only once the company registration is final. Put the JSON-LD in `page.tsx`, as the Next guide recommends ([Next docs, JSON-LD](https://nextjs.org/docs/app/guides/json-ld), A). Check it with the Rich Results Test and validator.schema.org.

The logo must be a real image URL, a PNG or SVG that Google Images supports. The current mark lives in `public/brand/logo/`. Export a square PNG of the mark at 512x512 on white for this.

#### Fix 6. A unique description for `/about`

Google: "Identical or similar descriptions on every page of a site aren't helpful" ([Google, snippets](https://developers.google.com/search/docs/appearance/snippet), A). Write one from the About copy. Something like: "Klarable is built by Omar Sadek and Mohammed Shoukry, out of two working construction and trading companies in Egypt. Who we are, how we work, and who you'll talk to." The wording must come from approved copy.

A small extra for the homepage. The current description is just the descriptor (73 characters). Google does not cap description length ([snippets](https://developers.google.com/search/docs/appearance/snippet), A), so give the homepage one or two sentences that name Field and the outcome. For example, take the hero sub-line: "Your site engineers fill in one report a day on their phones. Each evening you see which sites sent it, how many people worked and what stopped work."

### P1. Speed and HTML weight (second PR, touches the hero)

#### Fix 7. Let the homepage LCP paint at first render

Measured (C): on a throttled phone, homepage LCP is **2,456 ms**, and the LCP element is the hero sub-line `<p class="k-fade-up" style="--d:600ms">`. Chromium excludes "elements with an opacity of 0" from LCP candidates ([web.dev, LCP](https://web.dev/articles/lcp), A). The h1 is split into one `inline-block` span per word, and each word animates from `opacity: 0`. So each word is a tiny separate candidate, and the largest text block becomes the sub-line. That line waits 600 ms, then fades over 700 ms. Result: LCP lands about 1.3 s after first paint (FCP was 1,128 ms). Google's "good" line is 2.5 s at the 75th percentile of real users ([Google, Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals), A). Real Egyptian mobile networks are slower than my lab, so field LCP will likely land in "needs improvement".

Options, in order of preference:
- **a.** Animate the sub-line and the CTA row with `transform` only, and start at `opacity: 1`. Keep the word-by-word rise on the h1 if Omar loves it. *Or*
- **b.** Drop the delay on the sub-line to 0 and start it at `opacity: 0.01`. Chrome then counts it at first paint, but this is a hack and fragile. *Or*
- **c.** Wrap the h1 words so the whole h1 is one text block. Keep the per-word animation as a `transform` only, with no opacity change. The h1 (the biggest text) then becomes the LCP at first paint.

Option c gives the best result: the LCP is the headline, and it paints at FCP. Expected lab LCP is about 1.1 to 1.2 s. Check with the Web Vitals extension or PSI after the change. Reduced-motion users already get no animation (`globals.css` line 109).

Lower risk: the `[data-reveal]` sections start at `opacity: 0` too, but they are below the fold, so they do not affect LCP.

#### Fix 8. Cut the homepage HTML: dialogs and duplicate SVG

- **11 `<dialog>` elements.** Each `ContactButton` renders its own copy of the "Book a 30-minute demo" dialog. Render **one** dialog in the layout. Each button opens it with its topic (`data-topic` plus a small context or event). That saves about 10 copies of the dialog DOM. It also stops the email address and dialog text repeating 11 times in the visible text extract, which looks spammy to text-based crawlers and AI readers.
- **The crew SVGs render twice.** Both the desktop (`hidden xl:block`) and the phone (`xl:hidden`) crew scenes are in the HTML. `display: none` still costs bytes, parsing and DOM nodes. The crew SVG also draws 4 characters a second time in the "phone" set. Options: render one scene and lay it out responsively with CSS, or mount the crew in a client component after hydration, with a sized placeholder so CLS stays at 0. The crew is decorative (`aria-hidden`), so search engines lose nothing if it is client-only. But keep any meaningful text in the server HTML.
- **Below-the-fold sections:** add `content-visibility: auto` with a `contain-intrinsic-size` to the long lower sections (Details, Founders, Finale). web.dev describes it as a way to "lazily render off-screen DOM elements", which cuts initial render work and helps INP ([web.dev, DOM size and interactivity](https://web.dev/articles/dom-size-and-interactivity), A).
- **Target:** under 1,000 DOM nodes and under 150 KB raw HTML on `/`. Lighthouse warns at 800 nodes and flags 1,400 as excessive ([same source](https://web.dev/articles/dom-size-and-interactivity), A).

#### Fix 9. `/field`: make the hero image eager and high priority

The first `<img>` on `/field` (`field-home.webp`, in the hero's `ProductMock`) is the LCP element, and it ships with `loading="lazy"`. In Next 16, `priority` is deprecated in favour of `preload`. The docs say that in most cases you should use `loading="eager"` or `fetchPriority="high"` instead ([Next docs, Image › preload](https://nextjs.org/docs/app/api-reference/components/image#preload), A). Set `loading="eager" fetchPriority="high"` on the hero screenshot only.

Also check:
- `sizes="300px"` / `"340px"` with `fill`. At DPR 3 the browser picks the 1080w file. That is fine, but cap `deviceSizes` or use `quality` 70 if the files are heavy. Next 16 allows only qualities in `images.qualities`, which defaults to `[75]` ([Next docs, images config](https://nextjs.org/docs/app/api-reference/config/next-config-js/images), A).
- `field-summary.webp` is a raw `<img>` at 780x8420 and 213 KB. It is lazy and below the fold, which is fine. If it shows in a scroll frame, crop it to what shows, or serve it through `next/image` so phones get a smaller file.
- `minimumCacheTTL` defaults to 4 hours. For files in `/public/screens`, prefer **static imports** (`import shot from "@/../public/screens/field-home.webp"`). Next then hashes the file and serves it `immutable`, and the image gets real `width` and `height` and a blur placeholder for free ([Next docs, images config › minimumCacheTTL](https://nextjs.org/docs/app/api-reference/config/next-config-js/images), A).

### P2. Polish

- **Fix 10. Search Console and Bing Webmaster Tools.** Add `klarable.com` as a **Domain property** in Google Search Console (DNS TXT record, which covers http, https, www and apex). Submit `https://klarable.com/sitemap.xml`. In Bing Webmaster Tools, use "Import from Google Search Console". That brings Bing, and through Bing's index the ChatGPT and Copilot search surfaces, in five minutes. DNS verification keeps the HTML clean. If you would rather use a meta tag, Next takes `metadata.verification: { google: "…", other: { "msvalidate.01": "…" } }`.
- **Fix 11. IndexNow.** Bing recommends IndexNow "for real-time URL submission" next to sitemaps ([Bing](https://blogs.bing.com/webmaster/July-2023/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search), A). The protocol: host a `{key}.txt` file at the root, then POST changed URLs to `/indexnow` ([IndexNow docs](https://www.indexnow.org/documentation), B). For a five-page site, a tiny script (`scripts/indexnow.ts`) that runs after a production deploy and posts the sitemap URLs is enough. Google does not take part. Use Search Console for Google.
- **Fix 12. A per-product OG image.** Copy `opengraph-image.tsx` into `app/[product]/` and pick the card line from the product (Field: "Klarable Field. Daily site reports."). The OG file's own header comment already describes this. New card lines need Omar's approval in `copy/approved-copy.md`. Also give `/about` its own card ("Built one day at a time." is already an approved line).
- **Fix 13. `twitter-image`.** Not needed. X falls back to the OG tags, and Next already prints `twitter:image` from the OG file. Leave it.
- **Fix 14. The anchor-only header links** (`/#try`, `/#faq`, `/#owners`) are fine for users. Crawlers do not treat fragments as separate pages. The links that matter for crawling (`/field`, `/crm`, `/office`, `/about`) are real `<a href>` links in the header or footer of every page. Google needs exactly that: "`<a>` elements with an `href`" ([Google, crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), A). Keep it that way. Do not turn the product links into buttons.
- **Fix 15. The 138 KB of RSC prefetch** on every page load comes from `<Link>` prefetching the other routes when they enter the viewport. It does not hurt SEO, but it costs phones data on Egyptian mobile plans. Consider `prefetch={false}` on footer links. Keep prefetch on the main product links.
- **Fix 16. Favicon set.** Fine as is (48x48 ICO, 180x180 apple icon, 192 and 512 PNG in the manifest). Google shows the favicon in mobile results and wants a square icon of at least 48x48 that it can crawl. We meet that.
- **Fix 17. `viewport.themeColor` / `colorScheme: "light"`.** Fine.

---

## 4. Next.js 16 specifics worth knowing

1. **Static prerender means no streaming-metadata worry.** Next 16 can stream `generateMetadata` results into `<body>` for slow pages. It sends blocking metadata to "HTML-limited bots" (a list that includes Bingbot, Twitterbot and Slackbot) ([Next docs, generateMetadata › Streaming metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata#streaming-metadata); [htmlLimitedBots](https://nextjs.org/docs/app/api-reference/config/next-config-js/htmlLimitedBots), A). All our routes are prerendered (`dynamicParams = false` plus `generateStaticParams`), so metadata is in `<head>` for everyone. I confirmed this in the live HTML. Do not set `htmlLimitedBots`. Keep pages static: no `cookies()` or `headers()` in pages.
2. **Shallow merge** of `openGraph`, `twitter`, `alternates` and `robots` (see Fix 3). This is the most common way Next sites ship wrong canonicals.
3. **`metadataBase`** is already set in the root layout. Keep it. Relative URLs in metadata depend on it, and without it the build fails.
4. **`opengraph-image.tsx`** is rendered at build time and gets a content hash in the query string (`?544db60332ace615`). That is good for cache busting. Social platforms cache aggressively, so after a card changes, use LinkedIn's Post Inspector and Facebook's Sharing Debugger to force a refresh.
5. **`next/image` in 16:** `priority` is deprecated, so use `loading="eager"` / `fetchPriority="high"` (or `preload`). `images.qualities` is required and defaults to `[75]`. AVIF and WebP are already enabled in `next.config.ts`.
6. **`next/font`** self-hosts the files at build time, with no request to Google from the visitor. It preloads the subsets in `subsets` by default and generates a metric-matched fallback (`adjustFontFallback`, on by default) ([Next docs, Font](https://nextjs.org/docs/app/api-reference/components/font), A). That is why CLS is 0 with `display: "swap"`.

---

## 5. Core Web Vitals: targets and how we stand

| Metric | Google "good" (p75, real users) | Lab today `/` | Lab today `/field` | Lab today `/about` |
| --- | --- | --- | --- | --- |
| LCP | ≤ 2.5 s | **2.46 s** (sub-line, delayed by animation) | 1.39 s (lazy hero image) | 0.90 s |
| CLS | < 0.1 | 0.000 (after a full scroll) | 0.000 | 0.000 |
| INP | < 200 ms | not measured (needs real taps) | (n/a) | (n/a) |
| TTFB | (n/a) | 515 ms (from a US datacenter, Vercel iad1 cache) | 456 ms | 550 ms |
| FCP | (n/a) | 1.13 s | 0.92 s | 0.90 s |

Thresholds from [Google, Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals) and [web.dev, LCP](https://web.dev/articles/lcp) (A). On ranking, Google says only that good Core Web Vitals "aligns with what our core ranking systems seek to reward", and it "highly recommend[s]" achieving them. It does not give a weight. Treat CWV as a tiebreaker and a UX goal, not a ranking lever. Relevance and content count for more.

**A new site has no field data.** CrUX needs enough Chrome traffic. Until then, PSI shows only lab data, and Search Console's CWV report stays empty. To get real numbers sooner, add `@vercel/speed-insights` (one component in the layout, real-user LCP, INP and CLS by route and country) or Next's `useReportWebVitals`. Speed Insights is the low-effort choice on Vercel. It costs a small script, so weigh it against the "no tracking" stance, if there is one. Sampling only Egypt and the Gulf would be ideal.

**INP risk to watch:** the crew engine (`requestAnimationFrame` loops, cursor tracking) and 1,461 DOM nodes. On a mid-range Android, a tap on "Book a demo" while the crew animates is the interaction most likely to go past 200 ms. Fix 8 helps. Also pause the crew's rAF loop while a dialog is open and when the hero is off-screen (IntersectionObserver).

**Egypt-specific latency.** Vercel's edge serves cached static pages from the nearest PoP. TTFB from Cairo should come in well under my US number, but check from an Egyptian phone on 4G once Speed Insights is live.

---

## 6. Image strategy

1. **Product screenshots** (the real proof): keep them as `next/image` with static imports, so they get hashed, immutable, AVIF or WebP files with intrinsic sizes. Give real alt text, as now. The current alt texts are excellent: specific, honest ("Sample data"), and no keyword stuffing, which is what Google asks for ([Google, image SEO](https://developers.google.com/search/docs/appearance/google-images), A).
2. **Descriptive file names.** The screens already have them (`field-report.webp`, `field-summary.webp`). Keep it up: `klarable-field-daily-site-report.webp` reads even better in Google Images.
3. **Crew, props and illustrations** are inline SVG. Google does not index inline SVG or CSS images as images ([Google, image SEO](https://developers.google.com/search/docs/appearance/google-images), A). That is fine, because the art is decoration. If one piece of crew art should show up in image search or in shares (a hero illustration, say), also export it as a PNG or WebP and place it as an `<img>` with alt text somewhere it makes sense (the about page).
4. **Art direction for phones.** If heavier art (rendered 3D, photos) comes later, use `<picture>` or `next/image` with a correct `sizes` value, and do not lazy-load anything in the first viewport.
5. **Never put text inside images** that should be read or indexed. Keep the headline as HTML. That matters for SEO, AI extraction and the later Arabic version.
6. **The sample PDF**, if it ships as a file: a real PDF at a stable URL (`/samples/klarable-field-daily-report-sample.pdf`) with a text layer. Google indexes PDFs, and "daily site report template" or "sample" is the kind of search a site engineer makes. Link it from `/field` with descriptive anchor text.

---

## 7. Font strategy

Current setup (good): IBM Plex Sans 400/500/600 and Plex Mono 400/500 through `next/font/google`, self-hosted, latin subset, `display: swap`, metric-matched fallback, Mono not preloaded. Measured font bytes: 49 to 59 KB per page, and CLS 0.

Improvements:
1. **Check that all three Plex Sans weights load early.** Only one woff2 preload shows in `<head>`. If 500 (used in the h1) is not the preloaded file, the headline may flash in the fallback. Check in DevTools which file the preload points at. If needed, cut to two weights (400 and 600), or move to a variable font if the brand allows. Each weight is about 15 to 20 KB.
2. **Mono only where it shows.** It is already `preload: false`. Fine.
3. **web.dev guidance:** use WOFF2, subset, preload sparingly, and match the fallback size to limit CLS. Self-hosting pays off with a CDN and HTTP/2 ([web.dev, font best practices](https://web.dev/articles/font-best-practices), A). We meet all of these.
4. **For Arabic later:** add **IBM Plex Sans Arabic** (on Google Fonts, same family design, so it fits "two families only" in spirit; needs Omar's approval because `brand/FINAL.md` says Plex Sans and Plex Mono only). Load it only on `/ar/*` routes: declare it in `app/[lang]/layout.tsx` and apply it only when `lang === "ar"`, with `subsets: ["arabic"]`. English pages must never download Arabic glyphs, and the reverse.

---

## 8. Hreflang and Arabic: the plan (do not build yet)

Google's rules ([localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions); [multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), A):
- One language per URL. Google detects language from **visible content**, not from `lang` or hreflang. So the Arabic page must be fully Arabic, nav and footer included.
- Hreflang pairs must link **both ways**, and every page must list **itself**. Otherwise "the tags will be ignored."
- Use ISO 639-1 language codes with an optional ISO 3166-1 region. A region alone is invalid. Use absolute URLs.
- `x-default` is the fallback when no version matches.
- **Do not auto-redirect by browser language or IP.** Googlebot crawls mostly from the US and would never see the Arabic pages. Offer a visible language switcher instead.
- URL structure: subdirectories (`/ar/`) are "low maintenance (same host)" and keep all the authority on one domain. URL parameters are "not recommended".

**Recommendation:**

| Choice | Decision | Why |
| --- | --- | --- |
| Structure | `klarable.com/` (English, unchanged) + `klarable.com/ar/…` | Keeps the URLs that already exist and all their link equity. Same host. One Search Console property. |
| Codes | `en`, `ar`, `x-default` → English | Language-only codes. Egypt and the Gulf read the same Modern Standard Arabic on a B2B site, so `ar-EG` / `ar-AE` add nothing until we have different pages per country (different prices or phone numbers). Add region codes only then. |
| Where the tags live | In `<head>` through `alternates.languages`, **and** in the sitemap through `alternates.languages` | Google treats HTML, headers and sitemap as equivalent. Using both is fine as long as they agree. The Next sitemap supports `alternates.languages` per URL (bundled docs, "Generate a localized Sitemap"). |
| Canonical | Each language self-canonical. `/ar/field` canonical = `/ar/field`, **never** the English page | Google wants the canonical in the same language as the page. |
| `<html>` | `lang="ar" dir="rtl"` on Arabic routes | For browsers, screen readers and CSS logical properties. Google does not use it for language detection, but it needs to be right. |
| OG | `og:locale` `ar_EG` on Arabic pages, `og:locale:alternate` pointing at the other | ogp.me format is `language_TERRITORY`. |
| Content | Translated, not machine-dumped. Same facts, same rules (no invented numbers) | Thin machine-translated pages hurt more than they help. |

**Routing in Next 16 without breaking English URLs.** The Next i18n guide puts everything under `app/[lang]/` ([Next docs, internationalization](https://nextjs.org/docs/app/guides/internationalization), A), which would move English to `/en`. To keep English at the root, use two route groups with two root layouts:

```
app/
  (en)/layout.tsx        → <html lang="en" dir="ltr">, Plex Sans latin
  (en)/page.tsx, (en)/about/page.tsx, (en)/[product]/page.tsx
  ar/layout.tsx          → <html lang="ar" dir="rtl">, Plex Sans Arabic
  ar/page.tsx, ar/about/page.tsx, ar/[product]/page.tsx
```

Two root layouts are supported through route groups. A move between them is a full page load, which is fine for a language switch. Share components, and pull copy from `copy.en.ts` / `copy.ar.ts`.

Metadata on each pair:

```ts
alternates: {
  canonical: "/field",                 // or "/ar/field" on the Arabic page
  languages: { en: "/field", ar: "/ar/field", "x-default": "/field" },
}
```

Build the tailwind with logical properties now (`ms-`/`me-`, `ps-`/`pe-`, `start`/`end` in place of `left`/`right`). That is the cheapest thing to do today to make RTL cheap later.

**Do not add hreflang until the Arabic pages exist.** Hreflang that points at a 404 is worse than none.

---

## 9. Getting recommended by AI assistants (technical side only)

- **Google AI Overviews and AI Mode need no special work.** Google: "The best practices for SEO continue to be relevant", and "You don't need to create new machine readable files" such as llms.txt. Structured data is not required for AI features ([Google, AI features](https://developers.google.com/search/docs/appearance/ai-features), A). Get indexed, be eligible for a snippet, and don't use `nosnippet`.
- **ChatGPT search** depends on `OAI-SearchBot` being allowed ([OpenAI](https://developers.openai.com/api/docs/bots), B). ChatGPT search and Copilot also lean on Bing's index, which is one more reason to do Fix 10 (Bing Webmaster Tools) and Fix 11 (IndexNow).
- **llms.txt:** Google ignores it. Other assistants may read it. It costs nothing on a five-page site, so add a short `/llms.txt` (a plain-text summary: what Klarable is, products, who it is for, contact, links to the five pages), or skip it. Evidence of any benefit is weak. Priority: low.
- **What actually helps:** plain, factual sentences in the HTML that say what the product is, who it is for and where (for example "Klarable Field is a daily site report app for construction companies in Egypt"), a clear FAQ in visible HTML, `Organization` JSON-LD, and consistent naming everywhere (site, LinkedIn, directories). AI systems pull from text they can read. Today the homepage's readable text includes 11 copies of the contact dialog, which dilutes it (Fix 8).

---

## 10. Checklist for the PRs

PR A (`feat(website): robots, sitemap, canonical, OG, JSON-LD`):
- [ ] `src/lib/site.ts` with `SITE_URL`, `SITE_NAME` and `pageMeta()`
- [ ] `src/app/robots.ts` (allow all, sitemap line)
- [ ] `src/app/sitemap.ts` (5 URLs, hand-set `lastModified`)
- [ ] Every `page.tsx` uses `pageMeta` (canonical, og:url, type, site_name, locale)
- [ ] `/about` gets a unique title and description
- [ ] Homepage description lengthened. Title aligned with the h1 (copy approval)
- [ ] `JsonLd` component, with `WebSite` + `Organization` on `/` only
- [ ] Square PNG logo at 512x512 in `public/brand/logo/` for `Organization.logo`
- [ ] Check: `curl https://klarable.com/robots.txt`, `/sitemap.xml`; view-source shows `<link rel="canonical" href="https://klarable.com/field">` on `/field`; Rich Results Test passes for `/`; validator.schema.org has no errors; `/?utm_source=x` shows a canonical to `https://klarable.com/`

PR B (`perf(website): LCP and HTML weight`):
- [ ] Hero text paints at first render (h1 is the LCP; transform-only entrance)
- [ ] One shared contact dialog in the layout (11 → 1)
- [ ] Crew scene rendered once (no hidden duplicate), or mounted on the client with a sized placeholder
- [ ] `content-visibility: auto` on the long lower sections
- [ ] `/field` hero image `loading="eager" fetchPriority="high"`, static import
- [ ] Check: homepage DOM < 1,000 nodes; lab LCP < 1.5 s on a 4x-throttled phone; CLS still 0

By hand (Omar):
- [ ] Google Search Console Domain property (DNS TXT), submit the sitemap, request indexing for `/` and `/field`
- [ ] Bing Webmaster Tools, import from GSC
- [ ] Run PSI on `/` and `/field` after PR B (mobile)
- [ ] Optional: `@vercel/speed-insights` for real-user vitals
- [ ] Optional: IndexNow key and a post-deploy ping

---

## Sources

| Source | What it supports | Rating |
| --- | --- | --- |
| Next.js 16.4.6 bundled docs: robots, sitemap (incl. localized), generateMetadata (metadataBase, merging, streaming), htmlLimitedBots, JSON-LD guide, Image (preload, priority deprecated, qualities, minimumCacheTTL), Font, internationalization. Online: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots, https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap, https://nextjs.org/docs/app/api-reference/functions/generate-metadata, https://nextjs.org/docs/app/api-reference/config/next-config-js/htmlLimitedBots, https://nextjs.org/docs/app/guides/json-ld, https://nextjs.org/docs/app/api-reference/components/image, https://nextjs.org/docs/app/api-reference/config/next-config-js/images, https://nextjs.org/docs/app/api-reference/components/font, https://nextjs.org/docs/app/guides/internationalization | Every Next.js implementation detail | A |
| https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls | Canonical strength, self-referencing, absolute URLs, same-language canonical | A |
| https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview | New sites with few links benefit from sitemaps | A |
| https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap | lastmod must be accurate; priority and changefreq ignored; Sitemap line in robots.txt | A |
| https://blogs.bing.com/webmaster/July-2023/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search | Bing: accurate lastmod with time, ignores changefreq and priority, use IndexNow | A |
| https://developers.google.com/search/docs/appearance/title-link | Title best practice, sources for title links | A |
| https://developers.google.com/search/docs/appearance/snippet | Unique descriptions, no length limit | A |
| https://developers.google.com/search/docs/appearance/site-names | WebSite markup on the home page for the site name | A |
| https://developers.google.com/search/docs/appearance/structured-data/organization | Organization placement and properties, logo at least 112x112 | A |
| https://developers.google.com/search/docs/appearance/structured-data/software-app | SoftwareApplication rich result needs price plus rating or review | A |
| https://developers.google.com/search/docs/appearance/structured-data/faqpage | FAQ rich result retired in 2026 | A |
| https://developers.google.com/search/docs/appearance/core-web-vitals | CWV thresholds; how Google frames ranking | A |
| https://web.dev/articles/lcp | LCP thresholds, p75, opacity-0 elements excluded | A |
| https://web.dev/articles/dom-size-and-interactivity | DOM size thresholds, INP impact, content-visibility | A |
| https://web.dev/articles/font-best-practices | WOFF2, subsetting, preload sparingly, size-adjust | A |
| https://developers.google.com/search/docs/appearance/google-images | img over CSS or inline SVG, alt text, file names, image sitemaps | A |
| https://developers.google.com/search/docs/crawling-indexing/links-crawlable | Crawlable links are `<a href>` | A |
| https://developers.google.com/search/docs/specialty/international/localized-versions | Hreflang rules | A |
| https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites | URL structure options, no auto-redirects, Googlebot from the US, language from visible content | A |
| https://developers.google.com/search/docs/appearance/ai-features | No special AI optimization; llms.txt not needed for Google | A |
| https://developers.openai.com/api/docs/bots | OAI-SearchBot, GPTBot, ChatGPT-User | B |
| https://www.indexnow.org/documentation | IndexNow protocol | B |
| https://ogp.me/ | Required and optional OG properties | B |
| Live measurements of https://klarable.com (curl plus Playwright and Chrome, 4 Dec 2026, one run each) | Section 2 and the lab numbers in section 5 | C |
