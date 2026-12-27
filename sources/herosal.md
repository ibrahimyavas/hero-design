# The user's design notes (herosal) as a source for heroes

A private folder of notes (`herosal`, not part of this skill), 14 of 15 files read in full on 2026-12-27: the master guide first, then 13 site analyses. The list of links was skipped at the user's wish. The files are the user's and were not changed. The notes describe other sites; the sites themselves were not opened again, so their counts and quotes are taken as written.

## What went where

| From | Taken | Now in |
|---|---|---|
| Master guide | Ten-step check, 14 concepts, budget, one-signature rule | `hero-layouts.md`, `hero-check.md`, `SKILL.md` |
| Supahero | Eight layouts, bottom-edge peek, two-tone headline | `hero-layouts.md`, `.mv-quiet` |
| Refero styles | Type ranges, depth without shadows, corner grammar, character sets, screenshot as evidence | `type-and-surface.md`, `surfaces.css` |
| Use & Modify | Open typefaces, now tested for Turkish | `type-and-surface.md` |
| MotionSites | Frame cache for scroll film, pauses between stops, entrance order | `scroll-film.js`, `advanced-moves.md` |
| ScrollShaders | Seamless loop, contour, reeded glass, Bayer dots, pausing rules | `shader-hero.js` |
| ScrollTide | One change per clip, 45% calm area, 2 MB, picture prompts | `hero-layouts.md` |
| OriginKit, React Bits | Values changed without rebuilding the canvas, idle sweep, lost context, fallback | `shader-hero.js` |
| Apple design | Catch in flight, throw projection, edge resistance, glass rules | `spring.js`, `surfaces.css` |
| Motion | Which properties to animate, waiting for fonts before splitting | `advanced-moves.md` |
| Kawai, Motion Array, 21st.dev | Text effect families, depth layers, transitions, as choices with limits | `advanced-moves.md`, `hero-moves.css` |

## Where the notes disagreed, and what was decided

| Question | Decision | Why |
|---|---|---|
| Never set `video.currentTime`? | Allowed with a keyframe every 4 frames | Measured: 10 ms a jump against 48 ms for an ordinary clip; the frame cache took 29 ms |
| Entrance up to 1.5 s, or 1.2 s? | 1.2 s, single pieces up to .8 s | The shorter limit satisfies both |
| Hide text until fonts load? | No | The headline must paint first |
| Label above the headline: first in the check, yet badges banned | Left out unless it is the site's signature | Matches `anti-slop-hero.md` |
| Dark glow layout, yet glow banned | Layout kept, glow removed; light falls on the screen | |
| Italic or gradient on one headline word | Not used; two-tone instead | Both are on the ban list |
| Leading down to .76, tracking to −.08em | .95 and −.04em | Ğ and İ meet the line above |
| Animate `drop-shadow` instead of `box-shadow` | Fade a second layer | Filters on large areas also repaint |
| Four-dimensional noise for loops | Two flat sheets on circles | 14 ms down to 6.6 ms on integrated graphics |

## Left out on purpose

- Security chapter (databases, login, headers): not about heroes. The installed `web-guvenlik` skill covers it.
- Buttons, chat, dashboards, pricing, footers, form controls.
- Component catalogues as lists of names: they age, and names teach nothing.
- Fluid simulation, ray-traced glass, large particle morphs, webcam gestures: described in `herosal`, not built or tried here.
- Code from the sites: none was copied. React Bits adds a clause against resale to its MIT licence, so check it before using its parts.

## Tested

Headless Edge at 1440×810, 1200×700 and 390×844, with and without reduced motion: page views, loop seam, pause off screen, lost and restored context, mounting twice, broken shader, missing clip, throw, catch, arrow keys. Frame cost on Intel UHD graphics. Not tested: Safari, Firefox, a real phone.
