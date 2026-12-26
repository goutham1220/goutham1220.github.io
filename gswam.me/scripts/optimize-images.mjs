#!/usr/bin/env node
// One-off: turn a folder of source photos into the optimized webp the site ships.
// Usage: node scripts/optimize-images.mjs <srcDir>
//   <srcDir>/gallery/NNN.jpg  -> public/images/gallery/{full,thumb}/NNN.webp + src/data/gallery.json
//   <srcDir>/misc/<name>      -> public/images/<mapped path>
import sharp from "sharp";
import { readdir, mkdir, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/optimize-images.mjs <srcDir>");
const out = path.resolve("public/images");

const misc = {
  "hero.jpg": ["home/landscape.webp", 2000],
  "home2.jpg": ["home/portrait.webp", 960],
  "home3.jpg": ["home/skyline.webp", 2000],
  "shop1.jpg": ["home/shop-1.webp", 900],
  "shop2.jpg": ["home/shop-2.webp", 900],
  "shop3.jpg": ["home/shop-3.webp", 900],
  "rb-logo.jpg": ["projects/refresh-bolivia.webp", 1280],
  "gooth.jpg": ["projects/gooth.webp", 1400],
  "lw.png": ["projects/language-workouts.webp", 1600],
  "photo.jpg": ["projects/photography.webp", 1400],
  "kodachrome.png": ["projects/kodachrome.webp", 1400],
  "contact.jpg": ["contact/skyline.webp", 1600],
};

const sizes = {};
for (const [name, [dest, width]] of Object.entries(misc)) {
  const file = path.join(out, dest);
  await mkdir(path.dirname(file), { recursive: true });
  const info = await sharp(path.join(src, "misc", name))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(file);
  sizes[dest] = [info.width, info.height];
}
await copyFile(path.join(src, "misc", "bmc_qr.png"), path.join(out, "contact/bmc-qr.png"));
console.log(sizes);

const galleryDir = path.join(src, "gallery");
await mkdir(path.join(out, "gallery/full"), { recursive: true });
await mkdir(path.join(out, "gallery/thumb"), { recursive: true });
const photos = [];
for (const f of (await readdir(galleryDir)).filter((f) => f.endsWith(".jpg")).sort()) {
  const id = path.basename(f, ".jpg");
  const input = sharp(path.join(galleryDir, f)).rotate();
  const full = await input
    .clone()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(out, "gallery/full", id + ".webp"));
  await input
    .clone()
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 74 })
    .toFile(path.join(out, "gallery/thumb", id + ".webp"));
  photos.push({ id, w: full.width, h: full.height });
}
await mkdir("src/data", { recursive: true });
await writeFile("src/data/gallery.json", JSON.stringify(photos) + "\n");
console.log(photos.length, "gallery photos");
