/* Alyzr's own short clay films, drawn frame by frame and written as H.264 MP4 in the browser. Loaded by render.html. */
const FPS = 12; // every pose is held for two frames, like stop-motion shot "on twos"

/** Smallest MP4 that every browser plays: one video track, index first so it starts at once. */
function mp4({ samples, avcC, w, h }) {
  const u32 = (...n) => n.flatMap((x) => [(x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255]);
  const u16 = (...n) => n.flatMap((x) => [(x >> 8) & 255, x & 255]);
  const text = (s) => [...s].map((c) => c.charCodeAt(0));
  const join = (parts) => {
    const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  };
  const box = (type, ...parts) => { const b = join(parts); return join([u32(b.length + 8), text(type), b]); };
  const scale = FPS * 1000, tick = 1000, length = samples.length * tick;
  const matrix = u32(65536, 0, 0, 0, 65536, 0, 0, 0, 0x40000000);
  const keys = samples.flatMap((s, i) => (s.key ? [i + 1] : []));
  const ftyp = box("ftyp", text("isom"), u32(512), text("isomiso2avc1mp41"));
  const moov = (offset) => box("moov",
    box("mvhd", u32(0, 0, 0, scale, length, 65536), u16(256, 0), u32(0, 0), matrix, u32(0, 0, 0, 0, 0, 0, 2)),
    box("trak",
      box("tkhd", u32(3, 0, 0, 1, 0, length, 0, 0), u16(0, 0, 0, 0), matrix, u32(w * 65536, h * 65536)),
      box("mdia",
        box("mdhd", u32(0, 0, 0, scale, length), u16(0x55c4, 0)),
        box("hdlr", u32(0, 0), text("vide"), u32(0, 0, 0), text("video\0")),
        box("minf",
          box("vmhd", u32(1), u16(0, 0, 0, 0)),
          box("dinf", box("dref", u32(0, 1), box("url ", u32(1)))),
          box("stbl",
            box("stsd", u32(0, 1), box("avc1", u32(0), u16(0, 1), u32(0, 0, 0, 0), u16(w, h), u32(0x480000, 0x480000, 0), u16(1), new Uint8Array(32), u16(24, 65535), box("avcC", avcC))),
            box("stts", u32(0, 1, samples.length, tick)),
            box("stss", u32(0, keys.length, ...keys)),
            box("stsc", u32(0, 1, 1, samples.length, 1)),
            box("stsz", u32(0, 0, samples.length, ...samples.map((s) => s.data.length))),
            box("stco", u32(0, 1, offset)))))));
  const offset = ftyp.length + moov(0).length + 8;
  return new Blob([ftyp, moov(offset), box("mdat", ...samples.map((s) => s.data))], { type: "video/mp4" });
}

/** Encodes `count` frames; paint(ctx, i) draws frame i. */
async function encode(w, h, count, paint, bitrate) {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h }), ctx = canvas.getContext("2d");
  const samples = []; let avcC, failed;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => {
      const data = new Uint8Array(chunk.byteLength); chunk.copyTo(data);
      samples.push({ data, key: chunk.type === "key" });
      if (meta?.decoderConfig?.description) avcC ??= new Uint8Array(meta.decoderConfig.description.slice(0));
    },
    error: (e) => { failed = e; },
  });
  encoder.configure({ codec: "avc1.640028", width: w, height: h, bitrate, framerate: FPS, latencyMode: "quality", avc: { format: "avc" } });
  for (let i = 0; i < count; i++) {
    paint(ctx, i);
    const frame = new VideoFrame(canvas, { timestamp: (i * 1e6) / FPS, duration: 1e6 / FPS });
    encoder.encode(frame, { keyFrame: i % 48 === 0 }); frame.close();
    while (encoder.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
  }
  await encoder.flush();
  if (failed) throw failed;
  return mp4({ samples, avcC, w, h });
}

const post = async (name, blob) => { await fetch(`/save/${name}`, { method: "POST", body: blob }); return `${name} ${Math.round(blob.size / 1024)} KB`; };
const makeCanvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });
const loadFont = () => Promise.all([600, 700].map((n) => document.fonts.load(`${n} 60px Manrope`)));

/** Words appear one after another, each with a small settle. */
function words(ctx, text, x, y, size, step, colour = "#14141a", align = "center") {
  ctx.font = `600 ${size}px Manrope`; ctx.letterSpacing = `${-size * 0.04}px`; ctx.fillStyle = colour; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left";
  const parts = text.split(" "), gap = ctx.measureText(" ").width, widths = parts.map((p) => ctx.measureText(p).width);
  let at = x - (align === "center" ? (widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2 : 0);
  parts.forEach((p, i) => { const k = step - i; if (k >= 0) ctx.fillText(p, at, y + (k === 0 ? size * 0.14 : 0)); at += widths[i] + gap; });
}
function mark(ctx, x, y, s) {
  const k = s / 220; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [c, o] of [["#FFB020", 0], ["#6366F1", 65]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(o, o, 155, 155, 45); ctx.fill(); }
  ctx.fillStyle = "#fff"; ctx.fill(new Path2D("M110 65H155V110A45 45 0 0 1 110 155H65V110A45 45 0 0 1 110 65Z")); ctx.restore();
}

/** 16:9. The logo's blocks land, a lump of clay follows, and it comes alive. */
async function filmWorld() {
  await loadFont();
  const w = 1280, h = 720, rect = [0.13, 0, 0.74, 1], at = (r) => [((r[0] - rect[0]) / rect[2]) * w, (1 - r[1] - r[3]) * h, (r[2] / rect[2]) * w, r[3] * h];
  const far = await draw(0, w, h, { rect }), near = await draw(2, w, h, { rect });
  const drops = [[12, 0, 12, 0], [7, 0, 12, 0], [2.6, -0.06, 12, 0], [0, 0.17, 12, 0], [0, -0.04, 12, 0], [0, 0, 12, 0], [0, 0, 7, 0], [0, 0, 2.6, -0.06], [0, 0, 0.02, 0.17], [0, 0, 0.02, -0.04], [0, 0, 0, 0]];
  const blocks = []; for (const drop of drops) blocks.push(await draw(1, w, h, { rect, drop }));
  const [mx, my, mw, mh] = at(MASCOT_RECT), who = [];
  const make = async (o) => { who.push(await draw(3, Math.round(mw), Math.round(mh), { rect: MASCOT_RECT, ...o })); return who.length - 1; };
  const lump = [];
  for (const o of [{ morph: 0, pose: [-0.05, 0, 2.6, 0] }, { morph: 0, pose: [0, 0, 1.1, 0] }, { morph: 0 }, { morph: 0.25 }, { morph: 0.5 }, { morph: 0.72 }, { morph: 0.88 }]) lump.push(await make(o));
  const p = []; for (const o of POSES) p.push(await make(o));
  const steps = [];
  const add = (b, m, n = 1) => { for (let i = 0; i < n; i++) steps.push([b, m]); };
  add(0, -1, 3); [1, 2, 3, 4, 5].forEach((b) => add(b, -1)); [6, 7, 8, 9, 10].forEach((b) => add(b, -1)); add(10, -1, 2);
  lump.slice(0, 3).forEach((m) => add(10, m)); add(10, lump[2]); lump.slice(3).forEach((m) => add(10, m)); add(10, p[0], 2);
  [8, 9, 10, 10, 9, 11, 0, 1, 3, 6, 7, 6, 7, 6, 0, 1, 2, 1, 0, 1, 2, 1, 3, 0, 1, 2, 1, 0].forEach((m) => add(10, p[m]));
  const paint = (ctx, i) => {
    const s = Math.floor(i / 2), [b, m] = steps[s];
    const sky = ctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0.1, "#fbfbf9"); sky.addColorStop(0.8, "#fdf0d6"); ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(far, 0, 0); ctx.drawImage(blocks[b], 0, 0); if (m >= 0) ctx.drawImage(who[m], mx, my, mw, mh); ctx.drawImage(near, 0, 0);
    if (s < 17) words(ctx, "It starts with a shape.", w / 2, 108, 62, s - 1); else if (s < 36) words(ctx, "Then it comes alive.", w / 2, 108, 62, s - 17); else words(ctx, "Your brand, in clay.", w / 2, 108, 62, s - 36);
  };
  const blob = await encode(w, h, steps.length * 2, paint, 2_200_000);
  const poster = makeCanvas(w, h); paint(poster.getContext("2d"), 45 * 2);
  return [await post("film-world.mp4", blob), await save(poster, "film-world.webp", 0.85)];
}

/** 9:16. Four characters, each made from the same lump of clay. */
async function filmCharacters() {
  await loadFont();
  const w = 540, h = 960, looks = [[1, "#fde3b0"], [0, "#dcdcfb"], [2, "#ffb020"], [3, "#f6eddc"]], reel = [];
  for (const [who, bg] of looks) {
    const f = {}; const make = async (k, o) => { f[k] = await draw(3, w, 450, { rect: MASCOT_RECT, who, ...o }); };
    for (const m of [0, 0.4, 0.75]) await make(`m${m}`, { morph: m });
    for (const n of [0, 6, 7, 8, 9, 10, 11]) await make(n, POSES[n]);
    for (const k of ["m0", "m0.4", "m0.75", 0, 8, 9, 10, 9, 11, 0, 6, 7, 6, 7, 0, 8]) reel.push([f[k], bg]);
  }
  const paint = (ctx, i) => {
    const s = Math.floor(i / 2), [f, bg] = reel[s];
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    words(ctx, "Every brand", w / 2, 178, 68, s); words(ctx, "needs a character.", w / 2, 252, 58, s - 2);
    ctx.save(); ctx.translate(w / 2, 0); ctx.scale(1.25, 1.25); ctx.drawImage(f, -w / 2, 268); ctx.restore();
    mark(ctx, w / 2 - 24, h - 82, 48);
  };
  const blob = await encode(w, h, reel.length * 2, paint, 1_100_000);
  const poster = makeCanvas(w, h); paint(poster.getContext("2d"), 26 * 2);
  return [await post("film-characters.mp4", blob), await save(poster, "film-characters.webp", 0.85)];
}

/** 9:16. A clay phone, a megaphone and a play button. */
async function filmAd() {
  await loadFont();
  const w = 540, h = 960, n = 24, f = [], s = SETS.ads;
  for (let i = 0; i < n; i++) f.push(await draw(11, 640, 512, { cam: [0.1 + 0.42 * Math.sin((i / n) * Math.PI * 2), 0.3, 10, 8], aim: s.aim, t: (i % 12) / 12, seed: (i % 3) * 0.5 }));
  const paint = (ctx, i) => {
    const k = Math.floor(i / 2);
    ctx.fillStyle = "#6366f1"; ctx.fillRect(0, 0, w, h);
    if (k < 14) { words(ctx, "Your next ad?", w / 2, 176, 70, k, "#fff"); } else { words(ctx, "Make it", w / 2, 176, 70, k - 14, "#fff"); words(ctx, "out of clay.", w / 2, 252, 70, k - 16, "#ffd27a"); }
    ctx.drawImage(f[k % n], -50, 330);
    mark(ctx, w / 2 - 24, h - 82, 48);
  };
  const blob = await encode(w, h, 34 * 2, paint, 1_200_000);
  const poster = makeCanvas(w, h); paint(poster.getContext("2d"), 24 * 2);
  return [await post("film-ad.mp4", blob), await save(poster, "film-ad.webp", 0.85)];
}

// Used by render.html and shots.js.
Object.assign(globalThis, { filmWorld, filmCharacters, filmAd });
