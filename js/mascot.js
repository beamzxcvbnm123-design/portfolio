/* =========================================================
   MASCOT — pixel character in the bottom-right corner
   • ภาพ: assets/img/mascot.png (12 เฟรมเรียงซ้ายไปขวา)
   • แก้คำพูดได้ที่ GREETING / LINES ด้านล่าง
   • ผู้ชมซ่อนได้ด้วยปุ่ม × และเปิดคืนที่ท้ายเว็บ (Mascot: Off)
   • เมื่อปิด Motion: ยังเปลี่ยนท่าและกะพริบตา แต่ไม่วิ่งหรือเด้ง
   ========================================================= */
(function () {
  "use strict";
  const { lang, reduceMotion: calm } = window.UI;
  const say2 = (th, en) => (lang === "en" ? en : th);
  const F = { stand: 0, blink: 1, wave: 2, peace: 3, run1: 4, run2: 5, jump: 6, laptop: 7, drink: 8, music: 9, camera: 10, sleep: 11 };

  const GREETING = {
    home: ["wave", say2("สวัสดีครับ! ยินดีต้อนรับ", "Hi! Welcome to my portfolio")],
    projects: ["laptop", say2("ลองกดดูผลงานแต่ละชิ้นได้เลย", "Pick any project to see more")],
    project: ["laptop", say2("ชิ้นนี้ตั้งใจทำมากครับ", "I put a lot into this one")],
    web: ["laptop", say2("เว็บพวกนี้ผมลงมือทำเอง", "I built these websites")],
    graphic: ["camera", say2("กดที่ภาพเพื่อดูใหญ่ ๆ ได้นะ", "Click an image to enlarge it")],
    video: ["music", say2("กดเล่นวิดีโอได้เลยครับ", "Press play and enjoy")],
    about: ["peace", say2("มาทำความรู้จักกันครับ", "Nice to meet you!")],
  };
  const LINES = [
    ["jump", say2("เย้! กดโดนผมด้วย", "Yay! You found me")],
    ["laptop", say2("ขอเขียนโค้ดแป๊บนะ", "Just writing some code")],
    ["camera", say2("ยิ้มหน่อยครับ แชะ!", "Say cheese!")],
    ["drink", say2("พักดื่มอะไรหน่อย", "Quick drink break")],
    ["music", say2("ฟังเพลงไป ทำงานไป", "Music on, work on")],
    ["peace", say2("ขอบคุณที่แวะมานะครับ", "Thanks for stopping by")],
  ];

  let hidden = false;
  try { hidden = localStorage.getItem("kt-mascot") === "off"; } catch (e) { /* storage blocked */ }

  const el = document.createElement("div");
  el.className = "mascot";
  el.innerHTML = `
    <div class="mascot-bubble" role="status"></div>
    <button class="mascot-body" type="button" aria-label="${say2("มาสคอต กดเพื่อคุยด้วย", "Mascot, click to talk")}"><span class="mascot-sprite"></span></button>
    <button class="mascot-close" type="button" aria-label="${say2("ซ่อนมาสคอต", "Hide mascot")}">×</button>`;
  const bubble = el.querySelector(".mascot-bubble");
  const body = el.querySelector(".mascot-body");
  const sprite = el.querySelector(".mascot-sprite");
  document.body.append(el);

  /* ---------- playing frames: starting a clip cancels the one before ---------- */
  let clip = 0, bubbleTimer = 0, x = 0, sleeping = false, lastActive = Date.now();
  const frame = (name) => { sprite.style.setProperty("--f", F[name]); };
  const rand = (a, b) => a + Math.random() * (b - a);

  async function play(steps) {
    const me = ++clip;
    for (const [name, ms] of steps) {
      frame(name);
      await new Promise((r) => setTimeout(r, ms));
      if (me !== clip) return false;
    }
    return true;
  }
  const repeat = (steps, n) => Array.from({ length: n }, () => steps).flat();
  const steps = (pose) =>
    pose === "wave" ? repeat([["wave", 320], ["stand", 220]], 4)
    : pose === "jump" ? [["jump", 1100], ["peace", 1300]]
    : [[pose, 4200]];

  function speak(text) {
    bubble.textContent = text;
    el.classList.add("is-talking");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => el.classList.remove("is-talking"), 3800);
  }
  async function act(pose, text) {
    settle();
    if (text) speak(text);
    body.classList.remove("is-hop");
    if (pose === "jump" && !calm) { void body.offsetWidth; body.classList.add("is-hop"); }
    if (await play(steps(pose))) idle();
  }

  /* ---------- running along the bottom edge ---------- */
  function settle() { // stop where we are if a run gets interrupted
    x = new DOMMatrix(getComputedStyle(el).transform).m41;
    el.style.transition = "none";
    el.style.transform = `translateX(${x}px)`;
    body.classList.remove("is-left");
  }
  async function run() {
    const range = innerWidth > 900 ? Math.min(360, innerWidth * 0.3) : 0;
    const to = x < -range / 2 ? 0 : -rand(range * 0.6, range);
    const dist = Math.abs(to - x);
    if (dist < 40) return idle();
    const cycles = Math.max(2, Math.round(dist / 45));
    body.classList.toggle("is-left", to < x);
    void el.offsetWidth;
    el.style.transition = `transform ${cycles * 260}ms linear`;
    el.style.transform = `translateX(${to}px)`;
    x = to;
    const done = await play(repeat([["run1", 130], ["run2", 130]], cycles));
    if (done) { body.classList.remove("is-left"); idle(); }
  }

  /* ---------- idle life: blink, sometimes do something, fall asleep ---------- */
  async function idle() {
    sleeping = false;
    for (let i = 0, n = Math.round(rand(2, 4)); i < n; i++) {
      if (!(await play([["stand", rand(1600, 3600)], ["blink", 150]]))) return;
    }
    if (Date.now() - lastActive > 45000) { sleeping = true; el.classList.add("is-asleep"); frame("sleep"); return; }
    if (!calm && Math.random() < 0.5) return run();
    act(["laptop", "drink", "music", "camera", "peace"][Math.floor(Math.random() * 5)]);
  }
  function active() {
    lastActive = Date.now();
    if (!sleeping || hidden) return;
    el.classList.remove("is-asleep");
    act("wave");
  }
  ["pointermove", "pointerdown", "keydown", "scroll"].forEach((t) => addEventListener(t, active, { passive: true }));

  /* ---------- talking ---------- */
  let line = 0;
  body.addEventListener("click", () => act(...LINES[line++ % LINES.length]));
  const contact = document.getElementById("contact");
  if (contact) {
    const io = new IntersectionObserver((ents) => {
      if (hidden || !ents[0].isIntersecting) return;
      io.disconnect();
      act("wave", say2("สนใจร่วมงานกัน ทักมาได้เลยครับ", "Want to work together? Say hi!"));
    }, { rootMargin: "0px 0px -40% 0px" });
    io.observe(contact);
  }

  /* ---------- show / hide ---------- */
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "motion-toggle";
  document.querySelector(".site-footer nav").append(toggle);
  function show(on) {
    hidden = !on;
    el.hidden = hidden;
    toggle.innerHTML = `Mascot: <b>${on ? "On" : "Off"}</b>`;
    toggle.setAttribute("aria-pressed", String(on));
    if (on) idle(); else clip++;
  }
  function choose(on) {
    try { localStorage.setItem("kt-mascot", on ? "on" : "off"); } catch (e) { /* ignore */ }
    show(on);
    if (on) act("jump", say2("กลับมาแล้วครับ!", "I'm back!"));
  }
  toggle.addEventListener("click", () => choose(hidden));
  el.querySelector(".mascot-close").addEventListener("click", () => { choose(false); });

  show(!hidden);
  const hello = GREETING[document.body.dataset.page];
  if (!hidden && hello) setTimeout(() => { if (!hidden && !el.classList.contains("is-talking")) act(...hello); }, 1800);
})();
