# R9 brief: final identity for handoff (30 Nov)

> **Superseded in part (2 Dec).** `FINAL.md` is the single list of what is final; where this file
> disagrees, FINAL.md wins. This R9 brief is history: the Humanist wordmark it names as the working default was rejected (too soft,
> too generic); the wordmark is R15 Section, the symbol the Coursed K, type stock IBM Plex Sans + Mono.

Omar: "Create a super professional and amazing logo, pick colours and finalise
the branding, because we need to hand it off to the website agent. Be ambitious."

## Read first (in /root/repos/klarable/brand/)
- taste.md (Omar's rules; hard rules are binding), canon.md (10 tests),
  decisions.md (tail), platform.md (positioning, voice), research/05-visual-craft.md,
  research/11-agency-quality-bar.md, research/12-taste.md
- system/mascot-role.md (the crew supports; it is never the logo)
- concepts/R5-colour, concepts/R5-wordmark (Humanist is the working default),
  concepts/R8-mark (a professional-mark round may still be in progress; use
  what is there as input, don't wait for it)

## What Klarable is
Operations software for construction, contracting and trading companies,
Egypt first, then the Gulf. First product: Klarable Field (daily site reports).
Buyers are owners of traditional, professional firms (think a 55-year-old
contractor-owner). **Professional first, playful second.** The mascot (a
concrete block with eyes, option 14) lives in moments only.

## The bar
Pentagram / Koto / Collins level; Aave and Grok Bot as the character
reference, but the IDENTITY must be as credible as Stripe, Linear, Procore,
Mercury, Wise. Nothing that looks generated. Optical, crafted, measured.

## Hard rules
Light grounds only, never dark mode. No 3D. No green as the brand colour.
No brand colour leaning on heavy black. English only. Not Klarna (no pink K
in a rounded square). No mascot in the logo, app icon or favicon. Must read at
16 px. No crosses, crescents, eyes, hands, owls; nothing surveillance-like.

## Working defaults (open to challenge, with evidence)
Warm Sky: ground #F8F2E8, brand #7AB3E0, ink #1D2B45, deep #2D6AA3,
sun #F3B23E, coral #E6775A. Wordmark: "Humanist" from R5.

## Tools
Python + SVG; inkscape for SVG→PNG; PIL; Playwright via createRequire
(see tools/sheet.mjs, which renders at 180/48/24/16 px plus blurred).
Fonts: only ones free for web use (Google Fonts or OFL), or outlined custom
letterforms we draw ourselves.

## Output rule
Work ONLY in your assigned folder. Don't commit. Write a short notes.md
(what, why, which canon tests it passes, honest weaknesses). Look at every
render yourself before you report. Keep your final report under 300 words.
