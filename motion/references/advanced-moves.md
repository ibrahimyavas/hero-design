# Advanced hero moves

Four small files in `../lib`, no dependencies. See them all: `node scripts/serve.mjs`, then `http://localhost:4319/motion/preview/advanced-preview.html`.

| File | Gives | gzip |
|---|---|---|
| `hero-moves.css` | Masked lines, two-tone headline, picture openings, pinned scenes, depth layers, curved arrival, strip | 1.6 KB |
| `shader-hero.js` | Animated WebGL2 background: contour lines, reeded glass, print dots | 4.2 KB |
| `scroll-film.js` | A clip driven by scroll, with pauses for copy | 2.5 KB |
| `spring.js` | Things the visitor can grab, throw and catch | 1.5 KB |

One of these per hero is the signature. Everything else stays quiet.

## 1. CSS moves

```html
<h1 class="mv-lines" aria-label="First line, second line">
  <span aria-hidden="true" style="--i:0"><i>First line,</i></span>
  <span aria-hidden="true" style="--i:1"><i>second line</i></span>
</h1>
<p class="mv-rise">…</p>  <a class="mv-rise" style="--d:.42s">…</a>

<div class="mv-track" style="--len:200svh">
  <section class="mv-pin">
    <div class="copy mv-leave">…</div>
    <img class="mv-expand" style="--frame:46% 12% 8% 12%; --r:12px" alt="">
  </section>
</div>
```

- Position the picture (`position:absolute; inset:0; object-fit:cover`) and the copy yourself; the classes only move them.
- Scroll moves use CSS scroll timelines. Where a browser lacks them, or the visitor asks for less motion, the scene is one still screen. Check that still screen first: it is a real layout.
- `.mv-expand` clips instead of scaling, so the picture never blurs or changes crop.
- Never put `overflow: hidden` on a parent of `.mv-pin`: sticky stops working. `overflow: clip` is fine.
- The mask in `.mv-lines` has room for Turkish letters. Do not shorten its padding.

## 2. Shader background

```html
<section class="hero"><canvas></canvas><div class="copy">…</div></section>
```
```js
import { shaderHero, contour, fluted, dither } from "./shader-hero.js";
const fx = shaderHero(canvas, contour, { uniforms: { u_ink: "#23463a", u_ground: "#e4e7e1", u_calm: 0.6 } });
const glass = shaderHero(canvas, fluted, { image: await loaded(img), focus: [0.7, 0.4] }); // image: a decoded <img> or canvas
```

| Effect | Fits | Set |
|---|---|---|
| `contour` | Maps, outdoors, energy, data about terrain | `u_calm` = share of the width the copy takes |
| `fluted` | Hotels, interiors, architecture over a photo | `u_ribs`, `u_bend` |
| `dither` | Print, music, archives, games | `u_cell`, two inks |

Built in: seamless loop, pause off screen and in background tabs, 30 frames a second, pixel density limit, fewer pixels when the graphics chip falls behind, recovery after a lost context, one still frame for reduced motion, clicks pass through, slow idle sweep until a pointer arrives. If WebGL2 is missing it returns `null`, so give the hero a CSS background that looks finished.

In React keep `fx` in a ref, call `fx.set({...})` when a prop changes and `fx.destroy()` on cleanup. Rebuilding the canvas on every change drops the context.

Cost on an integrated Intel UHD chip at 1009×768: contour 6.6 ms, reeded glass 4.9 ms, dots 4.0 ms per frame. Four-dimensional noise, the usual recipe for a loop, took 14 ms for the same contour picture; two flat noise sheets moving on circles look alike and loop as well. Write a new effect the same way: a `frag` that uses `u_res, u_loop, u_pointer, u_image`, `loopNoise()` and `cover()`. Measure it before adding a second layer.

Text over it: the copy needs a calm zone or its own panel. Moving lines behind body text are never acceptable.

## 3. Film on scroll: two ways

Setting `video.currentTime` from scroll is often banned outright. Measured here (1280×720, 3 s clip, desktop computer), the clip's keyframes decide:

| Way | A jump, typical | A jump, slowest tenth | Costs |
|---|---|---|---|
| Seek an ordinary clip | 48 ms | 77 ms | Visible stutter: do not do this |
| Seek a clip with a keyframe every 4 frames (`-g 4`) | 10 ms | 28 ms | File 2.1 times larger; the host must answer range requests |
| `scroll-film.js` | 29 ms | 39 ms | Plays the clip once before all frames exist (3 s); 11 MB in memory |

- You can re-encode the clip: use the scroll form in `camera-walk.md`. Simplest.
- You cannot, or the film must rest while copy is read: `scroll-film.js`.

```js
const film = scrollFilm(track, canvas, "turn.mp4", { stops: [[0, 0], [.4, .45], [.6, .45], [1, 1]] });
const still = () => { film?.destroy(); track.style.height = ""; };
if (film) film.ready.then((r) => r.missing > r.frames && still(), still); else still();
```

`stops` maps scroll to film; equal film values make the pause. The curve never overshoots. Put the first frame in an `<img>` under the canvas. It returns `null` for reduced motion, data saving and browsers without frame callbacks. A busy device skips frames, so the clip is replayed at half speed up to twice; if most frames are still missing, the code above falls back to the still. Clips of 2 to 4 seconds; longer ones fill memory. Alternate the copy left and right so it never covers the object.

## 4. Things to hold

```js
import { spring, draggable, project, rubberband } from "./spring.js";
```

- Feedback starts on press, not on release. The thing stays under the exact point that was grabbed.
- A flying thing can be caught: `start()` stops the springs and returns the live position.
- On release aim with `position + project(velocity)`, then snap to the nearest place. Aiming at the nearest place from where the finger left ignores the throw.
- Damping 1 by default. About .8 only after a real throw (over 300 px/s).
- Past an edge use `rubberband()`, not a hard stop.
- One spring per axis. Always add a keyboard way (arrow keys) and a label.
- A row of cards needs none of this: `.mv-strip` uses native scrolling, which is better on phones.

## 5. Text effects

One per page, on the headline, once. It ends as plain readable text.

| Family | Pick it for | Avoid when |
|---|---|---|
| Mask rise (lines, words) | Default | |
| Tracking or weight settles | Quiet editorial brands | Text wraps while tracking changes |
| Outline fills in | Posters, events | Body-size text |
| Block wipe | Studios, sport | More than two lines |
| Split-flap, decode, typing | Timetables, terminals, ciphers: where letters really appear like that | Anything else; it delays reading |
| Letters that fall, bounce, jelly | Children, games | Everywhere else |

Split only after `document.fonts.ready` when lines matter. Split Turkish by word or by `Intl.Segmenter`, never by bytes. Give assistive technology the whole sentence once (`aria-label`, pieces `aria-hidden`).

## 6. What to animate

- `transform` and `opacity` first. `clip-path` is fine for one large picture.
- Instead of animating `box-shadow`, fade a second layer that has the shadow. Instead of `border-radius`, use `clip-path: inset(0 round …)`.
- A CSS variable changed every frame repaints everything that uses it. Write `transform` directly.
- Clear `will-change` when the movement ends.
- Avoid slow swaying of the whole screen (about one swing in five seconds) and sudden brightness jumps: both make people unwell.
- Less motion means less movement, not less feedback: keep a short fade.
