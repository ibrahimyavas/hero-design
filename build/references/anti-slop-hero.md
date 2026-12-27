# Anti-slop: the hero parts

Extracted verbatim from ui-craft `build/references/anti-slop.md` (adapted there from heydamir/unslop, CC BY 4.0, Damir Sokolovsky; craft floor adapted from pbakaus/impeccable, Apache-2.0).

## 1. Direction (five lines, written before the plan)

| Line | What it says |
|---|---|
| Product | What it does and for whom, one plain sentence. |
| Character | Two or three concrete words. Not allowed: clean, modern, sleek, minimal, premium (they describe every product). |
| World | The place or material the product belongs to (a roastery, a ship's bridge, a ledger). It picks the neutral tint, the accent and the hero visual. |
| Moments | The one or two places that get rich colour, texture or detail (usually the hero, maybe one feature band). Everything else stays quiet. |
| Signature | One small detail repeated consistently (a hairline rule under section labels, a stamp-like date format, a keycap style). |

Template test: if you swap the product name and the page still fits, the direction is too weak. Push the world harder. A real brand stays; violet-to-blue gradients, sparkles and glow are not a brand.

## 2. Signs in heroes (what to look for → fix)

**Landing pages and heroes**
- Pill badge above the headline → remove, or a quiet text link if it is real news.
- Headline that fits any product → the product's own nouns: what it does, for whom.
- Gradient/shimmer on the headline → solid.
- Blobs, orbs, grids or glowing lines behind the hero → plain background, the chosen texture, or one real product visual.
- Everything centered and stacked → asymmetric split, or text on calm space over a large product view.
- Three or more buttons, chips or avatars under the CTA → one primary, at most one secondary.
- No product to be seen → a real screenshot, a working demo or a short clip near the top.
- Feature cards with emoji and vague lines → fewer features, concrete copy.

**Type**
- Headings at 700–900 → 400–500 (600 max); hierarchy from size.
- Wide-tracked uppercase labels in UI → sentence case, tracking 0. (Diagrams have their own eyebrow role; see diagram mode.)
- Too many sizes/weights → the scale in `tokens.md`; weights 400 and 500.
- Italic for emphasis → colour or weight. (A serif italic as a deliberate display style is a direction choice, not emphasis.)
- Negative tracking under 16px → 0. Display ≥ 40px may use -0.02em, ≥ 56px -0.03em.
- One italic (or serif italic) word in the headline → same style for the whole line.
- Inter, Geist, Space Grotesk or Instrument Serif because they are the default → a pairing chosen for this site. Keep them if the user or brand picked them.
- Dots between words (`Fast · Simple · Yours`) as decoration → a sentence, or a list. Fine between short metadata items.
- Mixed number formats → one format, `tabular-nums`, locale-aware (`Intl.NumberFormat`).

**Visuals**
- Glossy 3D blobs, chrome liquid, nebulas, robots, brains, circuits, holograms, rockets → the product itself, or one concrete object from the World.
- Text, fake buttons or logos baked into images → real text in the page.
- A visual in every section → one visual, usually only the hero.
- Image edges that fight the page → match the background (mask or gradient into `canvas`).

**Motion** (details in motion mode `motion-presets.md`)
- `animate-pulse` / `animate-ping` / breathing glows on things that are not live → static.
- `transition-all`, `hover:scale` on cards → colour or surface step on hover; press scale 0.97–0.98 on buttons only.
- Bouncy springs, visible overshoot → ease-out (`EASE.out`) or `SPRING.*` presets (no visible overshoot).
- Every section fading in on scroll → content is simply there; keep one reveal for one Moment.
- Hover effects on everything → only on things that can be clicked, colour first.
- Everything flying in from different directions → one short fade-and-rise (6–12px), stagger 40–60ms, max six items.
- Animated width/height/top/left → transform and opacity.
- Parallax and scroll-floating elements → static by default. **ui-craft reconciliation:** allowed only when the site's motion intensity is "İfadeli" and the user chose it; never in app/dashboard screens.

## Bans that touch heroes

- **ban** Hero-metric template (big number + label + sparkline row under the hero) unless the numbers are the product.
- Eyebrow / kicker labels above headings: not by default. **ui-craft reconciliation:** allowed only when the direction names it as the site's Signature, and then consistently, never on every section.
- Textures: hatching/stripes/grain only as the chosen World's hero moment, over the palette gradient; never as a generic page or section background. Grain only when the World is photographic/analog.
- **ban** Geometric masks (hexagons, blobs) cutting organic photo edges.

**Typography**
- Body text ≥ 16px on the web (14px only for genuinely secondary text; iOS zooms inputs under 16px).
- Measure 45–75ch (aim ~65). Display sizes ≤ 6rem. Tracking never tighter than -0.04em (‑0.02 to ‑0.03em usually reads best).
- Line height tuned to the face, not one ratio for everything. Light text on dark: slightly more line height, tracking and weight.
- `text-wrap: balance` on headings, `text-wrap: pretty` on body (the kit base layer sets both).
- More space above a heading than below it. Paragraph rhythm by spacing **or** indent, not both.
- Load only the weights you use; give web fonts metric-compatible fallbacks (`size-adjust` / `ascent-override`) to avoid layout shift.

## Images (when the hero needs one and an image tool exists)

Show the prompt, model and size and ask before generating. Prompt order: subject (one physical sentence) → setting → light and palette (name the page background colour) → style → composition (subject on one side, calm space for text) → exclusions (no text, letters, logos, UI, watermark) → format (slot aspect at 2× display size). Avoid "film grain/paper texture" in prompts (they produce artifacts). No tool: build a product preview in code, or leave an exact-size empty `surface-muted` slot and put the prompt in the report.
