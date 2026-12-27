# anime.js as a source for heroes

Repo: https://github.com/juliangarnier/anime (npm `animejs`, tested 5.1.0; MIT, no dependencies, no install scripts). Read and tried on 2026-12-27.

**What it is:** a timeline and animation engine for HTML, SVG and, since 4.5, three.js objects. It moves things; it draws nothing itself. Older tutorials use the v3 `anime({...})` call, which is gone; v5 also changed how overlapping animations behave.

**Use it when** several things must move in one order, follow the scroll, draw an SVG line, split text, or animate hundreds of three.js blocks. **Not for** a simple headline entrance or hover: CSS does that and does not wait for JavaScript.

## Size (gzip, only what is imported)

| Import | Size |
|---|---|
| `waapi` alone from `animejs/waapi` | 4.5 KB |
| `animate`, `stagger` | 15 KB |
| `createTimeline`, `stagger`, `splitText` | 21 KB |
| the same + `onScroll`, `createDrawable`, `createScope` | 25 KB |
| everything | 45 KB |
| added on top of a three.js scene, with the three adapter | 25 KB |

For comparison, `motion` 15.0.3: mini 3 KB, `animate` + `stagger` 29 KB, `motion/react` with scroll hooks 54 KB (React not counted). The kit components here import no animation library; only the recipes mention `motion/react`. Ship one of the two, never both.

## Tried: a letter pressed out of metal blocks

A type foundry hero was built and measured in a separate test project (not part of this skill). 2,116 instanced blocks rise into the letter the visitor types and spread from the centre; scrolling tilts the tray. Its scripts are about 171 KB gzip in the lab, where three.js is shared by two pages, and 162 KB when built alone.

```js
import { animate, createTimeline, onScroll, stagger } from "animejs";
import { getInstances } from "animejs/adapters/three"; // also teaches animate() about three.js objects

animate(getInstances(mesh), { y: (_, i) => height[i], color: (_, i) => tint[i],
  duration: 620, ease: "out(4)", delay: stagger(16, { grid: [46, 46], from: "center" }), onRender: render });

createTimeline({ defaults: { ease: "linear" }, onRender: render,
  autoplay: onScroll({ target: ".track", enter: "top top", leave: "bottom bottom", sync: 0.6 }) })
  .add(rig, { rotateY: -38, rotateX: -14 });
```

Script time per frame for all blocks: about 0.1 to 0.2 ms moving only, about 1 ms with rotation, scale and colour (desktop computer; drawing not included). `onRender: render` draws only while something moves, so no endless loop is needed.

## Working rules

1. The headline entrance stays in CSS (`split-headline` in the kit). A script that hides text after it has painted makes it flash.
2. anime.js does **not** respect reduced motion by itself. Check `prefers-reduced-motion` and set the final state with `utils.set`.
3. `splitText` keeps a hidden full copy for screen readers and hides the pieces, and splits Turkish letters correctly. The text is then in the page twice, so read copy from the source, not from `textContent`.
4. **Line masks cut Turkish letters.** With `splitText(h1, { lines: { wrap: "clip", class: "ln" } })` and tight line height, the bottoms of ğ, ş, g and y and the dot of İ disappear. Fix, with the headline height unchanged:
   ```css
   h1 { display: flow-root; }
   h1 > span:has(> .ln) { position: relative; top: -.2em; padding-block: .2em; margin-bottom: -.4em; }
   ```
   Start the lines at `y: "140%"`, because the mask is now taller than the line. Do not use `display: grid` on the headline: the words become grid items before the split and every word lands on its own line.
5. Lines are split again when the width changes. Put line animations in `split.addEffect()` so they are rebuilt too (from the source code, not tried).
6. `createDrawable` draws correctly with `vector-effect: non-scaling-stroke`, which broke the hand-written version in `sculta.md` rule 10. Use it for blueprints when anime.js is already on the page.
7. three.js angles are in degrees here, not radians.
8. Hide an instance with `scale: 0`; `visible` does nothing on an `InstancedMesh`.
9. In React, create animations inside `createScope({ root })` in an effect and call `revert()` on cleanup (not tried here).

## Limits of the test

Headless Edge at 1440x810 and 390x844 with software graphics; no errors or overflow. Not tried in Safari or on a real phone. The new visual editor was not opened.
