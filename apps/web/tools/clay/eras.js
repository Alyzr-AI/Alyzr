/* One ad for each era, all starring our own characters and drawn from scratch. Saved as era-*.webp. Load with a script tag after render.html. */
const EW = 960, EH = 1200;
const eraFonts = async () => {
  const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=EB+Garamond:wght@400;500&family=Manrope:wght@500;600;700;800&family=Permanent+Marker&display=swap" });
  document.head.append(link); await new Promise((r) => (link.onload = r));
  await Promise.all(["60px 'Abril Fatface'", "60px Anton", "30px 'EB Garamond'", "500 30px Manrope", "600 30px Manrope", "700 30px Manrope", "800 30px Manrope", "60px 'Permanent Marker'"].map((f) => document.fonts.load(f)));
};
const type = (c, font, text, x, y, colour, { spacing = 0, align = "left", stroke, line = 0 } = {}) => { c.font = font; c.letterSpacing = `${spacing}px`; c.textAlign = align; c.textBaseline = "alphabetic"; if (stroke) { c.strokeStyle = stroke; c.lineWidth = line; c.lineJoin = "round"; c.strokeText(text, x, y); } c.fillStyle = colour; c.fillText(text, x, y); };
const lines = (c, text, width) => { const out = [""]; for (const w of text.split(" ")) { const t = (out.at(-1) + " " + w).trim(); if (c.measureText(t).width > width) out.push(w); else out[out.length - 1] = t; } return out; };
const rr = (c, x, y, w, h, r, fill, stroke, lw = 1) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const grad = (c, x0, y0, x1, y1, ...stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
/** Paper grain and small specks. */
function grain(c, amount) {
  const n = makeCanvas(640, 800), x = n.getContext("2d"), d = x.createImageData(640, 800);
  for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  x.putImageData(d, 0, 0); c.save(); c.globalAlpha = amount; c.globalCompositeOperation = "overlay"; c.drawImage(n, 0, 0, EW, EH); c.restore();
}
/** A character alone, cut out like a sticker. */
async function cutout(who, pose, size) { return draw(3, size, Math.round(size * (5 / 6)), { rect: MASCOT_RECT, who, drop: [1, 0, 0, 0], ...POSES[pose], face: [0.8, 0.6, 0, 0] }); }
const heartPath = (c, x, y, s) => { c.beginPath(); c.moveTo(x, y + s * 0.9); c.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s * 0.9, x, y - s * 0.25); c.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.3, y, x, y + s * 0.9); c.closePath(); };
const poly = (c, x, y, n, a, b, turn = 0) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? b : a, t = turn + (i * Math.PI) / n; c.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); } c.closePath(); };

const ERAS = {
  /* A quiet magazine page: one photo, one line, small print. */
  async "1980s"(c) {
    c.fillStyle = "#f1e4c8"; c.fillRect(0, 0, EW, EH);
    const p = await shoot(EW - 96, 740, { layer: 21, v: 0, bg: "living", cam: [0.16, 0.12, 8.6], aim: [0, 2.35], seed: 0.5, pose: [0, 0.04, 0, 0.05], pose2: [0.3, 1, 0, 0], face: [0.5, 0.6, 0.05, 0] });
    c.filter = "sepia(.32) contrast(1.06) saturate(.92)"; c.drawImage(p, 48, 48); c.filter = "none";
    type(c, "88px 'Abril Fatface'", "Don't touch that dial.", EW / 2, 896, "#2a1a10", { align: "center", spacing: -2 });
    c.font = "25px 'EB Garamond'"; c.letterSpacing = "0px";
    const body = ["Most ads are over in thirty seconds. This one climbed out of the set, sat down on the rug and asked what's for dinner.", "That is the thing about a good character. You turn off the television, and it stays in the room with you.", "By morning the children know its name. By the weekend, so does everyone on your street."];
    body.forEach((t, i) => lines(c, t, 268).forEach((l, n) => { c.fillStyle = "#3b2a1c"; c.textAlign = "left"; c.fillText(l, 48 + i * 298, 962 + n * 30); }));
    mark(c, EW / 2 - 74, 1126, 34); type(c, "700 32px Manrope", "Alyzr", EW / 2 - 28, 1154, "#2a1a10", { spacing: -1 });
    grain(c, 0.14);
    // A soft fold down the middle and yellowed edges.
    c.globalCompositeOperation = "multiply"; c.fillStyle = grad(c, EW / 2 - 40, 0, EW / 2 + 40, 0, "#fff", "#eadfca", "#fff"); c.fillRect(EW / 2 - 40, 0, 80, EH);
    const v = c.createRadialGradient(EW / 2, EH / 2, 400, EW / 2, EH / 2, 820); v.addColorStop(0, "#fff"); v.addColorStop(1, "#dcc394"); c.fillStyle = v; c.fillRect(0, 0, EW, EH);
  },
  /* A loud poster: rays, dots, a sticker and one huge word. */
  async "1990s"(c) {
    c.fillStyle = "#ffd400"; c.fillRect(0, 0, EW, EH);
    c.fillStyle = "#ff5a1f"; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; c.beginPath(); c.moveTo(EW / 2, 660); c.lineTo(EW / 2 + Math.cos(a) * 1300, 660 + Math.sin(a) * 1300); c.lineTo(EW / 2 + Math.cos(a + 0.17) * 1300, 660 + Math.sin(a + 0.17) * 1300); c.fill(); }
    c.fillStyle = "#3b2fd6"; for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const X = x * 30 + (y % 2) * 15, Y = EH - y * 26, r = Math.max(0, 13 - y * 0.42 - Math.abs(X - EW / 2) * 0.004); if (r > 0.6) { c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); } }
    c.save(); c.translate(EW / 2, 400); c.rotate(-0.07); c.scale(1.02, 1.32);
    type(c, "400px Anton", "LOUD", 14, 78, "#14141a", { align: "center" }); type(c, "400px Anton", "LOUD", 0, 62, "#fff", { align: "center", stroke: "#14141a", line: 18 }); c.restore();
    const m = await cutout(3, 9, 1180), s = makeCanvas(m.width, m.height), x = s.getContext("2d");
    for (let i = 0; i < 32; i++) x.drawImage(m, Math.cos(i / 5.1) * 15, Math.sin(i / 5.1) * 15); x.globalCompositeOperation = "source-in"; x.fillStyle = "#fff"; x.fillRect(0, 0, s.width, s.height);
    c.save(); c.translate(EW / 2 + 10, 742); c.rotate(0.1); c.shadowColor = "rgba(20,20,26,.5)"; c.shadowOffsetX = 14; c.shadowOffsetY = 18; c.drawImage(s, -590, -500); c.shadowColor = "transparent"; c.drawImage(m, -590, -500); c.restore();
    c.save(); c.translate(798, 706); c.rotate(0.22); poly(c, 8, 10, 16, 132, 104); c.fillStyle = "#14141a"; c.fill(); poly(c, 0, 0, 16, 132, 104); c.fillStyle = "#ff2e88"; c.fill(); type(c, "74px Anton", "NEW!", 0, 28, "#fff", { align: "center" }); c.restore();
    c.save(); c.translate(EW / 2, 1066); c.rotate(-0.035); c.fillStyle = "#14141a"; c.fillRect(-560, -66, 1120, 118); type(c, "78px Anton", "SEE IT! HEAR IT! WANT IT!", 0, 24, "#ffd400", { align: "center", spacing: 2 }); c.restore();
    rr(c, EW / 2 - 92, 1132, 184, 56, 28, "#fff"); mark(c, EW / 2 - 68, 1142, 36); type(c, "800 32px Manrope", "Alyzr", EW / 2 - 20, 1171, "#14141a", { spacing: -1 });
    grain(c, 0.1);
  },
  /* An early web page: a search, a few plain links and a pop-up. */
  async "2000s"(c) {
    const ui = "Tahoma, Verdana, 'DejaVu Sans', sans-serif";
    c.fillStyle = grad(c, 0, 0, 0, EH, "#3f8be0", "#a9d2f7", "#cfe8fb"); c.fillRect(0, 0, EW, EH);
    c.fillStyle = grad(c, 0, 900, 0, EH, "#8cc63e", "#4e9a1d"); c.beginPath(); c.ellipse(260, 1240, 900, 300, -0.08, 0, 7); c.fill();
    const win = (x, y, w, h, title) => { c.shadowColor = "rgba(0,20,60,.4)"; c.shadowBlur = 26; c.shadowOffsetY = 10; rr(c, x, y, w, h, [14, 14, 4, 4], "#1c5fd0"); c.shadowColor = "transparent"; c.shadowOffsetY = 0; rr(c, x, y, w, 54, [14, 14, 0, 0], grad(c, 0, y, 0, y + 54, "#5fa2f5", "#1f62d6", "#2f7bea")); type(c, `700 23px ${ui}`, title, x + 20, y + 36, "#fff"); rr(c, x + w - 46, y + 11, 33, 33, 6, grad(c, 0, y, 0, y + 48, "#f0896b", "#c8351a"), "#fff", 2); type(c, `700 24px ${ui}`, "×", x + w - 30, y + 36, "#fff", { align: "center" }); c.fillStyle = "#fff"; c.fillRect(x + 6, y + 54, w - 12, h - 60); };
    const gloss = (x, y, w, h, a, b, text) => { rr(c, x, y, w, h, h / 2, grad(c, 0, y, 0, y + h, a, b), "rgba(0,0,0,.25)", 2); rr(c, x + 8, y + 4, w - 16, h * 0.42, h * 0.2, "rgba(255,255,255,.45)"); type(c, `700 ${h * 0.42}px ${ui}`, text, x + w / 2, y + h * 0.66, "#fff", { align: "center" }); };
    win(44, 60, 872, 850, "Search results - Web Browser");
    c.fillStyle = "#ece9d8"; c.fillRect(50, 114, 860, 54); rr(c, 150, 123, 740, 36, 2, "#fff", "#7f9db9", 2); type(c, `22px ${ui}`, "Address", 60, 149, "#222"); type(c, `22px ${ui}`, "http://www.alyzr.tech", 164, 149, "#222");
    mark(c, 84, 200, 56); type(c, "800 58px Manrope", "Alyzr", 156, 247, "#1d3fbf", { spacing: -2 });
    rr(c, 84, 288, 590, 58, 3, "#fff", "#7f9db9", 3); type(c, `27px ${ui}`, "ads people remember", 102, 327, "#111"); { const end = 104 + c.measureText("ads people remember").width; c.fillStyle = "#111"; c.fillRect(end, 302, 2, 30); } gloss(692, 290, 180, 54, "#ffc34d", "#e98a00", "Search");
    c.fillStyle = "#fff8dc"; c.fillRect(84, 376, 788, 138); type(c, `18px ${ui}`, "Sponsored link", 98, 402, "#8a8566"); type(c, `700 30px ${ui}`, "A Character for Your Brand", 98, 442, "#1a0dc4"); c.fillStyle = "#1a0dc4"; { c.font = `700 30px ${ui}`; c.fillRect(98, 449, c.measureText("A Character for Your Brand").width, 2); } type(c, `22px ${ui}`, "Friendly. Made of clay. Never forgets to smile.", 98, 480, "#222"); type(c, `21px ${ui}`, "www.alyzr.tech", 98, 505, "#0a7a2c");
    [["How to make people like your ad", "Start with someone worth liking. Then tell a story."], ["What is claymation? (with pictures)", "Move it a little. Take a photo. Do it again."], ["My ad is boring, please help", "Forum: 1 answer. \"Have you tried a mascot?\""]].forEach(([a, b], i) => { const y = 566 + i * 104; type(c, `27px ${ui}`, a, 98, y, "#1a0dc4"); c.fillStyle = "#1a0dc4"; c.fillRect(98, y + 6, c.measureText(a).width, 1.5); type(c, `21px ${ui}`, b, 98, y + 36, "#333"); });
    win(330, 690, 590, 420, "You have a new friend!");
    c.fillStyle = grad(c, 0, 744, 0, 1104, "#fff", "#d9e7ff"); c.fillRect(336, 744, 578, 360);
    const m = await cutout(0, 6, 420); c.drawImage(m, 296, 762);
    type(c, `700 36px ${ui}`, "Hello!", 668, 826, "#1c3f9c"); ["I live on this", "website now."].forEach((t, i) => type(c, `25px ${ui}`, t, 668, 872 + i * 34, "#222")); gloss(662, 960, 224, 66, "#7ed957", "#2f9e1b", "Click here");
    // The bar at the bottom and a mouse pointer.
    c.fillStyle = grad(c, 0, 1144, 0, EH, "#3f87ee", "#1d56c4"); c.fillRect(0, 1144, EW, 56); rr(c, -14, 1144, 176, 56, [0, 26, 26, 0], grad(c, 0, 1144, 0, EH, "#6cc04a", "#2f8a1c")); type(c, `italic 700 32px ${ui}`, "Start", 40, 1183, "#fff"); type(c, `22px ${ui}`, "4:27 PM", 900, 1180, "#fff", { align: "right" });
    c.save(); c.translate(838, 1004); c.scale(1.9, 1.9); c.beginPath(); [[0, 0], [0, 25], [6, 19.5], [10, 29], [14.5, 27], [10.5, 18], [18, 18]].forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fillStyle = "#fff"; c.fill(); c.strokeStyle = "#111"; c.lineWidth = 1.6; c.stroke(); c.restore();
  },
  /* A photo post: soft colours, a coffee and a short caption. */
  async "2010s"(c) {
    c.fillStyle = "#fff"; c.fillRect(0, 0, EW, EH); const ink = "#262626";
    rr(c, 36, 28, 76, 76, 38, "#f3eee6"); mark(c, 54, 46, 40); type(c, "700 30px Manrope", "alyzr", 132, 62, ink); type(c, "500 24px Manrope", "Sponsored", 132, 94, "#777"); for (let i = 0; i < 3; i++) { c.fillStyle = ink; c.beginPath(); c.arc(886 + i * 15, 66, 4, 0, 7); c.fill(); }
    const p = await shoot(EW, 800, { layer: 21, v: 1, bg: "workshop", cam: [0.06, 0.2, 7.6], aim: [0.35, 1.55], blur: 14, seed: 0.5, pose: [0.02, 0.05, 0, 0.04], pose2: [-0.6, 0.15, 0, 0.7], face: [0, 0.4, 0, 0] });
    c.filter = "contrast(.84) brightness(1.12) saturate(.78)"; c.drawImage(p, 0, 132); c.filter = "none";
    c.fillStyle = "rgba(255,196,160,.16)"; c.fillRect(0, 132, EW, 800);
    const y = 986; c.lineWidth = 5; c.lineJoin = c.lineCap = "round"; c.fillStyle = "#ed4956"; heartPath(c, 66, y, 25); c.fill();
    c.strokeStyle = ink; c.beginPath(); c.arc(140, y + 1, 22, 0.75, 6.7); c.lineTo(164, y + 23); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(192, y - 20); c.lineTo(242, y - 20); c.lineTo(216, y + 24); c.closePath(); c.moveTo(242, y - 20); c.lineTo(209, y + 2); c.stroke();
    c.beginPath(); c.moveTo(882, y - 24); c.lineTo(916, y - 24); c.lineTo(916, y + 24); c.lineTo(899, y + 8); c.lineTo(882, y + 24); c.closePath(); c.stroke();
    type(c, "700 31px Manrope", "alyzr", 40, 1074, ink); type(c, "500 31px Manrope", "But first, coffee. ☕", 128, 1074, ink); type(c, "500 31px Manrope", "#monday #smallfriends #clay", 40, 1120, "#1f4e85"); type(c, "500 24px Manrope", "View all comments", 40, 1166, "#8a8a8a");
  },
  /* A vertical video, held at the moment you would have swiped. */
  async "2020s"(c) {
    c.drawImage(await shoot(EW, EH, { layer: 17, v: 3, bg: "living", t: 0.1, cam: [0.1, 0.06, 6.2], aim: [0.1, 2.35], blur: 14, seed: 0.5, pose: [0, 0.05, 0, 0.06], pose2: [0.9, 0.5, 0, 0.3], face: [0.9, 1, 0.12, 0] }), 0, 0);
    c.fillStyle = grad(c, 0, 760, 0, EH, "rgba(10,6,20,0)", "rgba(10,6,20,.78)"); c.fillRect(0, 760, EW, EH - 760); c.fillStyle = grad(c, 0, 0, 0, 190, "rgba(10,6,20,.5)", "rgba(10,6,20,0)"); c.fillRect(0, 0, EW, 190);
    type(c, "600 32px Manrope", "Following", EW / 2 - 24, 76, "rgba(255,255,255,.7)", { align: "right" }); type(c, "800 32px Manrope", "For you", EW / 2 + 16, 76, "#fff"); rr(c, EW / 2 + 48, 92, 56, 5, 3, "#fff");
    c.save(); c.translate(EW / 2 - 30, 932); c.rotate(-0.03); c.font = "800 86px Manrope"; c.letterSpacing = "-3px"; const a = c.measureText("WAIT ").width, b = c.measureText("FOR IT").width; rr(c, -(a + b) / 2 + a - 18, -80, b + 34, 108, 20, "#ffb020"); type(c, "800 86px Manrope", "WAIT", -(a + b) / 2, 0, "#fff", { spacing: -3, stroke: "#14141a", line: 16 }); type(c, "800 86px Manrope", "FOR IT", -(a + b) / 2 + a, 0, "#14141a", { spacing: -3 }); c.restore();
    c.shadowColor = "rgba(0,0,0,.4)"; c.shadowBlur = 10; c.fillStyle = "#fff"; heartPath(c, 888, 640, 34); c.fill(); rr(c, 852, 738, 72, 58, 26, "#fff"); c.beginPath(); c.moveTo(868, 784); c.lineTo(862, 818); c.lineTo(900, 792); c.fill(); c.beginPath(); c.moveTo(892, 868); c.lineTo(930, 902); c.lineTo(892, 936); c.lineTo(892, 916); c.quadraticCurveTo(860, 914, 846, 940); c.quadraticCurveTo(848, 892, 892, 888); c.closePath(); c.fill();
    type(c, "800 34px Manrope", "@alyzr", 44, 1040, "#fff"); type(c, "500 30px Manrope", "pov: the ad is cuter than the video", 44, 1086, "#fff"); type(c, "500 26px Manrope", "♪ original sound, made of clay", 44, 1130, "rgba(255,255,255,.85)"); c.shadowBlur = 0;
    rr(c, 0, 1190, EW, 10, 0, "rgba(255,255,255,.35)"); rr(c, 0, 1190, EW * 0.12, 10, 0, "#fff");
  },
};
/* The two newest ads move. They are saved as loop-2026 and loop-2027 (mp4 and webp). Each returns its pictures and the one to show when still. */
const title = (c, x, y, text, size, o = {}) => { c.shadowColor = "rgba(20,8,0,.6)"; c.shadowBlur = size * 0.4; type(c, `${o.weight ?? 800} ${size}px Manrope`, text, x, y, "#fff", { align: "center", spacing: -size * 0.03 }); c.shadowBlur = 0; };
const ERA_FILMS = {
  /* A feed full of the same video, and one that isn't. */
  async "2026"() {
    const w = 880, h = 1100, tw = 260, th = 325, gap = 20, pics = [];
    const same = makeCanvas(tw, th), s = same.getContext("2d");
    s.filter = "grayscale(1) contrast(.72) brightness(1.18)"; s.drawImage(await shoot(tw * 2, th * 2, { layer: 21, v: 1, bg: "workshop", cam: [0.02, 0.2, 3.9], aim: [1.7, 1.25], blur: 14, seed: 0.5, pose: [0, 0, 0, 0], pose2: [-0.6, 0.15, 0, 0.7], face: [0, 0, 0, 0] }), 0, 0, tw, th); s.filter = "none";
    s.fillStyle = grad(s, 0, th - 110, 0, th, "rgba(40,40,48,0)", "rgba(40,40,48,.7)"); s.fillRect(0, th - 110, tw, 110); type(s, "700 30px Manrope", "Seen it.", 20, th - 24, "#fff", { spacing: -1 });
    for (let i = 0; i < N; i++) {
      const out = makeCanvas(w, h), c = out.getContext("2d"); c.fillStyle = "#d9d9df"; c.fillRect(0, 0, w, h);
      for (let x = 0; x < 4; x++) for (let y = -1; y < 5; y++) { c.save(); c.beginPath(); c.roundRect((w - 4 * tw - 3 * gap) / 2 + x * (tw + gap), y * (th + gap) + (x % 2) * 170 - (i / N) * (th + gap), tw, th, 22); c.clip(); c.drawImage(same, (w - 4 * tw - 3 * gap) / 2 + x * (tw + gap), y * (th + gap) + (x % 2) * 170 - (i / N) * (th + gap)); c.restore(); }
      c.shadowColor = "rgba(20,20,40,.5)"; c.shadowBlur = 70; c.shadowOffsetY = 34; rr(c, 170, 290, 540, 640, 46, grad(c, 0, 290, 0, 930, "#7376ff", "#4346d3")); c.shadowColor = "transparent"; c.shadowOffsetY = 0;
      const m = await draw(3, 960, 800, { rect: MASCOT_RECT, who: 0, drop: [1, 0, 0, 0], ...(i < 16 ? hop(i) : { ...alive(i, [down, wag(i, 1.1, 0.6)]), face: [say(i), 0, 0, 0] }) });
      c.drawImage(m, w / 2 - 480, 70); type(c, "800 88px Manrope", "Oh, hello.", w / 2, 878, "#fff", { align: "center", spacing: -4 });
      pics.push(out);
    }
    return { pics, still: 20 };
  },
  /* A scene from a show, because by then the character has one. The words stay in the middle, so phones can crop the sides. */
  async "2027"() {
    const w = 1200, h = 1000, pics = [];
    const shots = [
      { n: 14, say: "Last time, at the tiny studio…", shot: (i, k) => ({ layer: 21, v: 2, k: 0, bg: "workshop", dist: 15, cam: [mix(0.14, 0.02, k), 0.06, mix(7, 6, k)], aim: [-0.9, 2], ...alive(i, [down, wag(i, 1, 0.6)], 0.4), face: [say(i), 0.5, 0, 0] }) },
      { n: 14, say: "Someone ate the script.", shot: (i, k) => ({ ...frameOf(LOOPS.talk, i), cam: [mix(0.14, -0.06, k), 0.1, mix(9.4, 8.6, k)], aim: [0, 2.6], dist: 24, t: (i / 7) % 1 }) },
      { n: 22, shot: (i, k) => ({ layer: 21, v: 4, bg: "night", cam: [mix(-0.08, 0.06, k), 0.08, mix(11.6, 10.4, k)], aim: [0, 3.3], dist: 24, seed: (i % 3) * 0.5, t: i / 11, face: [0.6, 0.5, 0, 0] }) },
    ];
    for (const s of shots) for (let i = 0; i < s.n; i++) {
      const p = await shoot(w, h, s.shot(i, i / (s.n - 1))), c = p.getContext("2d");
      if (s.say) { c.fillStyle = grad(c, 0, h - 260, 0, h, "rgba(20,8,0,0)", "rgba(20,8,0,.6)"); c.fillRect(0, h - 260, w, 260); title(c, w / 2, h - 80, s.say, 48, { weight: 700 }); }
      else { mark(c, w / 2 - 34, 70, 68); title(c, w / 2, 256, "The Tiny Studio", 82); title(c, w / 2, 322, "New episode this Friday", 40, { weight: 600 }); }
      pics.push(p);
    }
    return { pics, still: 38 };
  },
};
async function renderEraFilm(n) {
  const { pics, still } = await ERA_FILMS[n](), { width, height } = pics[0];
  return [await post(`loop-${n}.mp4`, await encode(width, height, pics.length * 2, (c, i) => c.drawImage(pics[i >> 1], 0, 0), 1_500_000)), await save(pics[still], `loop-${n}.webp`, 0.84)].join(" · ");
}
/** Draws the ads by era and saves them; `store` false only shows them. */
async function renderEras(names = Object.keys(ERAS), store = true) {
  await eraFonts(); document.body.replaceChildren(); document.body.style.cssText = "margin:0;background:#222;display:flex;gap:6px"; window.eraLog = [];
  for (const n of names) { if (ERA_FILMS[n]) { window.eraLog.push(await renderEraFilm(n)); continue; } const cv2 = makeCanvas(EW, EH); await ERAS[n](cv2.getContext("2d")); cv2.style.width = "286px"; cv2.style.height = "auto"; document.body.append(cv2); window.eraLog.push(store ? await save(cv2, `era-${n}.webp`, 0.84) : n); }
  await fetch("/note", { method: "POST", body: window.eraLog.join(" · ") }); window.eraLog.push("done");
}
Object.assign(globalThis, { renderEras, ERAS });
