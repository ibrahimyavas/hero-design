---
name: hero-craft
description: Designs, builds, animates and repairs the first screen (hero) of a website in any stack - layout, headline, picture, 3D object, scroll film, shader background, entrance motion, phone version. Use whenever the request is about a hero, landing page opening, above-the-fold area, headline block, launch or product intro section, or when a first screen looks generic, slow, empty or unreadable, even if the word hero is not used. Turkish triggers - hero, hero bölümü, giriş bölümü, açılış ekranı, ilk ekran, site girişi, başlık alanı, kahraman alanı, sayfa girişi canlansın. Not for whole-page builds, dashboards or sections below the first screen.
---

# Hero craft

One screen, one claim, one strong idea. A hero succeeds when a stranger can say after three seconds what this is, for whom, and what to press.

Write to the user in their language, and write the page's copy in the page's language.

Paths here are relative to this skill's folder, not to the user's project.

## 1. Read first

Open the project: framework, colours, typefaces, existing components, real pictures and copy. Keep what the brand already has. When something essential is missing (what is offered, to whom, the one action), ask once and briefly; assume the rest and say so.

## 2. Decide in writing

Before code, write these lines and show them:

- **Direction:** product, character, world, moments, signature (`build/references/anti-slop-hero.md`, section 1).
- **Claim:** the one sentence the picture proves.
- **Layout:** one of eight (`build/references/hero-layouts.md`), with its phone version.
- **Signature:** one concept from the same file. "None, the picture is enough" is a valid answer.
- **Moves:** what leads, what supports, what stays still, with start times (`motion/references/hero-recipes.md`).

If the product name could be swapped without anyone noticing, the direction is too weak. Start again from the world.

## 3. Build in this order

1. **Still page first:** semantic HTML, real copy, layout at 375 and 1440. It must already look finished, because this is what visitors get with less motion, no JavaScript or an old browser.
2. **Type and surface:** `build/references/type-and-surface.md`, classes in `build/lib/surfaces.css`.
3. **Picture, film or object,** still image first, with fixed dimensions.
4. **Entrance,** in CSS.
5. **Signature move,** last, so it can be removed without breaking anything.

## Where to look

| Need | Read | Code |
|---|---|---|
| Layout, concept, composing pictures, prompts | `build/references/hero-layouts.md` | `kit/` heroes |
| Type sizes, Turkish typefaces, depth, corners | `build/references/type-and-surface.md` | `build/lib/surfaces.css` |
| Six complete style directions, palettes | `build/references/style-directions.md` | `scripts/palette-to-theme.mjs` |
| Signs of generic design | `build/references/anti-slop-hero.md` | |
| The four basic heroes, entrance timing | `motion/references/hero-recipes.md` | `kit/` |
| Durations, easing, intensity | `motion/references/motion-presets.md` | `kit/src/lib/motion.ts` |
| Reveals, shader, scroll film, things to hold, text effects | `motion/references/advanced-moves.md` | `motion/lib/` |
| A place filmed with one camera move | `motion/references/camera-walk.md` | in the file |
| CSS textures | `motion/references/textures.md` | `kit/` |
| 3D objects made from script | `sources/sculta.md` | |
| Live 3D and its cost | `sources/three.md` | |
| Timelines, SVG drawing, split text | `sources/anime.md` | |
| Hero as a video | `motion/references/video-handoff.md` | |
| Final check | `review/references/hero-check.md` | |

Read the two or three files the decision needs, not all of them. In React with Tailwind, `node kit/scripts/add.mjs <hero> --to <project>/src` copies a ready hero with its parts. In any other stack use the plain CSS and JavaScript in `motion/lib` and `build/lib`; copy only the file in use. `INVENTORY.md` lists everything and its known faults.

## Rules that decide arguments

- **The headline appears first.** Nothing waits for fonts, scripts, film or a loading screen. A script that hides text after it was painted makes it flash.
- **The entrance ends within 1.2 seconds** and never blocks a click.
- **One heavy part:** WebGL, 3D or a frame cache, not two. CSS before canvas, canvas before a 3D library.
- **First screen under 2 MB.** Measure it.
- **Copy sits on calm ground:** 4.5:1 for text and 3:1 for large headlines, measured where the letters are, at the brightest moment. Letters carved, embossed or drawn in a canvas count too: fill them with a colour, relief alone is too faint.
- **Phones get their own crop,** not a smaller desktop.
- **Reduced motion gets the finished still,** without downloading the film.
- **Nothing invented:** no made-up customers, ratings, figures or "trusted by". Tell the user what is missing in your reply and mark the place with an HTML comment. Notes to the owner ("your form goes here") never show on the page, because visitors would read them. Leave out links whose target does not exist.
- **Turkish:** `lang="tr"`, `latin-ext` fonts, masks with room for Ğ, İ, ş and ç, uppercase only through `lang` so that i becomes İ.

## 4. Check, then report

Run `node scripts/check-hero.mjs <index.html or address> <folder for pictures> "<selector of the main action>"`: it opens the page in Edge or Chrome, measures and takes the pictures in about 30 seconds, so there is no need to write a script for that. Then go through `review/references/hero-check.md`. Look at the screenshots yourself and repair what they show before saying it is done. Report what was built, what was measured and what was not tested.

Without Node or a browser (a chat app, a closed sandbox), go through `review/references/hero-check.md` by reading the code, say that nothing was opened or measured, and ask for a screenshot at desktop and phone width.
