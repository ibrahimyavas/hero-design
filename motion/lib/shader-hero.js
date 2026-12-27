// Full-bleed WebGL2 background for a hero. No dependencies.
//   const fx = shaderHero(canvas, contour, { uniforms: { u_ink: "#1d3a2f" } });  fx?.set({ u_ink: "#000" });  fx?.destroy();
// The canvas sits behind the copy; give the hero a CSS background as fallback. Returns null when WebGL2 is missing.
const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;

// Available in every fragment: u_res (px), u_dpr, u_loop (0..1, repeats seamlessly), u_pointer (0..1, y up), u_image, u_imageRes.
const HEAD = `#version 300 es
precision highp float; precision highp int;
uniform vec2 u_res, u_pointer, u_imageRes, u_focus; uniform float u_loop, u_dpr; uniform sampler2D u_image; out vec4 o;
const float TAU = 6.2831853;
float hash2(ivec2 p){ uvec2 q = uvec2(p) * uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y) * 1597334673u; n ^= n >> 15; n *= 2246822519u; n ^= n >> 13; return float(n) / 4294967295.; }
float noise2(vec2 p){ ivec2 i = ivec2(floor(p)); vec2 f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(hash2(i), hash2(i + ivec2(1, 0)), f.x), mix(hash2(i + ivec2(0, 1)), hash2(i + 1), f.x), f.y); }
// Two sheets slide on opposite circles, so the pattern changes shape and the last frame meets the first. Half the cost of 4D noise.
float loopNoise(vec2 p, float speed){ vec2 c = vec2(cos(u_loop * TAU), sin(u_loop * TAU)) * speed; return .5 * (noise2(p + c + 40.) + noise2(p.yx * vec2(1., -1.) - c + 90.)); }
float loopFbm(vec2 p, float speed){ return loopNoise(p, speed) * .72 + loopNoise(p * 2.2 + 7., speed) * .28; }
// object-fit: cover, with u_focus as object-position
vec2 cover(vec2 uv){ vec2 s = u_res / u_imageRes; vec2 k = s / max(s.x, s.y); return uv * k + (1. - k) * u_focus; }
`;

// Topographic lines with a hill that follows the pointer. u_calm: share of the left side (bottom on portrait screens) kept quiet for copy.
export const contour = { defaults: { u_ground: "#e4e7e1", u_ink: "#23463a", u_scale: 2.4, u_lines: 18, u_calm: 0.45 }, frag: `
uniform vec3 u_ground, u_ink; uniform float u_scale, u_lines, u_calm;
void main(){ vec2 a = vec2(u_res.x / u_res.y, 1.), uv = gl_FragCoord.xy / u_res; vec2 d = (uv - u_pointer) * a;
  float h = (loopFbm(uv * a * u_scale, .55) + .3 * exp(-dot(d, d) * 9.)) * u_lines; float w = fwidth(h);
  float line = 1. - smoothstep(0., 1.3, abs(fract(h - .5) - .5) / w); float major = 1. - smoothstep(.6, 2.2, abs(fract(h / 5. - .5) - .5) / fwidth(h / 5.));
  float side = a.x > 1. ? uv.x : uv.y; float quiet = mix(.12, 1., smoothstep(u_calm * .8, u_calm * .8 + .3, side));
  o = vec4(mix(u_ground, u_ink, max(line * .38, major * .85) * quiet), 1.); }` };

// Vertical reeded glass over a photo; the ribs flatten near the pointer.
export const fluted = { image: true, defaults: { u_ribs: 34, u_bend: 0.06, u_clear: 0.22 }, frag: `
uniform float u_ribs, u_bend, u_clear;
void main(){ vec2 uv = gl_FragCoord.xy / u_res; float aspect = u_res.x / u_res.y; float x = uv.x * u_ribs, f = fract(x) - .5;
  float open = smoothstep(u_clear, u_clear + .28, abs(uv.x - u_pointer.x)); float bend = -f * abs(f) * 4. * u_bend * open + (loopNoise(vec2(floor(x) * .7, 0.), .8) - .5) * .02 * open;
  vec3 c = vec3(0.); for (int i = 0; i < 6; i++) { float s = (float(i) - 2.5) * .0035 * open; c += texture(u_image, clamp(cover(uv + vec2(bend + s, s * .6)), .001, .999)).rgb; } c /= 6.;
  c *= 1. - .16 * open * smoothstep(.3, .5, abs(f)); c += .07 * open * smoothstep(.16, .0, abs(f + .24)); o = vec4(c, 1.); }` };

// Photo in two inks with an ordered 8x8 Bayer pattern.
export const dither = { image: true, defaults: { u_dark: "#1b1c3a", u_light: "#e9e4d6", u_cell: 3, u_gain: 1.15, u_drift: 0.16 }, frag: `
uniform vec3 u_dark, u_light; uniform float u_cell, u_gain, u_drift;
float bayer(ivec2 p){ int v = 0; for (int b = 0; b < 3; b++) { int x = (p.x >> b) & 1, y = (p.y >> b) & 1; v |= ((x ^ y) << (5 - 2 * b)) | (y << (4 - 2 * b)); } return (float(v) + .5) / 64.; }
void main(){ float s = u_cell * u_dpr; ivec2 cell = ivec2(gl_FragCoord.xy / s); vec2 uv = (vec2(cell) + .5) * s / u_res;
  float l = dot(texture(u_image, cover(uv)).rgb, vec3(.2126, .7152, .0722)); vec2 d = (uv - u_pointer) * vec2(u_res.x / u_res.y, 1.);
  l = (l - .5) * u_gain + .5 + (loopNoise(uv * 3., .7) - .5) * u_drift + .16 * exp(-dot(d, d) * 14.); o = vec4(l > bayer(cell) ? u_light : u_dark, 1.); }` };

const hex = (v) => typeof v === "string" ? [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16) / 255) : v;

export function shaderHero(canvas, effect, { uniforms = {}, image, focus = [0.5, 0.5], seconds = 14, fps = 30, maxDpr = 2, still = 0.15 } = {}) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" }); if (!gl) return null;
  const host = canvas.parentElement, calm = matchMedia("(prefers-reduced-motion: reduce)"), values = { ...effect.defaults, ...uniforms };
  const to = [0.5, 0.5], at = [0.5, 0.5]; let loc, program, texture, loop = still, last = 0, raf = 0, seen = true, real = false, dpr = 1, alive = true, scale = 1, before = 0, slow = 0, seenFrames = 0;
  canvas.style.pointerEvents = "none"; canvas.style.opacity = "0"; delete canvas.dataset.ready; canvas.setAttribute("aria-hidden", "true");

  function setup() {
    const p = (program = gl.createProgram());
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, HEAD + effect.frag]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); gl.useProgram(p); loc = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (t[k] = gl.getUniformLocation(p, k))) });
    if (image) { gl.bindTexture(gl.TEXTURE_2D, (texture = gl.createTexture())); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); }
  }
  function draw() {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(loc.u_res, canvas.width, canvas.height); gl.uniform1f(loc.u_dpr, dpr); gl.uniform1f(loc.u_loop, loop); gl.uniform2f(loc.u_pointer, ...at); gl.uniform2f(loc.u_focus, focus[0], 1 - focus[1]);
    if (image) gl.uniform2f(loc.u_imageRes, image.naturalWidth || image.width, image.naturalHeight || image.height);
    for (const [k, v] of Object.entries(values)) { const n = hex(v); if (Array.isArray(n)) gl.uniform3f(loc[k], ...n); else gl.uniform1f(loc[k], n); }
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!("ready" in canvas.dataset)) { canvas.dataset.ready = ""; canvas.style.opacity = ""; }
  }
  function tick(now) {
    raf = 0; const gap = now - before; before = now;
    if (gap < 200 && ++seenFrames > 45) { slow = slow * 0.95 + gap * 0.05; if (slow > 24 && scale > 0.5) { scale *= 0.75; slow = 0; seenFrames = 0; fit(); } } // the graphics chip is behind: draw fewer pixels
    if (now - last < 1000 / fps - 4) return run(); const dt = Math.min(0.1, (now - last) / 1000); last = now; loop = (loop + dt / seconds) % 1;
    if (!real) { to[0] = 0.5 + 0.28 * Math.cos(loop * 6.2832); to[1] = 0.5 + 0.2 * Math.sin(loop * 12.5664); } // idle sweep until a real pointer arrives
    const k = 1 - Math.exp(-dt / 0.18); at[0] += (to[0] - at[0]) * k; at[1] += (to[1] - at[1]) * k; draw(); run();
  }
  const run = () => { if (alive && !raf && seen && !document.hidden && !calm.matches && !gl.isContextLost()) raf = requestAnimationFrame(tick); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const wake = () => { stop(); slow = seenFrames = 0; if (gl.isContextLost()) return; last = performance.now(); if (calm.matches) { loop = still; at[0] = at[1] = 0.5; draw(); } else run(); };
  const move = (e) => { const r = canvas.getBoundingClientRect(); real = true; to[0] = (e.clientX - r.left) / r.width; to[1] = 1 - (e.clientY - r.top) / r.height; };
  const lost = (e) => { e.preventDefault(); stop(); delete canvas.dataset.ready; canvas.style.opacity = "0"; }, back = () => { setup(); draw(); wake(); };

  function fit() { dpr = Math.min(devicePixelRatio || 1, maxDpr) * scale; canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr)); canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr)); if (!gl.isContextLost()) draw(); }
  try { setup(); } catch (e) { console.warn("shaderHero:", e.message); return null; }
  const size = new ResizeObserver(fit); size.observe(canvas);
  const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? wake() : stop(); }); view.observe(canvas);
  host.addEventListener("pointermove", move, { passive: true }); document.addEventListener("visibilitychange", wake); calm.addEventListener("change", wake); canvas.addEventListener("webglcontextlost", lost); canvas.addEventListener("webglcontextrestored", back);
  return {
    set(next) { Object.assign(values, next); if (!raf && !gl.isContextLost()) draw(); }, // changes uniforms only; the context is never rebuilt
    get scale() { return scale; }, get running() { return !!raf; }, get loop() { return loop; }, set loop(v) { loop = v; draw(); },
    destroy() { alive = false; stop(); size.disconnect(); view.disconnect(); host.removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", wake); calm.removeEventListener("change", wake); canvas.removeEventListener("webglcontextlost", lost); canvas.removeEventListener("webglcontextrestored", back); gl.deleteProgram(program); if (texture) gl.deleteTexture(texture); canvas.style.opacity = "0"; } // the context stays usable: React strict mode mounts twice on the same canvas,
  };
}
