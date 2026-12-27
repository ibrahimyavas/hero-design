# three.js as a source for heroes

Repo: https://github.com/mrdoob/three.js (npm `three`, tested 0.188.0; MIT, no dependencies). Read on 2026-12-27. The repo is about 1.7 GB with history: use the npm package and open single files on GitHub, don't clone it.

**What it is:** the renderer behind every live 3D hero in this folder. It draws; it does not make objects (sculta does) and has no page-level timeline (anime.js does).

**Use it when** the visitor changes something: turns, types, scrolls through or points at it. **Not for** decoration. If the same picture could be a video or an image, ship that (`../motion/references/camera-walk.md`).

## What it costs (built with Vite, gzip)

| Hero needs | Size |
|---|---|
| Full-screen shader on a plane | 127 KB |
| Many instanced blocks with light and shadow | 129 KB |
| Bloom and other post effects added | 132 KB |
| GLB model + studio lighting | 151 KB |
| WebGPU renderer with TSL shaders | 218 KB |

The renderer is nearly all of it, so features are cheap and "just a small shader" is not. For one flat gradient or grain background use CSS (`../motion/references/textures.md`).

## Hero techniques worth borrowing

Names are pages under https://threejs.org/examples/. They were picked from the repo's list of 623 examples by name; only the two marked "tried" were built here.

| Idea | Start from |
|---|---|
| Product that opens on scroll | tried in a separate test project |
| Field of blocks forming a shape or letter | tried, see `anime.md`; `webgl_instancing_dynamic` |
| Glass, liquid or gem material | `webgl_loader_gltf_transmission`, `webgl_loader_gltf_dispersion` |
| Points forming a surface | `webgl_points_waves`, `webgl_buffergeometry_points` |
| Water or mirror floor | `webgl_shaders_ocean`, `webgpu_reflection` |
| Real HTML cards placed in 3D | `css3d_periodictable`, `css3d_mixed` |
| Logo from SVG to 3D | `webgl_loader_svg` |

`webgpu_*` examples need the larger build. Stay on `WebGLRenderer` unless the effect really needs compute shaders.

## Working rules

1. Headline is HTML and paints first; load three.js with a dynamic `import()` after it.
2. Render on demand (scroll, pointer, running animation, resize), not in an endless loop. Stop off screen.
3. Pixel ratio capped at 2. One canvas per page.
4. Many copies of one shape: `InstancedMesh`, never hundreds of meshes.
5. Place the object with `camera.setViewOffset`, so it sits beside the copy on desktop and below it on phones without changing the scene.
6. Reduced motion: render the finished state once.
7. Canvas is `aria-hidden`; anything it says must also be in the HTML.
8. Pin the exact version. The API changes between releases, so check examples against the installed version.
9. Don't copy models or textures from the examples folder without checking each one's own licence.
