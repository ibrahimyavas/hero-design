#!/usr/bin/env node
// Builds the three packages in dist/ from the skill's own files, so the copies never drift apart.
//   node scripts/build-packages.mjs
// dist/hero-craft-gemini.zip   for the Gemini app: SKILL.md in the main folder, only file types it accepts, under 100 files
// dist/hero-craft-chatgpt.zip  a ChatGPT plugin that holds the same skill
// dist/hero-craft-full.zip     everything, with the React kit and scripts, for Claude and coding agents
import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), at = (p) => path.join(root, p), read = (p) => fs.readFileSync(at(p), "utf8").replace(/\r\n/g, "\n");
const TEXT = /\.(md|mjs|js|css|html|json|tsx?|ya?ml|sh)$|LICENSE$/, bytes = (p) => (TEXT.test(p) ? Buffer.from(read(p)) : fs.readFileSync(at(p)));

// The app version: its own short instructions under the name and description of the full skill, and only what a chat can use
const frontmatter = read("SKILL.md").match(/^---\n[\s\S]*?\n---\n/)[0], description = frontmatter.match(/description: (.*)/)[1];
const APP = ["build/references/anti-slop-hero.md", "build/references/hero-layouts.md", "build/references/type-and-surface.md", "build/references/style-directions.md", "build/lib/surfaces.css", "motion/references/hero-recipes.md", "motion/references/motion-presets.md", "motion/references/advanced-moves.md", "motion/references/textures.md", "motion/references/camera-walk.md", "motion/lib/hero-moves.css", "motion/lib/shader-hero.js", "motion/lib/scroll-film.js", "motion/lib/spring.js", "kit/src/components/expressive/hero-motion.css", "sources/three.md", "sources/anime.md", "review/references/hero-check.md"];
const app = [["SKILL.md", Buffer.from(frontmatter + "\n" + read("apps/instructions.md"))], ...APP.map((p) => [p, bytes(p)]), ["LICENSE.txt", bytes("LICENSE")], ["THIRD_PARTY_LICENSES.md", bytes("kit/THIRD_PARTY_LICENSES.md")]];
if (description.length > 1024) throw new Error(`description has ${description.length} characters; Gemini takes 1024`);
for (const [, need] of read("apps/instructions.md").matchAll(/`((?:build|motion|kit|sources|review)\/[\w./-]+\.\w+)`/g)) if (!APP.includes(need)) throw new Error(`apps/instructions.md names ${need}, which is not in the app version`);

// Smallest possible zip writer: fixed date, sorted names, so the same input gives the same file
const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = (b) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(file, entries) {
  const body = [], list = []; let offset = 0;
  for (const [name, data] of entries.sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const n = Buffer.from(name), z = zlib.deflateRawSync(data, { level: 9 }), h = Buffer.alloc(26);
    h.writeUInt16LE(20, 0); h.writeUInt16LE(0x800, 2); h.writeUInt16LE(8, 4); h.writeUInt16LE(0, 6); h.writeUInt16LE(0x5c21, 8); // 1 January 2026
    h.writeUInt32LE(crc(data), 10); h.writeUInt32LE(z.length, 14); h.writeUInt32LE(data.length, 18); h.writeUInt16LE(n.length, 22);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
    body.push(Buffer.from("PK\x03\x04"), h, n, z); list.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), h, tail, n); offset += 30 + n.length + z.length;
  }
  const dir = Buffer.concat(list), end = Buffer.alloc(22); end.write("PK\x05\x06", "latin1"); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16);
  fs.writeFileSync(at(file), Buffer.concat([...body, dir, end])); console.log(`${file}  ${entries.length} files  ${Math.round(fs.statSync(at(file)).size / 1024)} KB`);
}

fs.mkdirSync(at("dist"), { recursive: true });
zip("dist/hero-craft-gemini.zip", [...app]);
zip("dist/hero-craft-chatgpt.zip", [["plugin.json", bytes("apps/chatgpt-plugin.json")], ...app.map(([n, d]) => [`skills/hero-craft/${n}`, d])]);

const FULL = ["SKILL.md", "LICENSE", "INVENTORY.md", "agents", "build", "effects", "kit", "motion", "review", "sources", "scripts/check-hero.mjs", "scripts/contrast.mjs", "scripts/palette-to-theme.mjs", "scripts/serve.mjs"], files = [];
const walk = (p) => (fs.statSync(at(p)).isDirectory() ? fs.readdirSync(at(p)).filter((f) => f !== "node_modules" && !f.startsWith(".")).forEach((f) => walk(`${p}/${f}`)) : files.push(p)); FULL.forEach(walk);
zip("dist/hero-craft-full.zip", files.map((p) => [`hero-craft/${p}`, bytes(p)]));
