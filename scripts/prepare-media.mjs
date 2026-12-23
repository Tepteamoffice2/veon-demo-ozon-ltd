// Prepares client media for the site: copies or crops originals from ../content/media into src/assets.
// Run once after the media folder changes: node scripts/prepare-media.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve(process.cwd(), "../content/media");
const OUT = path.resolve(process.cwd(), "src/assets");
const houses = JSON.parse(fs.readFileSync("src/data/houses.json", "utf8"));

// [source, output, crop in source pixels or null, max width]
const jobs = houses.map((h) => [`houses/${h.slug}.jpg`, `houses/${h.slug}.jpg`, null]);
// Soft rectangle around the frame of villa-klen: enlarge the picture by 10 % and keep the centre.
jobs.find((j) => j[0].includes("villa-klen"))[2] = { left: 47, top: 20, width: 931, height: 524 };
jobs.push(
  ["town/nebokray-full.jpg", "town/nebokray.jpg", null],
  ["town/basejn-novyj.jpg", "town/pool.jpg", null],
  ["town/dytyachyj-majdanchyk.jpg", "town/playground.jpg", { left: 650, top: 0, width: 804, height: 1072 }],
  // The left 72 %: canopy and guard post only.
  ["town/punkt-ohorony-ta-komercziyi-.jpg", "town/gate-render.jpg", { left: 0, top: 0, width: 1382, height: 1072 }],
  // Same gate, photographed: the lower part of the ground is cropped, traces of construction stay.
  ["build/IMG_5620.jpg", "build/gate-photo.jpg", { left: 0, top: 30, width: 1920, height: 1072 }],
  ["build/IMG_5713.jpg", "build/alley.jpg", { left: 0, top: 330, width: 1920, height: 823 }],
  ["build/IMG_5660.jpg", "build/street.jpg", { left: 60, top: 0, width: 1707, height: 1280 }],
  ["build/IMG_5645.jpg", "build/house-ready.jpg", null],
  ["build/IMG_5626.jpg", "build/house-gable.jpg", { left: 440, top: 0, width: 1018, height: 1232 }],
  ["build/IMG_5648.jpg", "build/houses-row.jpg", null],
  ["build/IMG_5704.jpg", "build/house-progress.jpg", null],
  ["build/IMG_5670.jpg", "build/overview.jpg", null],
);

for (const [from, to, crop] of jobs) {
  const file = path.join(OUT, to);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!crop) fs.copyFileSync(path.join(SRC, from), file);
  else await sharp(path.join(SRC, from)).extract(crop).jpeg({ quality: 94, chromaSubsampling: "4:4:4" }).toFile(file);
}
console.log(`${jobs.length} images in src/assets`);
