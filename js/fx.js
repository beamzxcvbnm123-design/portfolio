/* =========================================================
   FX — interaction layer (loaded after pages.js)
   preloader · custom cursor · magnetic buttons · scroll progress
   hero spotlight/parallax · split letters · text scramble
   velocity marquee · 3D tilt · card spotlight · counters
   project index with floating preview · live clock
   Everything is off under prefers-reduced-motion; pointer-only
   effects are off on touch screens.
   ========================================================= */
(function () {
  "use strict";
  const S = window.SITE;
  const { esc } = window.UI;
  const reduce = window.UI.reduceMotion;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const page = document.body.dataset.page;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const root = document.documentElement;

  /* An animation loop that sleeps when it has nothing to do.
     tick() returns true while it still needs frames; wake() restarts it.
     It also pauses while the tab is hidden. */
  function idleLoop(tick) {
    let id = 0;
    const frame = (now) => { id = 0; if (!document.hidden && tick(now)) id = requestAnimationFrame(frame); };
    const wake = () => { if (!id) id = requestAnimationFrame(frame); };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });
    return wake;
  }
  const near = (a, b) => Math.abs(a - b) < 0.1;

  /* one shared scroll reader, so no listener reads layout on its own */
  const scrollSubs = [];
  let scrollQueued = false;
  addEventListener("scroll", () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => { scrollQueued = false; const y = scrollY; scrollSubs.forEach((f) => f(y)); });
  }, { passive: true });

  /* ---------- live clock (Thailand time) ---------- */
  function clock() {
    const els = document.querySelectorAll("[data-clock]");
    if (!els.length) return;
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Bangkok", hour12: false });
    const tick = () => els.forEach((e) => (e.textContent = fmt.format(new Date()) + " ICT"));
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- text scramble ---------- */
  const GLYPHS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function scramble(el, duration = 700) {
    if (reduce || el.dataset.scrambling) return;
    const text = el.dataset.text || (el.dataset.text = el.textContent);
    if (/[\u0E00-\u0E7F]/.test(text)) return; // Thai glyphs stack: skip
    el.dataset.scrambling = "1";
    const start = performance.now();
    const step = (now) => {
      const p = clamp((now - start) / duration, 0, 1);
      const shown = Math.floor(p * text.length);
      let out = text.slice(0, shown);
      for (let i = shown; i < text.length; i++) out += text[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = out;
      if (p < 1) requestAnimationFrame(step);
      else { el.textContent = text; delete el.dataset.scrambling; }
    };
    requestAnimationFrame(step);
  }
  function initScramble() {
    // eyebrows scramble when they enter the viewport, links on hover
    const targets = document.querySelectorAll(".eyebrow, .section-head .idx, .feature-num span");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { const t = en.target.childElementCount ? null : en.target; if (t) scramble(t, 650); io.unobserve(en.target); }
    }), { threshold: 0.6 });
    targets.forEach((t) => io.observe(t));
    if (fine) document.querySelectorAll(".link-arrow, .contact-item small").forEach((l) => l.addEventListener("mouseenter", () => !l.childElementCount && scramble(l, 450)));
  }

  /* ---------- preloader (home, once per browser session) ---------- */
  function preloader() {
    if (page !== "home" || reduce) return Promise.resolve();
    let seen = false;
    try { seen = sessionStorage.getItem("kt-intro") === "1"; sessionStorage.setItem("kt-intro", "1"); } catch (e) { /* storage blocked */ }
    if (seen) return Promise.resolve();
    root.classList.add("is-preloading");
    const el = document.createElement("div");
    el.className = "preloader";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="preloader-top"><span>${esc(S.person.name)}</span><span>Portfolio — 2026</span></div>
      <div class="preloader-word"><span>Creative</span><span>Technologist</span></div>
      <div class="preloader-bottom"><span class="preloader-count mono-num">000</span><span class="preloader-bar"><i></i></span></div>`;
    document.body.append(el);
    const count = el.querySelector(".preloader-count");
    const bar = el.querySelector(".preloader-bar i");
    const total = 1000;
    const t0 = performance.now();
    return new Promise((resolve) => {
      const step = (now) => {
        const p = clamp((now - t0) / total, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        count.textContent = String(Math.round(e * 100)).padStart(3, "0");
        bar.style.transform = `scaleX(${e})`;
        if (p < 1) return requestAnimationFrame(step);
        el.classList.add("is-done");
        setTimeout(() => { root.classList.remove("is-preloading"); resolve(); }, 450);
        setTimeout(() => el.remove(), 1300);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- scroll progress ---------- */
  function progress() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.append(bar);
    let max = 1;
    const measure = () => { max = document.documentElement.scrollHeight - innerHeight; update(scrollY); };
    const update = (y) => { bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`; };
    scrollSubs.push(update);
    addEventListener("resize", measure);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
    measure();
  }

  /* ---------- custom cursor ---------- */
  function cursor() {
    if (!fine) return;
    root.classList.add("has-cursor");
    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    ring.innerHTML = "<span></span>";
    dot.setAttribute("aria-hidden", "true");
    ring.setAttribute("aria-hidden", "true");
    document.body.append(ring, dot);
    const label = ring.firstChild;
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, shown = false;
    const wake = idleLoop(() => {
      rx = lerp(rx, mx, 0.25); ry = lerp(ry, my, 0.25);
      if (near(rx, mx) && near(ry, my)) { rx = mx; ry = my; }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      return rx !== mx || ry !== my;
    });
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; rx = mx; ry = my; root.classList.add("cursor-visible"); }
      wake();
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => root.classList.remove("cursor-visible"));
    document.documentElement.addEventListener("mouseenter", () => shown && root.classList.add("cursor-visible"));
    addEventListener("pointerdown", () => ring.classList.add("is-down"));
    addEventListener("pointerup", () => ring.classList.remove("is-down"));
    addEventListener("blur", () => ring.classList.remove("is-down"));
    let current = null;
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("video, .zoomable, a.media, .index-row, a, button, [data-cursor]");
      if (t === current) return; // still inside the same target: nothing changes
      current = t;
      ring.classList.remove("is-hover", "is-label");
      if (!t) return;
      const text = t.dataset.cursor || (t.tagName === "VIDEO" ? "Play" : t.classList.contains("zoomable") ? "Zoom" : t.matches("a.media, .index-row") ? "View" : "");
      if (text) { label.textContent = text; ring.classList.add("is-label"); }
      else ring.classList.add("is-hover");
    });
  }

  /* ---------- magnetic buttons ---------- */
  function magnetic() {
    if (!fine) return;
    document.querySelectorAll(".btn, .brand-mark, .lb-btn, .menu-btn, .filter button").forEach((el) => {
      const strength = el.classList.contains("btn") ? 0.22 : 0.3;
      let r = null, raf = 0, ex = 0, ey = 0;
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); el.classList.add("is-magnet"); });
      el.addEventListener("pointermove", (e) => {
        ex = e.clientX; ey = e.clientY;
        if (!r) r = el.getBoundingClientRect();
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!r) return;
          const x = clamp((ex - r.left - r.width / 2) * strength, -12, 12);
          const y = clamp((ey - r.top - r.height / 2) * strength, -8, 8);
          el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
        });
      });
      el.addEventListener("pointerleave", () => { r = null; el.classList.remove("is-magnet"); el.style.translate = ""; });
    });
  }

  /* ---------- hero: split letters, spotlight, parallax ---------- */
  function hero() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    // split each word of the title into letters for the hover wave
    hero.querySelectorAll(".hero-title .line > span").forEach((line) => {
      const walk = (node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            [...n.textContent].forEach((ch) => {
              if (ch === " ") { frag.append(" "); return; }
              const s = document.createElement("span");
              s.className = "char";
              s.textContent = ch;
              frag.append(s);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && !n.classList.contains("amp")) walk(n);
        });
      };
      walk(line);
    });
    if (reduce) return;
    const glow = hero.querySelector(".hero-glow");
    const lines = [...hero.querySelectorAll(".hero-title .line")];
    // the spotlight is its own layer, moved with transform (no repaint of the hero)
    const spot = document.createElement("div");
    spot.className = "hero-spot";
    spot.setAttribute("aria-hidden", "true");
    hero.prepend(spot);
    let tx = 0.7, ty = 0.2, cx = tx, cy = ty, sy = scrollY, inView = true;
    let w = hero.offsetWidth, h = hero.offsetHeight, top = 0;
    const measure = () => { const r = hero.getBoundingClientRect(); w = r.width; h = r.height; top = r.top + scrollY; };
    addEventListener("resize", measure);
    measure();
    const wake = idleLoop(() => {
      cx = lerp(cx, tx, 0.1); cy = lerp(cy, ty, 0.1);
      const done = Math.abs(cx - tx) < 0.001 && Math.abs(cy - ty) < 0.001;
      if (done) { cx = tx; cy = ty; }
      spot.style.transform = `translate3d(${(cx * w).toFixed(1)}px, ${(cy * h).toFixed(1)}px, 0)`;
      if (glow) glow.style.transform = `translate3d(${((cx - 0.7) * 30).toFixed(2)}vw, ${((cy - 0.2) * 30).toFixed(2)}vh, 0)`;
      const s = Math.min(sy, h);
      lines.forEach((l, i) => {
        const dx = (cx - 0.5) * (i + 1) * -14;
        l.style.transform = `translate3d(${(dx + s * (i - 1) * -0.06).toFixed(1)}px, ${(s * 0.042 * (i + 1)).toFixed(1)}px, 0)`;
      });
      return !done;
    });
    if (fine) {
      hero.addEventListener("pointermove", (e) => {
        tx = clamp(e.clientX / w, 0, 1);
        ty = clamp((e.clientY + scrollY - top) / h, 0, 1);
        if (inView) wake();
      }, { passive: true });
    }
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; if (inView) wake(); }).observe(hero);
    scrollSubs.push((y) => { sy = y; if (inView) wake(); });
    wake();
  }

  /* ---------- velocity-reactive marquee ---------- */
  function marquee() {
    const track = document.querySelector(".marquee-track");
    if (!track || reduce) return;
    track.style.animation = "none";
    track.style.willChange = "transform";
    let x = 0, dir = -1, boost = 0, lastY = scrollY, half = track.scrollWidth / 2, inView = true, last = 0;
    addEventListener("resize", () => { half = track.scrollWidth / 2; });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { half = track.scrollWidth / 2; });
    scrollSubs.push((y) => {
      const d = y - lastY;
      lastY = y;
      if (d !== 0) dir = d > 0 ? -1 : 1;
      boost = clamp(boost + Math.abs(d) * 0.05, 0, 12);
    });
    const wake = idleLoop((now) => {
      // frame-rate independent: same speed on 60Hz and 120Hz screens
      const dt = last ? clamp((now - last) / 16.67, 0, 3) : 1;
      last = now;
      x += dir * (0.6 + boost) * dt;
      boost *= Math.pow(0.92, dt);
      if (half > 0) { while (x <= -half) x += half; while (x > 0) x -= half; }
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${clamp(-dir * boost * 0.5, -6, 6).toFixed(2)}deg)`;
      if (!inView) last = 0;
      return inView;
    });
    new IntersectionObserver((ents) => { inView = ents[0].isIntersecting; if (inView) wake(); }).observe(track.parentElement);
    wake();
  }

  /* ---------- 3D tilt + glare ---------- */
  function tilt() {
    if (!fine) return;
    document.querySelectorAll(".card .media, .feature-media").forEach((el) => {
      el.classList.add("tilt");
      const glare = document.createElement("span");
      glare.className = "glare";
      glare.setAttribute("aria-hidden", "true");
      el.append(glare);
      let r = null, raf = 0, ex = 0, ey = 0;
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); el.classList.add("is-tilting"); });
      el.addEventListener("pointermove", (e) => {
        ex = e.clientX; ey = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!r) return;
          const px = clamp((ex - r.left) / r.width, 0, 1);
          const py = clamp((ey - r.top) / r.height, 0, 1);
          el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg)`;
          glare.style.transform = `translate3d(${((px - 0.5) * 50).toFixed(1)}%, ${((py - 0.5) * 50).toFixed(1)}%, 0)`;
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => { r = null; el.classList.remove("is-tilting"); el.style.transform = ""; });
      // the rect goes stale when the page scrolls under a resting pointer
      scrollSubs.push(() => { if (r) r = el.getBoundingClientRect(); });
    });
  }

  /* ---------- spotlight on panels ---------- */
  function spotlight() {
    if (!fine) return;
    document.querySelectorAll(".panel, .contact-item, .channel").forEach((el) => {
      el.classList.add("spot");
      let raf = 0, ex = 0, ey = 0;
      el.addEventListener("pointermove", (e) => {
        ex = e.clientX; ey = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--sx", (ex - r.left).toFixed(0) + "px");
          el.style.setProperty("--sy", (ey - r.top).toFixed(0) + "px");
        });
      }, { passive: true });
    });
  }

  /* ---------- count-up numbers ---------- */
  function counters() {
    const els = [...document.querySelectorAll(".stat b")];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const run = (el) => {
      const raw = el.textContent.trim();
      const m = raw.match(/^([\d.]+)(.*)$/);
      if (!m || reduce) return;
      const target = parseFloat(m[1]);
      const decimals = (m[1].split(".")[1] || "").length;
      const padLen = m[1].startsWith("0") && m[1].length > 1 ? m[1].length : 0;
      const t0 = performance.now();
      const dur = 1100;
      const step = (now) => {
        const p = clamp((now - t0) / dur, 0, 1);
        const v = target * (1 - Math.pow(1 - p, 4));
        let s = v.toFixed(decimals);
        if (padLen) s = s.padStart(padLen, "0");
        el.textContent = s + m[2];
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.6 });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- home: project index with floating preview ---------- */
  function projectIndex() {
    const host = document.getElementById("index");
    if (!host) return;
    const { pad, catLabel } = window.UI;
    host.innerHTML = `
      <div class="container">
        <div class="section-head">
          <div>
            <span class="idx reveal">(03)</span>
            <span class="eyebrow reveal">Index</span>
            <h2 class="h2 mt-2 reveal">All Work</h2>
            <p class="reveal">${window.UI.t("indexLead", "ผลงานทั้งหมดในที่เดียว — ชี้เพื่อดูภาพตัวอย่าง คลิกเพื่ออ่าน Case Study")}</p>
          </div>
        </div>
        <ol class="index-list">
          ${S.projects.map((p, i) => `
            <li class="reveal" style="--d:${i * 60}ms">
              <a class="index-row" href="project.html?id=${encodeURIComponent(p.id)}" data-img="${p.cover}">
                <span class="index-no mono-num">${pad(i + 1)}</span>
                <span class="index-title">${esc(p.title)}</span>
                <span class="index-cat">${p.categories.map(catLabel).map(esc).join(" · ")}</span>
                <span class="index-year mono-num">${p.year ?? "—"}</span>
                <span class="index-arrow" aria-hidden="true">→</span>
              </a>
            </li>`).join("")}
        </ol>
      </div>`;
    window.UI.initReveal(host);
    if (!fine) return;
    const prev = document.createElement("div");
    prev.className = "index-preview";
    prev.setAttribute("aria-hidden", "true");
    prev.innerHTML = "<img alt=''>";
    document.body.append(prev);
    const img = prev.firstChild;
    img.decoding = "async";
    // warm the cache so the preview never flashes empty
    const warm = () => S.projects.forEach((p) => { const i = new Image(); i.decoding = "async"; i.src = p.cover; });
    ("requestIdleCallback" in window) ? requestIdleCallback(warm, { timeout: 3000 }) : setTimeout(warm, 1500);
    let mx = 0, my = 0, x = 0, y = 0, lastX = 0;
    const wake = idleLoop(() => {
      x = lerp(x, mx, 0.2); y = lerp(y, my, 0.2);
      const vx = clamp((x - lastX) * 0.5, -12, 12);
      lastX = x;
      if (near(x, mx) && near(y, my)) { x = mx; y = my; }
      prev.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${vx.toFixed(2)}deg)`;
      return x !== mx || y !== my || Math.abs(vx) > 0.05;
    });
    const list = host.querySelector(".index-list");
    list.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; wake(); }, { passive: true });
    list.addEventListener("pointerover", (e) => {
      const row = e.target.closest(".index-row");
      if (!row) return;
      if (img.getAttribute("src") !== row.dataset.img) img.src = row.dataset.img;
      if (!prev.classList.contains("is-on")) { x = lastX = mx = e.clientX; y = my = e.clientY; wake(); }
      prev.classList.add("is-on");
    });
    list.addEventListener("pointerleave", () => prev.classList.remove("is-on"));
  }

  /* ---------- footer letters ---------- */
  function footerLetters() {
    const mega = document.querySelector(".footer-mega");
    if (!mega) return;
    // keep Thai vowels and tone marks with their consonant
    mega.innerHTML = mega.textContent.match(/\P{M}\p{M}*/gu).map((c, i) => `<span style="--i:${i}">${esc(c)}</span>`).join("");
  }

  /* ---------- boot ---------- */
  clock();
  projectIndex();
  footerLetters();
  progress();
  hero();
  preloader().then(() => {
    cursor();
    magnetic();
    marquee();
    tilt();
    spotlight();
    counters();
    initScramble();
  });
})();
