/* =========================================================
   CITY — animated pixel-art neon alley behind every page
   วาดด้วยโค้ดทั้งหมด (ไม่มีไฟล์ภาพ) บน canvas ความละเอียดต่ำแล้วขยายเป็นพิกเซล
   • แก้ข้อความบนป้ายไฟได้ที่ SIGNS
   • ปิด Motion: ฝน หมอก และคนเดินหยุด เหลือแค่ไฟป้ายค่อย ๆ เปลี่ยน
   ========================================================= */
(function () {
  "use strict";
  const calm = window.UI.reduceMotion;
  const FPS = calm ? 2 : 20;
  const BASE = 0.33; // where walls meet the ground, as a slope from the vanishing point

  // side -1 left / 1 right · d = distance from the street centre (share of width) · up = height above the horizon (share of height)
  const SIGNS = [
    { text: "DESIGN", side: 1, d: 0.285, up: 0.24, size: 14, color: "#ff2b4a", vertical: true },
    { text: "CODE", side: -1, d: 0.19, up: 0.31, size: 17, color: "#ff2b4a" },
    { text: "กราฟิก", side: 1, d: 0.14, up: 0.265, size: 14, color: "#24d6b0" },
    { text: "WEB", side: -1, d: 0.065, up: 0.24, size: 9, color: "#ff4fa0", vertical: true, wideOnly: true },
    { text: "เปิดรับงาน", side: 1, d: 0.1, up: 0.125, size: 12, color: "#ff7a3c", wideOnly: true },
    { text: "UX", side: 1, d: 0.07, up: 0.375, size: 9, color: "#5aa9ff", vertical: true },
  ];

  const root = document.createElement("div");
  root.className = "city";
  root.setAttribute("aria-hidden", "true");
  const view = document.createElement("canvas");
  root.append(view);
  document.body.prepend(root);
  const ctx = view.getContext("2d");

  /* ---------- helpers ---------- */
  const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.max(1, w), height: Math.max(1, h) });
  const hash = (a, b = 0, c = 0) => { const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return n - Math.floor(n); };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const LIGHTS = [[255, 78, 80], [255, 138, 70], [255, 206, 140], [96, 176, 255], [44, 214, 180], [255, 90, 165]];

  let W, H, vx, hy, scene, ground, wet, fog, signs, twinkles, drops, walkers;
  const baseAt = (x) => hy + Math.max(Math.abs(x - vx), W * 0.06) * BASE;

  /* ---------- one wall pixel: z runs down the alley, m is height (negative = up) ---------- */
  function wall(side, z, m) {
    const len = 1.15, b = Math.floor(z / len), f = z / len - b, id = b * 2 + (side > 0 ? 1 : 0) + 3;
    const top = -(1.05 + hash(id, 1) * 1.5);
    if (m < top) return null;
    const far = clamp((z - 1) / 6.5, 0, 1);
    let c = mix([15, 14, 24], [46, 62, 92], far);
    const tint = LIGHTS[Math.floor(hash(id, 2) * LIGHTS.length)];
    if (m < top + 0.05) c = mix(c, [70, 84, 118], 0.5);
    if (f < 0.05) return mix(c, [5, 6, 12], 0.6);
    if (f < 0.085) return mix(c, tint, 0.35);
    if (m > -0.36 && m < -0.25) { // awning
      const stripe = Math.floor(f * 14) % 2;
      return mix(c, stripe ? tint : [26, 20, 34], m > -0.27 ? 0.75 : 0.38);
    }
    if (m >= -0.25) { // shop front
      if (f > 0.68 && f < 0.88) return mix([10, 9, 16], tint, 0.08);
      const bars = Math.floor(f * 22) % 4 === 0;
      const lit = hash(id, 3) > 0.35 ? 0.62 : 0.16;
      return bars || m > 0.2 ? mix(c, [8, 8, 14], 0.6) : mix(c, tint, lit * (0.55 + 0.45 * hash(Math.floor(f * 22), Math.floor(m * 24), id)));
    }
    const h = (-m - 0.36) / 0.27, fl = Math.floor(h), y = h - fl, cx = f * 4.4, col = Math.floor(cx), x = cx - col;
    if (y < 0.07) return mix(c, [96, 108, 146], 0.32); // ledge
    if (y < 0.26 && hash(id, 4) > 0.45) return Math.floor(f * 40) % 2 ? mix(c, tint, 0.2) : mix(c, [4, 5, 10], 0.5); // railing
    if (x > 0.2 && x < 0.78 && y > 0.3 && y < 0.84) {
      const r = hash(id * 7 + col, fl, 5);
      if (r > 0.76) return mix(c, LIGHTS[Math.floor(r * 97) % LIGHTS.length], y > 0.7 ? 0.45 : 0.78);
      return mix(c, y > 0.62 ? [66, 92, 136] : [10, 14, 28], 0.42);
    }
    if (hash(id, col, 6) > 0.8 && x < 0.09) return mix(c, [120, 60, 70], 0.5); // pipe
    return hash(Math.floor(f * 30), Math.floor(m * 40), id) > 0.9 ? mix(c, [90, 100, 130], 0.12) : c;
  }

  function sky(x, y) {
    const t = clamp(y / hy + (hash(x, y) - 0.5) * 0.05, 0, 1);
    const band = Math.floor(t * 11) / 11;
    let c = band < 0.5 ? mix([17, 21, 40], [44, 58, 92], band * 2) : mix([44, 58, 92], [112, 146, 190], (band - 0.5) * 2);
    for (let l = 0; l < 3; l++) { // distant towers, back to front
      const bw = 15 - l * 2, bx = Math.floor((x + l * 5) / bw), top = hy * (0.34 + l * 0.17 + hash(bx, l, 9) * 0.3);
      if (y > top) {
        c = mix([74, 98, 140], [30, 40, 64], l / 2);
        if (x % 3 === 1 && y % 4 === 1 && hash(x, y, l) > 0.72) c = LIGHTS[Math.floor(hash(y, x) * 6)].map((v) => v * 0.85);
      }
    }
    return c;
  }

  /* ---------- draw everything that never changes ---------- */
  function build() {
    const wide = innerWidth / innerHeight;
    H = wide > 1 ? 270 : 400;
    W = Math.round(H * wide);
    vx = Math.round(W * (innerWidth > 900 ? 0.68 : 0.5));
    hy = Math.round(H * 0.6);
    view.width = W; view.height = H;
    ctx.imageSmoothingEnabled = false;

    scene = canvas(W, H); ground = canvas(W, H); wet = canvas(W, H);
    const sc = scene.getContext("2d"), gc = ground.getContext("2d");
    const si = sc.createImageData(W, H), gi = gc.createImageData(W, H);
    const put = (img, x, y, c, a = 255) => { const i = (y * W + x) * 4; img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = a; };
    const gap = W * 0.07;
    const colour = (x, y) => {
      const off = x - vx, d = Math.abs(off);
      return (d > gap && wall(Math.sign(off), (W * 0.5) / d, (y - hy) / d)) || sky(x, Math.min(y, hy));
    };
    for (let x = 0; x < W; x++) {
      const base = Math.round(baseAt(x));
      for (let y = 0; y < H; y++) {
        if (y < base) { put(si, x, y, colour(x, y)); continue; }
        // wet ground: the column above, mirrored and stretched
        const up = base - (y - base) * 0.92 - 1;
        let c = up >= 0 ? colour(x, Math.floor(up)) : [18, 20, 36];
        const depth = y - hy, lane = Math.abs((x - vx) / depth);
        c = mix(c, [9, 11, 22], 0.42 + 0.2 * hash(Math.floor(x / 5), y));
        if (lane > 1.75) { // pavement with joints
          const joint = Math.floor(900 / depth) !== Math.floor(900 / (depth + 1)) || Math.abs(lane - 1.8) < 0.05;
          c = mix(c, joint ? [70, 82, 116] : [13, 14, 26], joint ? 0.35 : 0.5);
        }
        put(gi, x, y, c);
      }
    }
    sc.putImageData(si, 0, 0); gc.putImageData(gi, 0, 0);

    // cables
    [[0.12, 0.1, 0.8], [0.3, 0.04, 1], [0, 0.26, 0.92]].forEach(([a, h, b], n) => {
      for (let x = Math.round(a * W); x < b * W; x++) {
        const t = (x / W - a) / (b - a);
        sc.fillStyle = "#090a13";
        sc.fillRect(x, Math.round(h * H + Math.sin(t * Math.PI) * (12 + n * 7)), 1, 1);
      }
    });

    signs = makeSigns();
    fog = makeFog();
    twinkles = Array.from({ length: 26 }, (_, i) => ({ x: Math.round(vx + (hash(i, 1) - 0.5) * gap * 1.9), y: Math.round(hy * (0.6 + hash(i, 2) * 0.36)), c: LIGHTS[i % 6], p: hash(i, 3) * 20 }));
    drops = Array.from({ length: Math.round(W * 0.34) }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 5 + Math.random() * 5 }));
    walkers = [[-0.35, 0.1, 1, "#d8384e"], [0.5, 0.45, -1, "#26314e"], [1.0, 0.75, 1, "#1f8f80"]].map(([lane, p, dir, umbrella]) => ({ lane, p, dir, umbrella }));
  }

  /* ---------- neon signs: hard-edged letters plus a soft halo ---------- */
  const makeSigns = () => SIGNS.filter((s) => !s.wideOnly || innerWidth > 900).map(makeSign);
  function makeSign(s) {
    const k = innerWidth > 900 ? 1 : 0.8, size = Math.round(s.size * k);
    const parts = s.vertical ? [...s.text] : [s.text];
    const probe = canvas(1, 1).getContext("2d");
    const font = `700 ${size}px "IBM Plex Sans Thai", "Space Grotesk", sans-serif`;
    probe.font = font;
    const lineH = Math.round(size * (s.vertical ? 0.98 : 1.45));
    const w = Math.ceil(Math.max(...parts.map((p) => probe.measureText(p).width))) + 8, h = parts.length * lineH + 6, P = 16;
    const face = canvas(w, h), f = face.getContext("2d", { willReadFrequently: true });
    f.font = font; f.textAlign = "center"; f.textBaseline = "alphabetic"; f.fillStyle = "#fff";
    parts.forEach((p, i) => f.fillText(p, w / 2, 3 + (i + (s.vertical ? 0.88 : 0.76)) * lineH));
    const img = f.getImageData(0, 0, w, h);
    const rgb = [1, 3, 5].map((i) => parseInt(s.color.slice(i, i + 2), 16));
    for (let i = 0; i < img.data.length; i += 4) {
      const n = i / 4, x = n % w, y = Math.floor(n / w);
      const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1;
      const c = img.data[i + 3] > 105 ? [255, 236, 205] : edge ? rgb : mix(rgb, [16, 8, 20], 0.62 + (y % 2) * 0.06);
      img.data.set([c[0], c[1], c[2], 255], i);
    }
    f.putImageData(img, 0, 0);
    const lit = canvas(w + P * 2, h + P * 2), l = lit.getContext("2d");
    l.shadowColor = s.color; l.shadowBlur = P; l.drawImage(face, P, P); l.drawImage(face, P, P);
    const d = s.d * W, x = clamp(Math.round(vx + s.side * d - w / 2), 2 - P, W - w - P - 2), y = Math.round(hy - s.up * H - h / 2);
    const base = hy + d * BASE;
    return { lit, x: x - P, y: Math.max(2, y) - P, h: lit.height, my: Math.round(2 * base - Math.max(2, y) - h) - P, next: 2 + Math.random() * 8, dip: 0 };
  }

  function makeFog() {
    const c = canvas(W, 70), g = c.getContext("2d");
    for (let i = 0; i < 46; i++) {
      const r = 8 + hash(i, 1) * 20, x = hash(i, 2) * W, y = 34 + (hash(i, 3) - 0.5) * 34;
      [-W, 0, W].forEach((o) => { // wraps around seamlessly
        const s = g.createRadialGradient(x + o, y, 0, x + o, y, r);
        s.addColorStop(0, "rgba(128,156,200,.13)"); s.addColorStop(1, "rgba(128,156,200,0)");
        g.fillStyle = s; g.fillRect(x + o - r, y - r, r * 2, r * 2);
      });
    }
    return c;
  }

  /* ---------- people: heads stay near the horizon, so size alone sets the distance ---------- */
  function person(g, w, t, flip) {
    const s = 13 + w.p * 40, u = s / 14, x = Math.round(vx + w.lane * s), feet = hy + s;
    const step = Math.floor(t * 3 + w.lane * 5) % 2;
    const box = (dx, top, bw, bh, c) => {
      const y = flip ? feet + (14 - top - bh) * u : feet - (14 - top) * u;
      g.fillStyle = c; g.fillRect(Math.round(x + dx * u), Math.round(y), Math.max(1, Math.round(bw * u)), Math.max(1, Math.round(bh * u)));
    };
    const coat = "#0b0c16";
    box(-1.6, 9.5, 1.3, step ? 4.5 : 3.7, coat); box(0.3, 9.5, 1.3, step ? 3.7 : 4.5, coat);
    box(-2, 3.6, 4, 6.4, coat); box(-1.3, 1, 2.6, 2.8, coat);
    box(2, 4, 0.5, 4, "#33415f");
    box(-4.4, 0, 8.8, 1.1, w.umbrella); box(-3.2, -1, 6.4, 1.1, w.umbrella); box(-1.4, -1.8, 2.8, 0.9, w.umbrella);
  }

  /* ---------- a frame ---------- */
  function draw(t) {
    const g = wet.getContext("2d");
    g.clearRect(0, 0, W, H);
    g.drawImage(ground, 0, 0);
    signs.forEach((s) => {
      if (t > s.next) { s.dip = t + 0.12; s.next = t + 5 + Math.random() * 9; } // a short, rare flicker
      s.a = calm ? 0.86 + 0.14 * Math.sin(t * 0.7 + s.x) : t < s.dip ? 0.45 : 0.95 + 0.05 * Math.sin(t * 2 + s.x);
      g.save(); g.globalAlpha = s.a * 0.5; g.translate(0, s.my + s.h); g.scale(1, -1); g.drawImage(s.lit, s.x, 0); g.restore();
    });
    if (!calm) walkers.forEach((w) => { g.globalAlpha = 0.55; person(g, w, t, true); g.globalAlpha = 1; });

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0b0d18";
    ctx.fillRect(0, 0, W, H);
    for (let y = hy; y < H; y++) { // rows slide sideways: moving water
      const k = (y - hy) / (H - hy);
      const dx = Math.round(Math.sin(y * 0.55 + t * 2.2) * (0.6 + k * 2.4) + Math.sin(y * 0.17 - t * 1.3) * k * 2);
      ctx.drawImage(wet, 0, y, W, 1, dx, y, W, 1);
    }
    ctx.drawImage(scene, 0, 0);
    twinkles.forEach((w) => { if (Math.sin(t * 0.8 + w.p) > 0.1) { ctx.fillStyle = `rgb(${w.c})`; ctx.fillRect(w.x, w.y, 2, 1); } });
    signs.forEach((s) => { ctx.globalAlpha = s.a; ctx.drawImage(s.lit, s.x, s.y); });
    ctx.globalAlpha = 1;

    const drift = calm ? 0 : Math.round(t * 5) % W;
    ctx.drawImage(fog, drift, hy - 34); ctx.drawImage(fog, drift - W, hy - 34);
    if (calm) return;

    walkers.sort((a, b) => a.p - b.p).forEach((w) => {
      person(ctx, w, t, false);
      w.p += (w.dir * 0.028) / FPS;
      if (w.p > 1.05 || w.p < 0) w.dir *= -1;
    });
    drops.forEach((d) => { // rain, and a small splash where it lands
      ctx.fillStyle = d.v > 8 ? "rgba(190,214,255,.42)" : "rgba(150,180,230,.24)";
      ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, Math.round(d.v * 0.8));
      d.y += d.v; d.x -= d.v * 0.08;
      if (d.y > H) {
        const sx = Math.round(Math.random() * W), sy = Math.round(baseAt(sx) + Math.random() * (H - baseAt(sx)));
        ctx.fillStyle = "rgba(200,222,255,.5)"; ctx.fillRect(sx - 2, sy, 5, 1);
        d.y = -10; d.x = Math.random() * W * 1.05;
      }
    });
  }

  /* ---------- run only while visible ---------- */
  let last = 0;
  function loop(now) {
    if (now - last >= 1000 / FPS - 4) { last = now; draw(now / 1000); }
    if (!document.hidden) requestAnimationFrame(loop);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(loop); });

  // full brightness in the hero, dimmed behind the reading sections
  const home = document.body.dataset.page === "home";
  const dim = () => {
    const p = clamp(scrollY / (innerHeight * 0.8), 0, 1);
    root.style.opacity = ((home ? 1 : 0.6) * (1 - p) + 0.13 * p).toFixed(2);
  };
  addEventListener("scroll", dim, { passive: true });

  let size = "", timer = 0;
  function resize() { // phone address bars change the height a little: ignore that
    const next = innerWidth + "x" + Math.round(innerHeight / 160);
    if (next !== size) { size = next; build(); draw(performance.now() / 1000); }
    dim();
  }
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(resize, 200); });
  resize();
  document.fonts.load('700 16px "IBM Plex Sans Thai"', "กA").then(() => { signs = makeSigns(); }, () => {});
  requestAnimationFrame(loop);
})();
