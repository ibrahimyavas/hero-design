# Sculta as a source of hero objects

Repo: https://github.com/wrong-nebula/sculta (npm `sculta-3d`, tested 0.5.1, commit 6b63c23). Tried in a separate test project (not part of this skill).

**What it is:** a script-driven 3D modeller. It has no animation, rigging or timeline. It makes the *object*; three.js, CSS or a frame sequence makes it move. Its value for heroes: every named part becomes its own node in the GLB, so parts can move separately.

**Use it when** the product is a physical, mostly mechanical or geometric thing with parts worth showing. **Not for** faces, fabric, food, plants, or software products (show the real interface instead). A model is an illustration: don't present it as the client's real product unless it was built from their dimensions.

## Three techniques, measured on one 50-line model (keyboard switch, 6 parts)

| Technique | Sent to the browser | Good for | Watch out |
|---|---|---|---|
| **Exploded view on scroll** (GLB + three.js) | about 271 KB gzip: three.js 157, model 114 | One product, story told by scrolling | Needs WebGL; load after the headline |
| **Self-drawing blueprint** (SVG + CSS) | 2 KB gzip | Fast pages, technical or craft brands, a prelude to the 3D object | Raw SVG was 217 KB of loose lines; `build-assets.mjs` chains them into 13 KB of paths |
| **Turntable** (36 transparent frames, one WebP) | 354 KB | Dragging to rotate without WebGL | 440px frames look soft when large; sculta's own renderer has a CAD look |

First choice: exploded view for expressive pages, blueprint for calm ones. Use the turntable only when WebGL is ruled out.

## Working rules

1. Name every part that should move; prefix helpers with `_`. Export with `--scene`, or only the last part is written.
2. Model in the assembled position. Store each part's travel and start point in the page code (`MOVE` in `src/explode.js`), not in the model.
3. Look at `--view quad` before exporting; fix proportions there.
4. The headline is HTML and paints first. The 3D code loads afterwards and fades in.
5. Frame the camera from the parts' current extent, otherwise the top part leaves the picture mid-scroll.
6. Call `updateMatrixWorld(true)` before measuring parts for labels.
7. Render only on scroll, pointer or resize. Stop off screen. Cap pixel ratio at 2.
8. Reduced motion: no pinned scroll; show the finished exploded view with labels.
9. Phones: put the object below the copy and size it from the space that is left.
10. Line drawing: don't combine `pathLength` with `vector-effect: non-scaling-stroke`; it leaves gaps. (anime.js `createDrawable` handles this case, see `anime.md`.)
11. Turntable: sculta re-fits every render, so add an invisible round guide or the object pulses as it turns.

## Install and licence

- `npm i --save-exact --ignore-scripts sculta-3d` in the project's tools folder. No dependencies, no install scripts. Node 18+.
- GPL-3.0-or-later. Use it as a build tool and ship only its output. Don't bundle its code or WASM into a client site or copy it into the skill without checking the licence.
- The WASM is about 3 MB: never load it in a hero.
- The npm version has fixed camera views and no `convert` (so no SVG logo to 3D). Both need the native program.
