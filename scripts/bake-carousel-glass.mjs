// Bakes the frosted strip of the home portfolio cards (components/axium/portafolio-carrusel.tsx).
//
//   node scripts/bake-carousel-glass.mjs
//
// The strip used to be two live copies of each cover with filter: blur() and a gradient mask. Chrome
// handled it, but Safari froze up to 246 ms when the carousel came into view (measured 2026-12-23, WebKit).
// Here the same two blurs and masks are drawn once into a small transparent WebP. The file is named after
// the cover, so a new cover without its strip shows no glass instead of the glass of the old one: run this
// script after changing a cover of src/data/home-carousel.json.
import { mkdir, readFile, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = "public/images/inicio/carrusel-vidrio";
const SIZE = 480; // px of the square card the strip is drawn for (the card shows it at up to 600)
const STRIP = 0.34; // bottom part of the card the strip covers
// blur radius at SIZE, and where its mask starts and ends (fractions of the card height)
const LAYERS = [
  { blur: 6, from: 0.68, to: 0.84 },
  { blur: 11, from: 0.8, to: 0.95 },
];

const cards = JSON.parse(await readFile("src/data/home-carousel.json", "utf8"));
await mkdir(OUT, { recursive: true });
const written = new Set();

for (const { slug, image, position } of cards) {
  const base = JSON.parse(
    await readFile(`src/data/cases/${slug}.json`, "utf8")
  );
  const cover = image ?? base.image;
  const file = `public${cover}`;
  const { width: w, height: h } = await sharp(file).metadata();
  const side = Math.min(w, h);
  const [px, py] = (position ?? "50% 50%")
    .split(" ")
    .map((v) => Number.parseFloat(v) / 100);
  const square = await sharp(file)
    .extract({
      left: Math.round((w - side) * px),
      top: Math.round((h - side) * py),
      width: side,
      height: side,
    })
    .resize(SIZE, SIZE)
    .removeAlpha()
    .toBuffer();

  const top = Math.round(SIZE * (1 - STRIP));
  const rows = SIZE - top;
  const layers = await Promise.all(
    LAYERS.map(({ blur }) =>
      sharp(square)
        .blur(blur)
        .extract({ left: 0, top, width: SIZE, height: rows })
        .raw()
        .toBuffer()
    )
  );
  const out = Buffer.alloc(SIZE * rows * 4);
  for (let y = 0; y < rows; y++) {
    const at = (top + y) / SIZE;
    const [a1, a2] = LAYERS.map(({ from, to }) =>
      Math.min(1, Math.max(0, (at - from) / (to - from)))
    );
    // the second blur over the first one, as the two stacked copies did
    const alpha = a2 + a1 * (1 - a2);
    for (let x = 0; x < SIZE; x++) {
      const i = y * SIZE + x;
      for (let c = 0; c < 3; c++) {
        const mixed =
          layers[1][i * 3 + c] * a2 + layers[0][i * 3 + c] * a1 * (1 - a2);
        out[i * 4 + c] = alpha ? Math.round(mixed / alpha) : 0;
      }
      out[i * 4 + 3] = Math.round(alpha * 255);
    }
  }
  const name = `${path.parse(cover).name}.webp`;
  await sharp(out, { raw: { width: SIZE, height: rows, channels: 4 } })
    .webp({ quality: 82, alphaQuality: 100 })
    .toFile(path.join(OUT, name));
  written.add(name);
  console.log(name, (await stat(path.join(OUT, name))).size, "bytes");
}

for (const name of await readdir(OUT))
  if (!written.has(name)) await rm(path.join(OUT, name));
