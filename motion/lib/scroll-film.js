// Scroll-driven film. Plays the clip off screen, keeps every frame as a small JPEG, then draws the frame the scroll asks for.
// A busy device skips frames while playing, so the clip is replayed at half speed (twice at most) until 93% are in.
//   const film = scrollFilm(track, canvas, "walk.mp4", { stops: [[0, 0], [0.4, 0.5], [0.6, 0.5], [1, 1]] });
// track: tall wrapper around the sticky hero. stops: [scroll 0..1, film 0..1]; equal film values make a pause for copy.
// Returns null when the browser cannot do it, or the visitor asked for less motion or data: keep the still image then.
export function curve(stops) { // monotone cubic: never runs past a stop and back
  const x = stops.map((s) => s[0]), y = stops.map((s) => s[1]), n = x.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
  return (v) => { if (v <= x[0]) return y[0]; if (v >= x[n - 1]) return y[n - 1]; let i = 0; while (v > x[i + 1]) i++; const h = x[i + 1] - x[i], t = (v - x[i]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * y[i + 1] + (t3 - t2) * h * m[i + 1]; };
}

export function scrollFilm(track, canvas, src, { stops = [[0, 0], [1, 1]], quality = 0.86, ease = 0.1, keep = 16 } = {}) {
  if (!("requestVideoFrameCallback" in HTMLVideoElement.prototype) || typeof OffscreenCanvas === "undefined" || navigator.connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  const video = Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "auto", crossOrigin: "anonymous", src }); video.setAttribute("aria-hidden", "true"); video.style.cssText = "position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none"; canvas.after(video);
  canvas.style.opacity = "0"; const map = curve(stops), frames = [], bitmaps = new Map(), ctx = canvas.getContext("2d", { alpha: false }); let pad, pen, at = null, shown = null, passes = 0, drops = 0, raf = 0, last = 0, busy = false, alive = true, done, fail; const ready = new Promise((r, j) => { done = r; fail = j; }); ready.catch(() => {});

  const grab = (_, meta) => { if (!alive) return; if (!pad) { pad = new OffscreenCanvas(video.videoWidth, video.videoHeight); pen = pad.getContext("2d", { alpha: false }); canvas.width = pad.width; canvas.height = pad.height; }
    pen.drawImage(video, 0, 0); let i = frames.length; while (i && frames[i - 1].t > meta.mediaTime) i--; video.requestVideoFrameCallback(grab); if (i && meta.mediaTime - frames[i - 1].t < 0.002) return; const f = { t: meta.mediaTime, blob: null }; frames.splice(i, 0, f); f.job = pad.convertToBlob({ type: "image/jpeg", quality }).then((b) => { f.blob = b; wake(); }); };
  video.requestVideoFrameCallback(grab);
  const step = () => { const g = frames.slice(1).map((f, i) => f.t - frames[i].t).sort((a, b) => a - b); return g[0] || 0; }; // the smallest gap is one frame
  video.addEventListener("ended", () => { setTimeout(async () => { await Promise.all(frames.map((f) => f.job)); if (!alive) return; const total = Math.max(Math.round(video.duration * 12), step() ? Math.round((frames.at(-1).t - frames[0].t) / step()) + 1 : 0); drops = Math.max(0, total - frames.length);
    if (frames.length / total < 0.93 && ++passes < 3) { video.playbackRate = 0.5; video.currentTime = 0; return video.play().catch(() => {}); }
    video.remove(); done({ frames: frames.length, missing: drops, passes: Math.min(3, passes + 1), seconds: video.duration, bytes: frames.reduce((a, f) => a + (f.blob?.size ?? 0), 0) }); }, 60); });
  video.addEventListener("error", () => { stop(); fail(new Error("clip failed")); }); video.play().catch((e) => { stop(); fail(e); });

  const goal = () => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
  const nearest = (t) => { let best = null, gap = Infinity; for (const f of frames) { const g = Math.abs(f.t - t); if (f.blob && g < gap) { gap = g; best = f; } } return best; };
  async function paint(f) { if (!f || f === shown || busy) return; busy = true; let b = bitmaps.get(f); if (!b) { b = await createImageBitmap(f.blob); if (!alive) return b.close(); bitmaps.set(f, b); if (bitmaps.size > keep) { const [k, old] = bitmaps.entries().next().value; old.close(); bitmaps.delete(k); } } busy = false; if (!alive) return; ctx.drawImage(b, 0, 0); shown = f; canvas.style.opacity = ""; canvas.dataset.ready = ""; }
  function tick(now) { raf = 0; const dt = Math.min(0.05, (now - last) / 1000); last = now; const g = goal(); at = at === null ? g : at + (g - at) * (1 - Math.exp(-dt / ease)); if (Math.abs(g - at) < 0.0005) at = g; const f = nearest(map(at) * (video.duration || 0)); paint(f); if (alive && (at !== g || f !== shown)) wake(); }
  const wake = () => { if (!raf && alive) { raf = requestAnimationFrame(tick); if (performance.now() - last > 100) last = performance.now(); } };
  const stop = () => { alive = false; cancelAnimationFrame(raf); video.remove(); removeEventListener("scroll", wake); removeEventListener("resize", wake); bitmaps.forEach((b) => b.close()); bitmaps.clear(); canvas.style.opacity = "0"; };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake);
  return { ready, destroy: stop, get time() { return shown?.t ?? null; }, get count() { return frames.length; } };
}
