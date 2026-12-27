# Camera walk

The visitor arrives in a place: one slow camera move through a room, street or landscape, ending on a still view that carries the headline. A media hero (type 3 in `hero-recipes.md`) where the camera is the lead and the copy is support.

**Use it when** the place is the story: hotel, restaurant, real estate, museum, venue, game, event. **Not for** software (show the interface) or a single product (move the object instead, see `../../sources/sculta.md`).

**Where the footage comes from**, best first: real gimbal or drone footage; a render from the client's own 3D model; a generated scene. If the visitor could go there, use real footage: a generated room shown as the client's premises is a false claim.

## Choose one form

| Form | Measured (1280x720, 3 s) | When |
|---|---|---|
| **Play once** | 810 KB | Default |
| **Scroll-driven** | 1.7 MB (keyframe every 4 frames) | The arrival is told in steps and desktop matters most |
| **Live 3D** | 1.1 MB and up, needs WebGL | Only if the visitor must change the viewpoint |

## Planning the move

1. Scout first: grab 6 to 9 stills from candidate spots, look at them side by side, then choose the path. Flaws show here, not in the finished clip.
2. One move, one direction, 3 to 5 seconds, no cuts. Past 5 seconds an autoplaying clip needs a visible pause button.
3. Eye height (about 1.6 m), lens 50 to 55 degrees vertical. Something near the camera, such as a column or door frame, sliding past gives the depth.
4. Aim the gaze on its own, slower path than the feet. Ease in and out; stop fully.
5. Pick the last frame first. It stays on screen longest, so it needs a calm area where the copy sits.
6. Generated or low-detail scenes: wide shots only, a few metres from any surface.

## Files

From numbered frames (or replace the input with a clip). The stills must be the clip's exact first and last frames, or the handover jumps.

```sh
ffmpeg -framerate 24 -i fr/%03d.jpg -an -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart walk.mp4
ffmpeg -i walk.mp4 -frames:v 1 -c:v libwebp -quality 80 walk-start.webp
ffmpeg -sseof -0.2 -i walk.mp4 -vf reverse -frames:v 1 -c:v libwebp -quality 80 walk-end.webp
```

Keep `-frames:v 1` on both stills: without it ffmpeg writes a looping animated WebP, which is what reduced-motion visitors would get. For the scroll-driven form add `-g 4` to the first command. Aim for under 1 MB (play once) or 2 MB (scroll).

## Play once

The still paints with the page and the clip fades in over it. If autoplay is refused, data saving is on or the file fails, the still simply stays. Reduced motion gets the last frame and never downloads the clip.

```html
<section class="walk" data-src="walk.mp4">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="walk-end.webp">
    <img src="walk-start.webp" alt="" width="1280" height="720" fetchpriority="high">
  </picture>
  <div class="walk-copy"><h1>Headline</h1><p>Supporting line</p><a href="#next">Action</a></div>
</section>
```

```css
.walk { position: relative; min-height: 100svh; display: grid; align-items: end; overflow: hidden; background: #1c1a18; }
.walk img, .walk video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--focus, 50% 50%); }
.walk video { opacity: 0; transition: opacity .3s linear; }
.walk video.on { opacity: 1; }
.walk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgb(0 0 0 / .78), rgb(0 0 0 / .5) 45%, transparent 80%); }
.walk-copy { position: relative; z-index: 1; padding: clamp(1.25rem, 5vw, 4rem); color: #fff; max-width: 44rem; }
```

```js
for (const hero of document.querySelectorAll(".walk[data-src]")) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) continue;
  const video = Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "auto", src: hero.dataset.src });
  video.setAttribute("aria-hidden", "true");
  video.addEventListener("playing", () => video.classList.add("on"), { once: true });
  video.addEventListener("error", () => video.remove());
  hero.querySelector("picture").after(video);
  video.play().catch(() => video.remove());
}
```

No `loop`: a walk that jumps back to the door breaks the arrival.

## Scroll-driven

Same markup and CSS, plus a tall wrapper (`<div class="walk-track">` around the section). Use this script instead of the one above.

```css
@media (prefers-reduced-motion: no-preference) {
  .walk-track { height: 240svh; }
  .walk-track .walk { position: sticky; top: 0; }
}
```

```js
for (const track of document.querySelectorAll(".walk-track")) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) { track.style.height = "auto"; continue; }
  const hero = track.querySelector(".walk");
  const video = Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "auto", src: hero.dataset.src });
  video.setAttribute("aria-hidden", "true");
  hero.querySelector("picture").after(video);
  const seek = () => {
    if (video.seeking || !video.duration) return; // one seek at a time; "seeked" calls again
    const box = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
    const t = p * (video.duration - 0.05);
    if (Math.abs(t - video.currentTime) > 0.02) video.currentTime = t;
  };
  video.addEventListener("loadeddata", () => { video.classList.add("on"); seek(); }, { once: true });
  video.addEventListener("seeked", seek);
  video.addEventListener("error", () => { video.remove(); track.style.height = "auto"; });
  addEventListener("scroll", seek, { passive: true });
  addEventListener("resize", seek);
}
```

Keep `-g 4`: it is what makes this smooth (10 ms a jump against 48 ms for an ordinary clip). If the clip cannot be re-encoded, or must rest while copy is read, use `scroll-film.js` from `advanced-moves.md`. The host must answer range requests, or seeking fails. Keep the copy readable from the first frame; don't hide it until the walk ends.

## Check before finishing

- First, middle and last frame at desktop and phone width, each with the copy on it. Phones crop the sides: set `--focus` so the subject stays in.
- Copy contrast against the brightest frame, not the first one.
- Reduced motion: last frame, no clip in the network log.
- No jump when the clip takes over from the still.

Tested 2026-12-26 in headless Edge with a 3-second walk: play once at 1440x810 and 390x844, scroll-driven at 1440x810 only, reduced motion for both, and a missing clip. Not tested in Safari or on a real phone; iPhones may refuse to seek a clip that has never played.
