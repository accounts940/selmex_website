/**
 * Team photos in one matching studio look:  node scripts/build-team-photos.js <folder with the originals>
 * Needs a photo on a plain light wall. Only the wall, the framing and the overall tone change; the person is never redrawn.
 * To add someone: add a line to PEOPLE (x = middle of the face, top = top of the hair, head = hair to chin, collar = left and right edge of the shirt collar, collarTop = where it starts if needed, in pixels of the original).
 */
const sharp = require("sharp"), path = require("path");
const PEOPLE = [
  { file: "75.webp", out: "shivanand-goand", x: 612, top: 76, head: 488, collar: [518, 743] },
  { file: "76.webp", out: "hanumant-singh", x: 628, top: 74, head: 470, collar: [523, 752] },
  { file: "77.webp", out: "pradeep-tiwari", x: 603, top: 92, head: 475, collar: [520, 734], collarTop: 529 },
  { file: "78.webp", out: "manjeet-singh", x: 628, top: 150, head: 478, collar: [515, 754] },
  { file: "80.webp", out: "vipin-yadav", x: 626, top: 100, head: 507, collar: [517, 732] },
];
const SIZE = 800, HEAD = 0.38, TOP = 0.14; // head height and space above it, as a part of the picture
const src = process.argv[2], dest = path.join(__dirname, "../public/team");
const clamp = (v, a = 0, b = 255) => (v < a ? a : v > b ? b : v);

(async () => {
  for (const p of PEOPLE) {
    const { data: d, info } = await sharp(path.join(src, p.file)).toColourspace("srgb").removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, H = info.height, N = W * H;
    // 1. the wall: start at the top and side edges, spread through light, colourless pixels
    const wall = new Uint8Array(N), q = new Int32Array(N);
    let a = 0, b = 0;
    const ref = [0, 1, 2].map((c) => { let s = 0; for (let x = 0; x < W; x++) s += d[(4 * W + x) * 3 + c]; return s / W; });
    const isWall = (i) => {
      // never enter the shirt: the area between the jacket lapels, below the chin
      if (i / W > (p.collarTop || p.top + p.head * 0.87) && i % W > p.collar[0] && i % W < p.collar[1]) return false;
      const r = d[i * 3] - ref[0], g = d[i * 3 + 1] - ref[1], bl = d[i * 3 + 2] - ref[2];
      return Math.max(Math.abs(r - g), Math.abs(g - bl), Math.abs(r - bl)) < 13 && r + g + bl > -105;
    };
    const push = (i) => { if (!wall[i] && isWall(i)) { wall[i] = 1; q[b++] = i; } };
    for (let x = 0; x < W; x++) push(x);
    for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
    while (a < b) { const i = q[a++], x = i % W; if (x) push(i - 1); if (x < W - 1) push(i + 1); if (i >= W) push(i - W); if (i < N - W) push(i + W); }
    const blur = async (m, s) => sharp(Buffer.from(m), { raw: { width: W, height: H, channels: 1 } }).blur(s).extractChannel(0).raw().toBuffer();
    const near = await blur(wall.map((v) => v * 255), 5), edge = await blur(wall.map((v) => v * 255), 1.1);
    // 2. put the person on the shared background, further back in the frame
    const side = Math.round(p.head / HEAD), ox = Math.round(side / 2 - p.x), oy = Math.round(side * TOP - p.top);
    const out = Buffer.alloc(side * side * 3);
    for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
      const u = x / side, v = y / side, o = (y * side + x) * 3;
      const glow = Math.exp(-((u - 0.5) ** 2 / 0.13 + (v - 0.36) ** 2 / 0.16)); // soft light behind the head
      const bg = [212 + 32 * glow - 9 * v, 216 + 29 * glow - 8 * v, 228 + 20 * glow - 5 * v];
      const sx = x - ox, sy = y - oy;
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) { for (let c = 0; c < 3; c++) out[o + c] = bg[c]; continue; }
      const i = sy * W + sx, e = edge[i] / 255, n = clamp((near[i] / 255) * 1.6, 0, 1);
      const px = [d[i * 3], d[i * 3 + 1], d[i * 3 + 2]], l = 0.3 * px[0] + 0.59 * px[1] + 0.11 * px[2];
      for (let c = 0; c < 3; c++) {
        // calmer colour and slightly softer contrast, the same for everyone
        let t = l + (px[c] - l) * 0.93; t = 7 + t * 0.965;
        const tinted = clamp(px[c] * (bg[c] / ref[c])); // hair edges keep their fine strands
        t = t * (1 - n) + tinted * n;
        out[o + c] = clamp(t * (1 - e) + bg[c] * e);
      }
    }
    // 3. size down, then a very light camera grain so skin and cloth do not look plastic
    const s = await sharp(out, { raw: { width: side, height: side, channels: 3 } }).resize(SIZE, SIZE, { kernel: "cubic" }).blur(0.45).raw().toBuffer();
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < s.length; i += 3) { const g = (rnd() + rnd() + rnd() - 1.5) * 5.5; for (let c = 0; c < 3; c++) s[i + c] = clamp(s[i + c] + g); }
    const f = path.join(dest, p.out + ".webp");
    const r = await sharp(s, { raw: { width: SIZE, height: SIZE, channels: 3 } }).webp({ quality: 84, effort: 6 }).toFile(f);
    console.log(p.out, side + "px frame, bottom gap", side - oy - H, Math.round(r.size / 1024) + " KB");
  }
})();
