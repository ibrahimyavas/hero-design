# Hero parts isolated from ui-craft 1.2.0

Material for the hero-only skill. `SKILL.md` is a first draft that routes to it; more sources may follow. Folder layout matches ui-craft, so relative links and scripts work unchanged. Files are byte-identical copies unless marked *excerpt*, *generated*, *new* or *changed*. See `contact-sheet.png` for all 24 heroes at 1440px.

## Ready heroes (24) — `kit/src/components/blocks/`

| Group | Heroes |
|---|---|
| Centred, dark | answers-not-dashboards, build-your-future-ai, calm-intelligence-halo, digital-vision, foreword-invite, northwind-serif-download |
| Product or interface shown | hero-split, braid-sdk-multiplayer, command-palette, hero-section, motion-like-water, warm-horizon |
| Photo or media | hero-editorial, cosmic-cinematic, curated-gallery, dark-launch, dynamic-photo-slider, explore-the-unknown, organic-harvest, work-smarter-ship-faster |
| Type or art led | editorial-architectural, editorial-manifesto-header, perspective-corridor, realtime-inference |

Support files: `corridor.data.ts`, `gallery-reel.data.ts`, `block-shell.tsx`, `_shared/homepage.types.ts`.

## Ingredients — `kit/src/components/`

- **Headline effects:** `expressive/text/*` (6; `split-headline` is the default; *changed*, see below), plus staggered, rotating, gradient, highlight, scroll-reveal and circular text.
- **Backgrounds:** `expressive/backgrounds/*` (10), plus aurora, mesh-gradient, spotlight, ascii-waves, dither-wave.
- **Textures:** 20 CSS textures in `expressive/hero-motion.css`; 20 matching palettes in `build/palettes/user/gradients.json`.
- **Loading:** `expressive/skeletons/hero-skeletons`.
- **Demo pieces:** `dashboard/charts/kpi-stat-card`, `ui/command`.
- **Base:** `ui/button`, `badge`, `card`, `dialog`; `lib/motion.ts` (timings), `lib/icons`, `lib/utils`, `lib/kit-config`; `styles/tokens.css`.
- **Props of every part:** `kit/props.json` (*generated*, filtered from ui-craft's list).

## Guidance

| File | What it holds |
|---|---|
| `motion/references/hero-recipes.md` | The four hero types, choreography table, code |
| `motion/references/motion-presets.md` | Timings, roles, intensity levels, reduced motion |
| `motion/references/textures.md` | Choosing and using the 20 textures |
| `motion/references/video-handoff.md` | Turning a hero into a video |
| `motion/references/camera-walk.md` | Camera walk through a place: planning, files, code (new, not from ui-craft) |
| `motion/references/advanced-moves.md` | *New*: CSS moves, shader background, scroll film, things to hold, text effects |
| `motion/preview/advanced-preview.html` | *New*: live page of those moves (`turn.mp4`, `turn-start.webp` belong to it) |
| `build/references/hero-layouts.md` | *New*: eight layouts, 15 concepts, composing, picture prompts |
| `build/references/type-and-surface.md` | *New*: type ranges, Turkish typefaces, depth, corners, character sets |
| `review/references/hero-check.md` | *New*: final check |
| `motion/preview/motion-preview.html` | Live preview of types, presets, textures |
| `effects/references/showcase.md` | *Excerpt*: hero editing order, 14 named heroes, image sections, web effects |
| `build/references/anti-slop-hero.md` | *Excerpt*: direction, signs of generic design, bans, images |
| `build/references/style-directions.md` | *Excerpt*: six style directions |

## Plain code (*new*, no dependencies)

`motion/lib/`: `hero-moves.css`, `shader-hero.js`, `scroll-film.js`, `spring.js`. `build/lib/`: `surfaces.css`.

## Scripts

- `node kit/scripts/add.mjs <hero> --to <project>/src` copies a hero with its dependencies
- `node scripts/palette-to-theme.mjs <palette>` makes theme tokens and a gradient
- `node scripts/contrast.mjs` checks text contrast
- `node scripts/serve.mjs`, then open `http://localhost:4319/motion/preview/motion-preview.html`

## Left out on purpose

- `hero-ui-button-group`, `hero-ui-dropdown-select`: named after the HeroUI library, not heroes.
- Dashboard shell, sidebar, search, dropdown, popover: ui-craft's resolver adds them to `hero-section` because of import lines inside a displayed code sample. It doesn't use them.
- Page transitions, scroll sections, portfolio patterns, loaders, fancy buttons: not hero-specific.
- Kanban boards: `hero-recipes.md` still mentions them as optional demo material.

## Known problems (inherited, not fixed)

- Two dead demo photos (404): `curated-gallery-hero` (photo-1579783902614) and `dynamic-photo-slider-hero` (photo-1509391365360).
- No hero file handles reduced motion itself. `tokens.css` covers CSS animation only, not timers or canvas loops.
- Many heroes break the guidance above: pill badges, centred dark stacks, gradient text, invented logos and figures.
- `cosmic-cinematic` and `curated-gallery` include a demo control bar that must go before real use.
- Most render as a rounded card, not a full-viewport first screen.
- Default copy is mixed Turkish and English.

## Added sources

- `sources/sculta.md`: making 3D hero objects from script; tried in a separate project.
- `sources/potemkin3D.md`: AI-painted 3D places for camera-walk heroes; not installed; its camera-walk idea lives in `motion/references/camera-walk.md`.
- `sources/three.md`: what a live 3D hero costs, which techniques to borrow; tried in a separate project.
- `sources/anime.md`: timelines, scroll, SVG and text for heroes, also three.js blocks; not added to the kit.
- `sources/herosal.md`: the user's own design notes (14 files): what was taken, what was decided where they disagree, what was left out.

*Changed:* `split-headline` cut the edges of Turkish letters (tested at 120px: Instrument Serif, Geist, Montagu Slab, Work Sans; not Bricolage Grotesque or Fraunces). Its mask now has more room and the words start lower (`hero-motion.css`, 140%). Headline height is the same. ui-craft itself still has the old version.

## Added after the first trial

- `scripts/check-hero.mjs`: opens a hero in Edge or Chrome, measures it at 1440×900 and 375×812 and saves pictures, about 30 seconds. Tried on Windows with Edge only.
- `evals/`: three trial requests with their pass criteria.

## Packages for other assistants

- `scripts/build-packages.mjs` builds `dist/`: `hero-craft-gemini.zip`, `hero-craft-chatgpt.zip` (plugin), `hero-craft-full.zip`. Run it after every change.
- `apps/instructions.md`: the shorter instructions the two app packages use, because a chat cannot run Node or open a browser.
- `apps/chatgpt-plugin.json`: plugin manifest. `agents/openai.yaml`: name shown in Codex.
- Built from the official upload rules read on 27 December 2026; not yet tried inside Gemini or ChatGPT.
