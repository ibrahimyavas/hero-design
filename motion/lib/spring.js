// Interruptible spring for things a hero lets you grab (a card, a dial, a 3D object). No dependencies.
//   const x = spring(0, (v) => (el.style.translate = `${v}px`));  x.to(200);  x.to(0, { velocity: 1200 });  x.set(40);
// Retargeting mid-flight keeps the current position and speed. Use one spring per axis.
export const project = (velocity, decay = 0.998) => (velocity / 1000) * (decay / (1 - decay)); // px a throw still travels; velocity in px/s
export const rubberband = (over, size, c = 0.55) => (over * size * c) / (size + c * Math.abs(over)); // resistance past an edge

export function spring(value, onChange, { response = 0.4, damping = 1, rest = 0.01 } = {}) {
  let target = value, v = 0, raf = 0, last = 0, left = 0; const calm = matchMedia("(prefers-reduced-motion: reduce)"), STEP = 1 / 240;
  const tick = (now) => {
    raf = 0; left += Math.min(0.064, (now - last) / 1000); last = now; const k = (2 * Math.PI / response) ** 2, c = (4 * Math.PI * damping) / response;
    while (left >= STEP) { v += (-k * (value - target) - c * v) * STEP; value += v * STEP; left -= STEP; }
    if (Math.abs(v) < rest * 10 && Math.abs(value - target) < rest) { value = target; v = 0; left = 0; } else raf = requestAnimationFrame(tick);
    onChange(value);
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; left = 0; };
  return {
    get value() { return value; }, get velocity() { return v; }, get moving() { return !!raf; }, stop,
    set(next) { stop(); value = target = next; v = 0; onChange(value); },
    to(next, o = {}) { target = next; if (o.velocity !== undefined) v = o.velocity; if (o.damping) damping = o.damping; if (o.response) response = o.response; if (calm.matches) return this.set(next); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } },
  };
}

// Pointer dragging that keeps the grab point, follows outside the element and reports the release speed.
// start() stops the springs (so a flying thing is caught) and returns the current [x, y]; move(x, y); end(x, y, vx, vy). The element needs CSS touch-action (pan-y for sideways drags).
export function draggable(el, { start, move, end, slop = 6 }) {
  let id = null, base, from, trail = [], on = false; const ac = new AbortController(), opt = { signal: ac.signal };
  el.addEventListener("pointerdown", (e) => { if (id !== null || e.button) return; id = e.pointerId; from = [e.clientX, e.clientY]; base = start(); trail = [[e.timeStamp, ...from]]; on = false; }, opt);
  el.addEventListener("pointermove", (e) => { if (e.pointerId !== id) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (!on) { if (Math.hypot(dx, dy) < slop) return; on = true; el.setPointerCapture(id); } trail.push([e.timeStamp, e.clientX, e.clientY]); trail = trail.filter((p) => e.timeStamp - p[0] < 100); move(base[0] + dx, base[1] + dy); }, opt);
  const up = (e) => { if (e.pointerId !== id) return; id = null; if (!on) return end(base[0], base[1], 0, 0); const live = trail.filter((p) => e.timeStamp - p[0] < 100), a = live[0], b = live.at(-1), dt = live.length > 1 ? (b[0] - a[0]) / 1000 : 0; end(base[0] + e.clientX - from[0], base[1] + e.clientY - from[1], dt ? (b[1] - a[1]) / dt : 0, dt ? (b[2] - a[2]) / dt : 0); };
  el.addEventListener("pointerup", up, opt); el.addEventListener("pointercancel", up, opt); el.addEventListener("dragstart", (e) => e.preventDefault(), opt);
  return () => ac.abort();
}
