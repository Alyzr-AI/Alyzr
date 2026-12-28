/* Film shots: a clay scene on a table, in front of a softly blurred room, with camera moves and cuts. Loaded by render.html. */
const ROOMS = { workshop: 0, town: 1, studio: 2, living: 3 };
const skies = { town: ["#f7b98a", "#ffe3bd"], night: ["#1b1c55", "#5356e4"] };
const roomCache = {};

/** A room is drawn once, larger than the picture, so the camera can move across it. */
async function room(name) {
  if (roomCache[name]) return roomCache[name];
  const w = 960, h = 640, out = makeCanvas(w, h), c = out.getContext("2d");
  const sky = skies[name];
  if (sky) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, sky[0]); g.addColorStop(0.8, sky[1]); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  if (name === "night") {
    c.fillStyle = "#fff6e0";
    for (let i = 0; i < 46; i++) { c.globalAlpha = 0.4 + 0.6 * ((i * 37) % 10) / 10; c.beginPath(); c.arc((i * 197) % w, (i * 131) % (h * 0.8), 2 + ((i * 7) % 5), 0, 7); c.fill(); }
    c.globalAlpha = 1; c.fillStyle = "#ffd27a"; c.beginPath(); c.arc(w * 0.76, h * 0.24, 62, 0, 7); c.fill();
  } else c.drawImage(await draw(20, w, h, { v: ROOMS[name], cam: [0, 0.08, 26, 17.33], aim: [0, 4], dist: 34 }), 0, 0);
  return (roomCache[name] = out);
}

/** One picture of a shot. `cam` is [yaw, pitch, width], `aim` the point it looks at. */
async function shoot(w, h, { layer, v = 0, bg = "workshop", cam, aim, dist = 24, blur, ...o }) {
  const out = makeCanvas(w, h), c = out.getContext("2d"), r = await room(bg);
  const zoom = Math.max(1.12, Math.min(2.6, 1.05 * Math.sqrt(11 / cam[2]) * 1.1)), rw = Math.max(w, h * 1.5) * zoom, rh = rw / 1.5;
  const x = (w - rw) / 2 + Math.max(-1, Math.min(1, cam[0] * 1.6 - aim[0] * 0.08)) * (rw - w) * 0.45, y = Math.min(0, Math.max(h - rh, (h - rh) * 0.45));
  c.filter = `blur(${((blur ?? Math.min(15, 3 + 34 / cam[2])) * w) / 960}px) saturate(1.05)`;
  c.drawImage(r, x - 12, y - 12, rw + 24, rh + 24); c.filter = "none";
  c.drawImage(await draw(layer, w, h, { v, film: layer === 13 ? 0 : 1, cam: [cam[0], cam[1], cam[2], (cam[2] * h) / w], aim, dist, ...o }), 0, 0);
  // Warm lamp light and a soft edge, like a small set lit by hand.
  c.globalCompositeOperation = "soft-light";
  let g = c.createRadialGradient(w * 0.32, h * 0.2, 0, w * 0.4, h * 0.4, w * 0.85); g.addColorStop(0, "rgba(255,214,150,.55)"); g.addColorStop(1, "rgba(40,20,60,.45)"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "multiply";
  g = c.createRadialGradient(w / 2, h * 0.48, w * 0.36, w / 2, h / 2, w * 0.74); g.addColorStop(0, "#fff"); g.addColorStop(1, "#b9a3a0"); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "source-over";
  return out;
}

/** Looks at several stills side by side. */
async function look(list, w = 480, h = 360) {
  document.body.replaceChildren(); document.body.style.cssText = "margin:0;background:#222;display:flex;flex-wrap:wrap;gap:4px";
  const t = performance.now(); window.looked = null;
  for (const s of list) document.body.append(await shoot(w, h, s));
  return (window.looked = Math.round(performance.now() - t));
}

/* Directing. One film is a wide shot that moves in, then a cut to a close-up. */
const N = 28, WIDE = 18; // pictures per loop, each held for two video frames
const mix = (a, b, k) => a + (b - a) * k, mixAll = (a, b, k) => a.map((x, i) => mix(x, b[i], k));
const MOUTH = [0.1, 0.7, 0.35, 0.9, 0.2, 0.6, 0.05, 0.8, 0.4, 0.15];
const say = (i) => MOUTH[i % MOUTH.length];
const down = -0.7;
/** The little movements everyone makes: breathing, a blink, a changing surface. */
const alive = (i, arms = [down, down], look = 0) => ({ seed: (i % 3) * 0.5, pose: [0.022 * Math.sin(i * 0.9), 0.03 * Math.sin(i * 0.45), 0, 0.02 * Math.sin(i * 0.7)], pose2: [arms[0], arms[1], i % 14 === 9 ? 1 : 0, look], face: [0, 0, 0, 0] });
const wag = (i, a, b) => (i % 4 < 2 ? a : b);
const jump = (i) => [{ pose: [0.17, 0, 0, -0.05], arms: [-1.05, -1.05] }, { pose: [-0.09, 0.03, 0.42, 0.08], arms: [0.3, 0.3] }, { pose: [-0.03, -0.03, 0.62, 0.16], arms: [0.95, 0.95] }, { pose: [0.13, 0, 0, -0.08], arms: [-0.3, -0.3] }][i % 4];
const hop = (i, look = 0) => { const j = jump(i); return { seed: (i % 3) * 0.5, pose: j.pose, pose2: [...j.arms, i % 4 === 2 ? 1 : 0, look], face: [0.5, 0.5, 0, 0] }; };

/** name: scene, room, wide camera from/to, close camera, acting. Cameras are [yaw, pitch, width, aim x, aim y]. */
const LOOPS = {
  launch: { layer: 17, v: 0, bg: "night", from: [0.2, 0.1, 11, 0, 2.7], to: [0.02, 0.12, 9.6, 0, 2.8], close: [-0.12, 0.06, 4.8, -1.7, 2.05], act: (i) => ({ ...alive(i, [down, wag(i, 1, 0.6)], 0.9), ...(i >= WIDE && hop(i, 0.9)), t: (i / N) * 2 }) },
  funding: { layer: 17, v: 1, bg: "living", from: [-0.12, 0.14, 11, 0, 2.5], to: [0.08, 0.14, 9.8, -0.2, 2.4], close: [0.1, 0.06, 5, -1.8, 2.1], act: (i) => ({ ...hop(i), t: i / N }) },
  product: { layer: 17, v: 2, bg: "studio", from: [0.3, 0.12, 10.4, 0.2, 2], to: [-0.05, 0.14, 9, 0.2, 2], close: [-0.1, 0.1, 4.4, 0.75, 1.9], act: (i) => ({ ...alive(i, [down, wag(i, 0.35, 0.1)], 0.8), t: i < WIDE ? i / N : (0.9 + (i - WIDE) * 0.022) % 1 }) },
  ugc: { layer: 17, v: 3, bg: "living", from: [0.16, 0.08, 9.4, 0.3, 2.3], to: [0.04, 0.08, 8.2, 0.3, 2.2], close: [0.12, 0.04, 4.3, -0.1, 2.3], act: (i) => ({ ...alive(i, [wag(i, 0.9, 0.5), 0.45], 0.5), face: [say(i), wag(i, 0.3, 0.8), 0.06, 0], t: i / N }) },
  ads: { layer: 11, bg: "studio", from: [0.34, 0.14, 10, 0.2, 2.2], to: [-0.12, 0.14, 8.8, 0.2, 2.3], close: [0.1, 0.05, 4.6, -1.6, 2.05], act: (i) => ({ ...hop(i, i < WIDE ? 0.5 : 0), t: (i / N) * 2 }) },
  clips: { layer: 17, v: 4, bg: "workshop", from: [0.22, 0.16, 10.6, 0, 1.9], to: [0, 0.16, 9, 0, 1.9], close: [0.2, 0.12, 5, 1.7, 1.7], act: (i) => ({ ...alive(i, [0.6, 0.6], 0.8), t: i / N }) },
  explainer: { layer: 17, v: 5, bg: "workshop", from: [0.14, 0.12, 11, -0.2, 2.6], to: [-0.02, 0.12, 10, -0.2, 2.6], close: [0.1, 0.05, 4.6, -2, 1.9], act: (i) => ({ ...alive(i, [down, wag(i, 0.7, 0.5)], i < WIDE ? 0.8 : 0.1), face: [say(i), 0.5, 0, 0], t: Math.min(0.99, i / WIDE) }) },
  motion: { layer: 17, v: 6, bg: "night", from: [0.12, 0.08, 10.4, 0, 2.7], to: [-0.08, 0.08, 9.4, 0, 2.7], close: [0.05, 0.04, 4.6, 0, 2], act: (i) => ({ ...alive(i, [wag(i, 1, 0.6), wag(i, 0.6, 1)], Math.sin(i * 0.5)), face: [i >= WIDE ? 0.5 : 0, 0.6, 0.05, 0], t: i / N }) },
  // A lump of clay becomes a character, then the whole crew turns up.
  clay: { layer: 12, bg: "studio", from: [-0.24, 0.12, 8, 0, 2.1], to: [-0.02, 0.1, 6.9, -0.1, 2.2], close: [0.06, 0.08, 11, 0, 2.2], act: (i) => (i < WIDE ? { ...(i < 11 ? alive(i) : hop(i)), morph: Math.min(1, i / 10) > 0.97 ? 1 : i / 10, k: 0.06 } : { layer: 21, v: 4, dist: 24, seed: (i % 3) * 0.5, t: (i - WIDE) / 9, face: [0.6, 0.5, 0, 0] }) },
  // A town full of characters, then the one who lives there says hello.
  town: { layer: 21, v: 3, bg: "town", from: [0.16, 0.1, 15, 0, 3.1], to: [-0.04, 0.1, 11.6, 0, 2.6], close: [0.08, 0.05, 5, 0, 2.6], act: (i) => (i < WIDE ? { seed: (i % 3) * 0.5, t: i / 9, face: [0.5, 0, 0, 0] } : { ...LOOPS.world.act(i), layer: 13, v: 0, bg: "night" }) },
  content: { layer: 10, bg: "living", from: [0.3, 0.14, 10.4, 0.1, 1.9], to: [0.02, 0.14, 9, 0.1, 1.8], close: [0.16, 0.05, 4, -1.7, 1.6], act: (i) => ({ ...alive(i, [wag(i, -0.3, 0.3), wag(i, 0.9, 0.3)], i < WIDE ? 0.8 : 0.3), face: [say(i), wag(i, 0.4, 0.8), 0, 0], t: i / N }) },
  claymation: { layer: 12, bg: "workshop", from: [0.2, 0.16, 9.6, 0.3, 1.7], to: [0, 0.14, 8, 0.1, 1.7], close: [0.08, 0.05, 4.4, -0.5, 2], act: (i) => { const m = Math.min(1, Math.max(0, (i - 2) / 9)); return { ...(i < 12 ? alive(i) : i < WIDE ? hop(i) : { ...alive(i, [down, wag(i, 1.1, 0.6)]), face: [say(i), 0.6, 0, 0] }), morph: m > 0.97 ? 1 : m, k: i < 2 || (i > 4 && i < 8) ? 0.6 : 0.06 }; } },
  world: { layer: 13, bg: "night", from: [0.08, 0.1, 13, 0, 0.9], to: [-0.05, 0.1, 10.6, 0, 1.3], close: [0.1, 0.05, 5, 0, 2.6], act: (i) => ({ seed: 0, t: (i / N) * 3, pose: [i % 4 === 0 ? 0.1 : 0, wag(i, 0.07, -0.07), i % 4 === 0 ? 0 : 0.14, 0], pose2: [wag(i, -0.2, -0.9), wag(i, -0.9, -0.2), i % 14 === 9 ? 1 : 0, 0.3], face: [i >= WIDE ? 0.4 : 0, 0.4, 0, 0] }) },
  social: { layer: 14, bg: "workshop", from: [-0.22, 0.12, 10.4, 0, 2], to: [0.04, 0.12, 9.4, 0, 2.1], close: [0.1, 0.06, 4.2, -2.4, 1.6], act: (i) => ({ ...alive(i, [down, wag(i, 0.85, 0.5)], 0.8), ...(i >= WIDE && hop(i, 0.4)), t: Math.min(0.99, 0.04 + i / WIDE) }) },
  "step-1": { layer: 15, v: 0, bg: "living", from: [0.2, 0.14, 8, 0.1, 1.7], to: [0.02, 0.12, 7, 0.2, 1.6], close: [0.1, 0.05, 3.8, -0.8, 1.6], act: (i) => ({ ...alive(i, [down, wag(i, 1, 0.6)], 0.8), face: [i >= WIDE ? say(i) : 0, 0.6, 0.05, 0], t: i / N }) },
  "step-2": { layer: 15, v: 1, bg: "studio", from: [-0.16, 0.14, 8, 0.2, 1.6], to: [0.06, 0.12, 7, 0.2, 1.5], close: [0.1, 0.1, 3.8, 1.4, 1.1], act: (i) => ({ ...alive(i, [wag(i, -0.2, 0.3), wag(i, 0.3, -0.2)], 0.7), t: ((i / N) * 4) % 1 }) },
  "step-3": { layer: 15, v: 2, bg: "town", from: [0.18, 0.12, 8, 0.2, 1.8], to: [0, 0.12, 7, 0.2, 1.8], close: [0.08, 0.05, 4.2, -0.9, 1.8], act: (i) => ({ ...hop(i, 0.3), t: i / N }) },
  talk: { layer: 15, v: 3, bg: "living", from: [0.12, 0.1, 9, 0, 2.3], to: [-0.06, 0.1, 8, 0, 2.3], close: [0.12, 0.05, 4.2, -0.9, 1.6], act: (i) => ({ ...alive(i, [down, i % 14 < 7 ? wag(i, 0.7, 0.3) : -0.5], 0.8), face: [say(i), 0.4, 0, 0], t: i >= WIDE ? 0.2 : (i / 9) % 1 }) },
  review: { layer: 15, v: 4, bg: "workshop", from: [0.2, 0.14, 8, 0.1, 1.7], to: [0, 0.12, 7, 0.2, 1.6], close: [0, 0.08, 4, 1.2, 1.4], act: (i) => ({ ...alive(i, [down, wag(i, 0.1, -0.1)], 1), face: [0, 0.5, 0.05, 0], t: (i / N) * 2 }) },
};
/** The settings of picture i of a film. */
function frameOf(s, i) {
  const wide = i < WIDE, k = wide ? i / (WIDE - 1) : (i - WIDE) / (N - WIDE - 1), e = k * k * (3 - 2 * k);
  const [yaw, pitch, width, x, y] = wide ? mixAll(s.from, s.to, e) : mixAll(s.close, [s.close[0] - 0.08, s.close[1], s.close[2] * 0.93, s.close[3], s.close[4]], k);
  return { layer: s.layer, v: s.v, bg: s.bg, cam: [yaw, pitch, width], aim: [x, y], dist: wide ? 24 : 15, ...s.act(i) };
}
async function filmLoop(name, w = 880, h = 660) {
  const pics = [];
  for (let i = 0; i < N; i++) { pics.push(await shoot(w, h, frameOf(LOOPS[name], i))); window.busy = `${name} ${i + 1}/${N}`; }
  const blob = await encode(w, h, N * 2, (ctx, i) => ctx.drawImage(pics[i >> 1], 0, 0), 1_250_000);
  return [await post(`loop-${name}.mp4`, blob), await save(pics[name === "claymation" ? 15 : name === "clay" ? 14 : 10], `loop-${name}.webp`, 0.8)];
}

/* ---------- The story film for "Our work" ---------- */
const STORY = [
  { say: "A brief lands on the table.", n: 18, shot: (i, k) => { const f = Math.max(0, Math.min(1, (11 - i) / 6)); return { layer: 21, v: 2, k: f, bg: "workshop", cam: [mix(0.16, 0.04, k), 0.12, mix(13, 11.4, k)], aim: [0, 2.1], ...(i < 12 ? { ...alive(i), pose2: [down, down, 1, 0] } : { seed: (i % 3) * 0.5, pose: i === 12 ? [0.15, 0, 0, -0.05] : i === 13 ? [-0.08, 0, 0.4, 0.1] : [0.02, 0, 0, 0], pose2: [0.2, 0.2, 0, 0.8], face: [0.6, 1, 0.12, 0] }) }; } },
  { say: "Someone wakes up.", n: 12, shot: (i, k) => ({ layer: 21, v: 2, k: 0, bg: "workshop", dist: 15, cam: [mix(0.14, 0.02, k), 0.05, mix(5.4, 4.8, k)], aim: [-1.1, 1.85], ...alive(i, [down, i > 5 ? wag(i, 1, 0.6) : down], i < 6 ? 0.9 : 0.1), face: i < 6 ? [0.7, 1, 0.12, 0] : [say(i), 0.5, 0, 0] }) },
  { say: "We talk it through.", n: 14, shot: (i, k) => ({ ...frameOf(LOOPS.talk, i), cam: [mix(0.14, -0.06, k), 0.1, mix(10.5, 9.6, k)], aim: [0, 2.5], dist: 24, t: (i / 7) % 1 }) },
  { say: "We build a tiny set.", n: 14, shot: (i, k) => ({ ...frameOf(LOOPS.product, i), cam: [mix(0.34, 0.02, k), 0.12, mix(11.6, 10.2, k)], aim: [0.2, 2.1], dist: 24, t: i / 28 }) },
  { say: "And action.", n: 10, shot: (i, k) => ({ layer: 12, bg: "studio", dist: 15, cam: [mix(-0.1, 0.06, k), 0.1, mix(7.4, 6.6, k)], aim: [1.2, 1.5], ...alive(i, [down, wag(i, 1, 0.6)], 0.7), face: [0.5, 0.6, 0, 0], k: i < 4 ? 0.6 : 0.03 }) },
  { say: "Then we cut it.", n: 14, shot: (i, k) => ({ ...frameOf(LOOPS.clips, i), cam: [mix(0.24, 0.04, k), 0.14, mix(11.6, 10, k)], aim: [0, 2.1], dist: 24, t: i / 14 }) },
  { say: "Soon, the whole town is watching.", n: 18, shot: (i, k) => ({ layer: 21, v: 3, bg: "town", cam: [mix(0.14, -0.02, k), 0.1, mix(12, 15, k)], aim: [0, mix(2.6, 3.1, k)], dist: 24, seed: (i % 3) * 0.5, t: i / 9, face: [0.5, 0, 0, 0] }) },
  { say: "Your story, made in clay.", end: true, n: 18, shot: (i, k) => ({ layer: 21, v: 4, bg: "studio", cam: [mix(-0.08, 0.06, k), 0.08, mix(12.4, 11.2, k)], aim: [0, 2.2], dist: 24, seed: (i % 3) * 0.5, t: i / 9, face: [0.6, 0.5, 0, 0] }) },
];
function caption(c, w, h, text, size = 42, up = 46) {
  c.font = `600 ${size}px Manrope`; c.letterSpacing = "-1px"; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.shadowColor = "rgba(20,8,0,.75)"; c.shadowBlur = 16; c.fillStyle = "#fff"; c.fillText(text, w / 2, h - up); c.fillText(text, w / 2, h - up); c.shadowBlur = 0;
}
/** `tall` is the 4:5 cut for phones: closer cameras, and words that stay readable on a small screen. */
async function filmStory(tall = false) {
  const [w, h] = tall ? [720, 900] : [1280, 720], name = tall ? "film-story-tall" : "film-story";
  await loadFont();
  const pics = [];
  for (const [n, s] of STORY.entries()) for (let i = 0; i < s.n; i++) { const o = s.shot(i, i / (s.n - 1)); if (tall) o.cam = [o.cam[0], o.cam[1], o.cam[2] * 0.8]; const p = await shoot(w, h, o); const c = p.getContext("2d"); caption(c, w, h, s.say, ...(tall ? [40, 132] : [])); if (s.end) mark(c, w / 2 - 38, 64, 76); pics.push(p); window.busy = `story ${n + 1}/${STORY.length} ${i + 1}/${s.n}`; }
  const blob = await encode(w, h, pics.length * 2, (ctx, i) => ctx.drawImage(pics[i >> 1], 0, 0), 1_500_000);
  return [await post(`${name}.mp4`, blob), await save(pics[pics.length - 30], `${name}.webp`, 0.85)];
}
/** Shoots the films by name, or all of them. Progress is in window.busy and window.shotLog. */
async function renderLoops(names = Object.keys(LOOPS)) {
  window.shotLog = []; const t = performance.now();
  for (const n of names) window.shotLog.push(...(n === "story" || n === "story-tall" ? await filmStory(n === "story-tall") : await filmLoop(n)), Math.round((performance.now() - t) / 1000) + " s");
  await fetch("/note", { method: "POST", body: window.shotLog.join(" · ") }); window.busy = "done";
}
Object.assign(globalThis, { shoot, look, room, renderLoops, LOOPS, STORY, frameOf });
