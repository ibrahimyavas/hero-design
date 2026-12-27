# Potemkin 3D as a source of hero places

Repo: https://github.com/wrong-nebula/potemkin3D (commit bb8b003, a derivative of Patch's Trompe). Read and evaluated on 2026-12-26; **not installed**, and its paid painting step was not run. Figures marked (docs) are the repo's own claims.

**Decision (user, 2026-12-26):** take only the ideas, do not install the tool. The technique and rules are in `../motion/references/camera-walk.md`.

**What it is:** a studio that takes a plain 3D blockout, has image models paint camera views of it, and projects those paintings back on as one texture. The output is a GLB of a *place* you can move a camera through. It does not make the blockout and it is not a web component.

**Next to sculta:** sculta makes the object, Potemkin paints a room or street. In principle a sculta blockout could be painted here; that has not been tried.

**Use it when** the place is the story (hotel, restaurant, real estate, museum, game, event) and no good footage exists. **Not for** software products, a single product shot, or a client's real premises: the painted detail is invented, so use real photos or video there.

## Tested: the included loft as a hero

5,716 triangles, one texture, light already painted in (`KHR_materials_unlit`). Rendered at 1440x810 in headless Edge with a minimal three.js page, not with the repo's viewer.

| Way to ship it | Sent to the browser | Good for | Watch out |
|---|---|---|---|
| **Pre-rendered walk** (3 s, 1280x720 mp4) | 810 KB | First choice: a calm autoplay or play-once hero | No interaction; needs a poster image |
| **Same walk, scrubbed by scroll** (keyframe every 4 frames) | 1.7 MB | A scroll-told arrival | Heavy on phones; seeking works in Edge, not tested in Safari |
| **Live scene** (GLB + three.js) | about 1.1 MB at 2K, 1.5 MB at 4K (three.js is 156 KB gzip of that) | Pointer parallax, changing viewpoints | Needs WebGL; load after the headline |

The loft's own 4K GLB is 4.4 MB. Re-encoding its JPEG texture as WebP brought it to 1.3 MB (2K: 0.9 MB).

What it looks like: convincing as a wide shot. Within a metre or two of a wall the brick turns to blur, at 2K and at 4K. There is a black smudge on the white wall beside the far window and visible patches on the floor. So scout the angles first and choose a path that avoids the flaws.

## Ideas worth taking without the tool

1. Paint light into the texture and use an unlit material: cheap to render, no lights to set up.
2. Load a small texture first, swap the sharp one in later (`experiments/luxor-view/lod.js`).
3. Show the still first and build the 3D behind it, then hand over from the same camera (`src/nanobanana3/main.ts`).
4. Move the camera on a smooth curve at eye height, with the gaze on its own slower curve.
5. Dust, light shafts, grain and colour grading carry much of the Luxor look.

## Working rules

1. Wide shots only; keep the camera a few metres from surfaces.
2. Short, slow move: 3 to 6 seconds, one direction, ending where the headline has a calm area behind it.
3. Reduced motion: show the last frame as a still. The loft and Luxor viewers do not handle this themselves.
4. Do not embed the ready-made viewers as a hero. They take over WASD, mouse and number keys, and Luxor's first model alone is 15 MB.

## Cost, claims and safety

- Painting needs a paid fal key or a local image model. About 1 to 4 cents a view (docs): the loft $0.96 and 16 minutes, the village $4.44 and 26 minutes. `--plan-only` gives a free quote (docs).
- The "one image to 3D" showcase is not proof of that feature: `scripts/bake-offline-showcase.ts` renders the "photo", depth and normals from an already finished 3D model.
- The repo says exact regeneration of its scenes is not possible from what it contains.
- Heavy to install: 14 direct packages, a Playwright browser, about 234 MB of files. No install scripts of its own in `package.json`; its dependencies were not audited. The dev server reads the API keys and forwards requests to fal, OpenRouter and local models, so keep it on localhost.

## Licence

- Code: Apache-2.0. Keep LICENSE and NOTICE when copying code; changed Trompe files must say so.
- Ready-made scenes and textures: CC BY-SA 4.0. Using the loft or Luxor on a client site means visible credit and share-alike for adapted versions. Prefer an own scene.
- Images from paid models follow that model's terms; check them for commercial use.
