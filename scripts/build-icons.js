// Builds the small site icons (Google results, browser tabs, phone home screens):
// the full SELMEX logo on a round white disc with transparent corners.
// Run from the project folder:  node scripts/build-icons.js
const fs = require("fs");
const sharp = require("sharp");

const disc = (s) => Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}" fill="#fff"/></svg>`);

// each size is drawn straight from the original logo, so small sizes stay sharp
async function roundIcon(size) {
  const logo = await sharp("public/selmex-logo.png")
    .resize({ width: Math.round(size * 0.95), kernel: "lanczos3" })
    .sharpen({ sigma: size <= 96 ? 0.6 : 0.3 })
    .png().toBuffer();
  const flat = await sharp(disc(size)).composite([{ input: logo, gravity: "center" }]).png().toBuffer();
  return sharp(flat).composite([{ input: disc(size), blend: "dest-in" }]).png().toBuffer();
}

async function main() {
  fs.writeFileSync("app/icon.png", await roundIcon(512));
  // iPhone icons must not be transparent; iOS rounds the corners itself
  fs.writeFileSync("app/apple-icon.png", await sharp(await roundIcon(180)).flatten({ background: "#fff" }).png().toBuffer());

  // favicon.ico: largest first (Next.js reports the first size); multiples of 48 suit Google
  const sizes = [192, 96, 48, 32, 16];
  const pngs = await Promise.all(sizes.map(roundIcon));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((s, i) => {
    const e = 6 + 16 * i;
    head[e] = s;
    head[e + 1] = s;
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(pngs[i].length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  fs.writeFileSync("app/favicon.ico", Buffer.concat([head, ...pngs]));
}

main();
