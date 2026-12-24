/* =========================================================
   MAIN — shared layout (header, menu, footer), motion, lightbox
   ========================================================= */
(function () {
  "use strict";

  const S = window.SITE;
  const { t, lang, setLang } = window.I18N;
  /* motion preference: the visitor's own choice (footer toggle) wins,
     otherwise follow the system "reduce motion" setting */
  let motionChoice = null;
  try { motionChoice = localStorage.getItem("kt-motion"); } catch (e) { /* storage blocked */ }
  const systemReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reduceMotion = motionChoice ? motionChoice === "off" : systemReduce;
  document.documentElement.classList.toggle("reduce-motion", reduceMotion);

  const NAV = [
    { href: "index.html", label: "Home" },
    { href: "projects.html", label: "Projects" },
    { href: "web.html", label: "Web" },
    { href: "graphic.html", label: "Graphic" },
    { href: "video.html", label: "Video" },
    { href: "about.html", label: "About" },
  ];

  /* ---------- helpers (exported for pages.js) ---------- */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const catLabel = (id) => (S.categories.find((c) => c.id === id) || {}).label || id;
  const statusTag = (st) => (st && S.statusLabels[st] ? `<span class="tag tag--accent">${esc(S.statusLabels[st])}</span>` : "");
  const ext = 'target="_blank" rel="noopener noreferrer"';
  window.UI = { esc, pad, catLabel, statusTag, ext, reduceMotion, t, lang };

  const current = (location.pathname.split("/").pop() || "index").toLowerCase().replace(/(\.html)?$/, ".html");
  const isCurrent = (href) => current === href || (current === "project.html" && href === "projects.html");

  /* ---------- TH / EN switch ---------- */
  const langSwitch = (extra = "") => `
    <button class="lang-switch ${extra}" type="button" data-lang-switch
      aria-label="${lang === "en" ? "เปลี่ยนเป็นภาษาไทย" : "Switch to English"}" lang="${lang === "en" ? "th" : "en"}">
      <span class="${lang === "th" ? "is-on" : ""}">TH</span><i aria-hidden="true">/</i><span class="${lang === "en" ? "is-on" : ""}">EN</span>
    </button>`;
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-lang-switch]")) setLang(lang === "en" ? "th" : "en");
  });

  /* ---------- header ---------- */
  function renderHeader() {
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="${esc(S.person.name)} — Home">
          <span class="brand-mark">${esc(S.person.short)}</span>
          <span class="brand-name">${esc(S.person.name)}<small>Creative Technologist</small></span>
        </a>
        <nav class="nav" aria-label="Main">
          ${NAV.map((n, i) => `<a href="${n.href}" ${isCurrent(n.href) ? 'aria-current="page"' : ""}><sup>${pad(i + 1)}</sup>${n.label}</a>`).join("")}
          ${langSwitch()}
          <a class="btn btn--primary btn--sm nav-cta" href="index.html#contact">Contact <span class="arrow" aria-hidden="true">→</span></a>
        </nav>
        <div class="header-tools">
          ${langSwitch("lang-switch--mobile")}
          <button class="menu-btn" type="button" aria-label="${t("menuOpen", "เปิดเมนู")}" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
        </div>
      </div>`;
    document.body.prepend(header);

    const menu = document.createElement("div");
    menu.className = "mobile-menu";
    menu.id = "mobile-menu";
    menu.setAttribute("aria-hidden", "true");
    menu.innerHTML = `
      <ol>
        ${NAV.map((n, i) => `<li><a href="${n.href}" ${isCurrent(n.href) ? 'aria-current="page"' : ""}><span>${pad(i + 1)}</span>${n.label}</a></li>`).join("")}
        <li><a href="index.html#contact"><span>${pad(NAV.length + 1)}</span>Contact</a></li>
      </ol>
      <div class="meta"><a href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a><br>${esc(S.person.location)}</div>`;
    header.after(menu);

    const skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = t("skip", "ข้ามไปยังเนื้อหา");
    document.body.prepend(skip);

    const btn = header.querySelector(".menu-btn");
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? t("menuClose", "ปิดเมนู") : t("menuOpen", "เปิดเมนู"));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    btn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); btn.focus(); } });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

    // scrolled + hide-on-scroll-down
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 20);
      const menuOpen = document.body.classList.contains("menu-open");
      header.classList.toggle("is-hidden", !menuOpen && y > 400 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML = `
      <div class="wrap">
        <span>© ${new Date().getFullYear()} ${esc(S.person.name)} · ${esc(S.person.role)}</span>
        <nav aria-label="Footer">
          ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join("")}
          <a href="#top" data-top>Back to top ↑</a>
          <button type="button" class="motion-toggle" data-motion aria-pressed="${!reduceMotion}">Motion: <b>${reduceMotion ? "Off" : "On"}</b></button>
        </nav>
      </div>
      <div class="footer-mega" aria-hidden="true">${esc(S.person.name.split(" ")[0])}</div>`;
    document.body.append(f);
    f.querySelector("[data-motion]").addEventListener("click", () => {
      try { localStorage.setItem("kt-motion", reduceMotion ? "on" : "off"); } catch (e) { /* ignore */ }
      location.reload();
    });
    f.querySelector("[data-top]").addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal(root = document) {
    const els = root.querySelectorAll(".reveal:not(.is-in), .reveal-img:not(.is-in), .text-reveal:not(.is-in)");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    // .reveal-img starts fully clipped (clip-path), and Chrome counts a fully
    // clipped element as never visible, so watch its parent box instead.
    const owners = new Map(); // watched element -> elements to reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        (owners.get(en.target) || []).forEach((el) => el.classList.add("is-in"));
        owners.delete(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    els.forEach((el) => {
      const watch = el.classList.contains("reveal-img") && el.parentElement ? el.parentElement : el;
      if (!owners.has(watch)) { owners.set(watch, []); io.observe(watch); }
      owners.get(watch).push(el);
    });
  }
  window.UI.initReveal = initReveal;

  /* ---------- page transition ---------- */
  function initTransitions() {
    const veil = document.createElement("div");
    veil.className = "page-transition";
    veil.setAttribute("aria-hidden", "true");
    document.body.append(veil);
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("is-loaded")));
    window.addEventListener("pageshow", (e) => { if (e.persisted) document.documentElement.classList.remove("is-leaving"); });

    // internal page link? (same site, not a new tab, not an in-page anchor)
    const internal = (a) => {
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return null;
      let url;
      try { url = new URL(a.href, location.href); } catch (err) { return null; }
      if (url.origin !== location.origin || !/^(https?|file):$/.test(url.protocol)) return null;
      if (url.pathname === location.pathname && url.search === location.search) return null; // same page / anchor
      return url;
    };

    // fetch the next page while the pointer is on its link, so clicks open instantly
    const fetched = new Set();
    const prefetch = (e) => {
      const a = e.target.closest && e.target.closest("a");
      const url = internal(a);
      if (!url || url.protocol === "file:") return;
      const key = url.pathname;
      if (fetched.has(key)) return;
      fetched.add(key);
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = url.href;
      document.head.append(l);
    };
    document.addEventListener("pointerover", prefetch, { passive: true });
    document.addEventListener("touchstart", prefetch, { passive: true });

    if (reduceMotion) return;
    let leaving = false;
    window.addEventListener("pageshow", () => { leaving = false; }); // back/forward cache
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const a = e.target.closest("a");
      if (!internal(a)) return;
      e.preventDefault();
      if (leaving) return; // a second click while already leaving
      leaving = true;
      document.documentElement.classList.add("is-leaving");
      setTimeout(() => { location.href = a.href; }, 200);
      // if navigation is cancelled (e.g. a download), give the page back
      setTimeout(() => { leaving = false; document.documentElement.classList.remove("is-leaving"); }, 3000);
    });
  }

  /* ---------- lightbox (any [data-lightbox] button with data-src) ---------- */
  function initLightbox() {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", t("lbLabel", "ดูภาพขนาดใหญ่"));
    lb.innerHTML = `
      <div class="lightbox-bar"><span class="lb-count mono-num"></span><button class="lb-btn lb-close" type="button" aria-label="${t("lbClose", "ปิด")}">✕</button></div>
      <div class="lightbox-stage">
        <button class="lb-btn lb-prev" type="button" aria-label="${t("lbPrev", "ภาพก่อนหน้า")}">←</button>
        <img alt="">
        <button class="lb-btn lb-next" type="button" aria-label="${t("lbNext", "ภาพถัดไป")}">→</button>
      </div>
      <div class="lightbox-caption"></div>`;
    document.body.append(lb);
    const img = lb.querySelector("img");
    const cap = lb.querySelector(".lightbox-caption");
    const count = lb.querySelector(".lb-count");
    let items = [], idx = 0, opener = null;

    const show = (i) => {
      idx = (i + items.length) % items.length;
      const it = items[idx];
      img.src = it.dataset.src;
      img.alt = it.dataset.caption || "";
      cap.textContent = it.dataset.caption || "";
      count.textContent = `${pad(idx + 1)} / ${pad(items.length)}`;
      const multi = items.length > 1;
      lb.querySelector(".lb-prev").hidden = !multi;
      lb.querySelector(".lb-next").hidden = !multi;
    };
    const open = (el) => {
      const group = el.dataset.lightbox;
      items = [...document.querySelectorAll(`[data-lightbox="${CSS.escape(group)}"]`)];
      opener = el;
      show(items.indexOf(el));
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    };
    const close = () => {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (opener) opener.focus();
    };
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-lightbox]");
      if (t) { e.preventDefault(); open(t); }
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", () => show(idx - 1));
    lb.querySelector(".lb-next").addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox-stage")) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "Tab") { // focus trap
        const f = [...lb.querySelectorAll("button:not([hidden])")];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // swipe on touch
    let sx = null;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50 && items.length > 1) show(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* ---------- boot ---------- */
  document.documentElement.id = "top";
  renderHeader();
  renderFooter();
  initTransitions();
  initLightbox();
  document.addEventListener("DOMContentLoaded", () => initReveal());
  if (document.readyState !== "loading") initReveal();
})();
