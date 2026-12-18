// Builds the small site icons (Google results, browser tabs, phone home screens)
// from the "S" of the real logo: red S on white with a navy ring.
// Run from the project folder:  node scripts/build-icons.js
const fs = require("fs");
const sharp = require("sharp");

const SIZE = 512;
const RED = "#e1232b";
const NAVY = "#2e3192";
const S_BOX = { left: 168, top: 156, width: 134, height: 168 }; // the "S" inside public/selmex-logo.png

async function letterS(height) {
  const { data, info } = await sharp("public/selmex-logo.png")
    .extract(S_BOX).flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const mask = Buffer.alloc(info.width * info.height);
  for (let i = 0; i < mask.length; i++) mask[i] = Math.max(0, Math.min(255, Math.round(((235 - data[i * 3 + 1]) * 255) / 200)));
  const width = Math.round((height * info.width) / info.height);
  const alpha = await sharp(mask, { raw: { width: info.width, height: info.height, channels: 1 } })
    .resize(width, height).blur(2.2).linear(3, -255).toColourspace("b-w").raw().toBuffer();
  return sharp({ create: { width, height, channels: 3, background: RED } })
    .joinChannel(alpha, { raw: { width, height, channels: 1 } }).png().toBuffer();
}

async function main() {
  const disc = `<svg width="${SIZE}" height="${SIZE}"><circle cx="256" cy="256" r="256" fill="${NAVY}"/><circle cx="256" cy="256" r="214" fill="#fff"/></svg>`;
  const icon = await sharp(Buffer.from(disc)).composite([{ input: await letterS(316), gravity: "center" }]).png().toBuffer();
  fs.writeFileSync("app/icon.png", icon);

  // iPhone icons must not be transparent
  const small = await sharp(icon).resize(164, 164).toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 3, background: "#fff" } })
    .composite([{ input: small, gravity: "center" }]).png().toFile("app/apple-icon.png");

  // favicon.ico: 48px first, Next.js reports the first size to browsers and Google
  const sizes = [48, 32, 16];
  const pngs = await Promise.all(sizes.map((s) => sharp(icon).resize(s, s).png().toBuffer()));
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
