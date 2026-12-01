# UI icons

Klarable's own set: **16 icons, each drawn three times, at 16, 20 and 24 px.** One 2 px stroke
in every cut, centred on whole pixels, so straight edges land on the pixel grid. Boxes carry the
course corners at icon scale (2 px on top, 1 px at the bottom). Ink coverage of every icon is
within ±15% of the set's mean at 16 and 24 px (`weights.md`). Picture: `icons.png`.

`site` · `works` · `daily-report` · `checklist` · `photo` · `sign-off` · `day` · `issue` ·
`weather` · `time` · `crew` · `location` · `materials` · `send` · `delivery` · `offline`

## Files

| File | Use |
| --- | --- |
| `Icon.tsx` | React: `<Icon name="send" size={20} />`. Copy to `apps/website/src/components/brand/Icon.tsx` |
| `svg/<name>-{16,20,24}.svg` | The cuts as files (`currentColor`), for `<img>`, email or design tools |
| `svg/<name>-marketing-24.svg` | Two-tone 24 px version (ink stroke, one Sky accent) for marketing feature lists only |
| `icons.png` | Every cut at 1x and enlarged 8x |
| `weights.md` | Ink coverage per icon and size |

## Rules

- **Use only these sizes.** 16 px in dense tables and inline, 20 px in UI (default), 24 px in
  navigation and feature lists. Never scale a cut to another size; never draw between sizes.
- **Colour:** `currentColor`: `text-text` by default, `text-text-2` for secondary. Status icons
  take their status text colour (`text-danger-text` ...) next to a word. Never Sky, sun or coral
  on the UI cuts.
- **Marketing two-tone:** only in a marketing feature list, at 24 px, and the Sky accent counts as
  the view's one Sky field: one marketing icon row per view at most.
- **Never mix in another icon set** (no Lucide, Heroicons, Material). If you need an icon that is
  not here, ask Omar; don't draw one and don't borrow one.
- **Accessibility:** decorative next to a word: no label (`aria-hidden`). Alone (an icon button):
  pass `label`, and give the button the same accessible name.
- `crew` is a people glyph (a crew of workers), not the crew mascot.

Source: `concepts/R14-world/icons` (R14). Rebuild: `python3 build/icons.py`.
