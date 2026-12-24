/* =========================================================
   PAGES — renders each page's content from window.SITE
   Each page sets <body data-page="..."> to pick a renderer.
   ========================================================= */
(function () {
  "use strict";
  const S = window.SITE;
  const { esc, pad, catLabel, statusTag, ext, initReveal, t } = window.UI;
  const $ = (sel, root = document) => root.querySelector(sel);
  const byId = (id) => S.projects.find((p) => p.id === id);
  const detailUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
  const projectNo = (p) => pad(S.projects.indexOf(p) + 1);

  /* ---------- reusable components ---------- */
  const projectCard = (p, i = 0) => `
    <article class="card reveal" style="--d:${(i % 3) * 80}ms" data-cats="${p.categories.join(" ")}">
      <a class="media" href="${detailUrl(p)}" aria-label="${esc(p.title)} — ${t("viewDetails", "ดูรายละเอียด")}">
        <img src="${p.cover}" alt="${esc(p.title)} preview" loading="lazy" decoding="async">
        <span class="media-label">View Details →</span>
      </a>
      <div class="card-meta"><span>${projectNo(p)} — ${esc(p.type)}</span><span class="mono-num">${p.year ?? ""}</span></div>
      <h3><a href="${detailUrl(p)}">${esc(p.title)}</a></h3>
      <p>${esc(p.summary)}</p>
      <div class="card-foot">
        <div class="tags">${statusTag(p.status)}${p.categories.map((c) => `<span class="tag">${esc(catLabel(c))}</span>`).join("")}</div>
      </div>
    </article>`;

  const linkButtons = (p) => {
    const out = [];
    out.push(`<a class="btn btn--primary" href="${detailUrl(p)}">View Project <span class="arrow" aria-hidden="true">→</span></a>`);
    if (p.live) out.push(`<a class="btn btn--ghost" href="${p.live}" ${ext}>Live Website ↗</a>`);
    if (p.github) out.push(`<a class="btn btn--ghost" href="${p.github}" ${ext}>GitHub ↗</a>`);
    return `<div class="flex wrap-gap">${out.join("")}</div>`;
  };

  const featureRow = (p, i) => `
    <article class="feature">
      <a class="media feature-media reveal-img" href="${detailUrl(p)}" aria-label="${esc(p.title)}">
        <img src="${p.cover}" alt="${esc(p.title)} preview" loading="lazy" decoding="async">
        <span class="media-label">View Project →</span>
      </a>
      <div class="feature-body reveal">
        <div class="feature-num"><b>${pad(i + 1)}</b><span>/ ${esc(p.type)}</span></div>
        <h3 class="h3">${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="tags">${statusTag(p.status)}${p.tools.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${linkButtons(p)}
      </div>
    </article>`;

  const contactBlock = () => `
    <div class="container">
      <span class="eyebrow reveal">Contact</span>
      <h2 class="h1 mt-2 mb-3 reveal">Let's build<br>something <span class="accent">together.</span></h2>
      <p class="lead muted reveal">${t("contactLead", "เปิดรับโอกาสฝึกงานและงานด้าน Web Development, UX/UI และ Creative Technology — ติดต่อได้ทุกช่องทางด้านล่าง")}</p>
      <a class="contact-big mt-3 reveal" href="mailto:${esc(S.contact.email)}">${esc(S.contact.email)}</a>
      <div class="contact-grid">
        <a class="contact-item reveal" href="mailto:${esc(S.contact.email)}"><span><small>Email</small>${t("sendEmail", "ส่งอีเมล")}</span><span aria-hidden="true">↗</span></a>
        ${S.contact.links.map((l, i) => `<a class="contact-item reveal" style="--d:${(i + 1) * 80}ms" href="${l.url}" ${ext}><span><small>${esc(l.label)}</small>${esc(l.handle)}</span><span aria-hidden="true">↗</span></a>`).join("")}
        ${S.contact.github ? `<a class="contact-item reveal" href="${S.contact.github}" ${ext}><span><small>GitHub</small>Repositories</span><span aria-hidden="true">↗</span></a>` : ""}
        ${S.contact.linkedin ? `<a class="contact-item reveal" href="${S.contact.linkedin}" ${ext}><span><small>LinkedIn</small>Profile</span><span aria-hidden="true">↗</span></a>` : ""}
      </div>
    </div>`;

  const sectionHead = (idx, eyebrow, title, desc, action) => `
    <div class="section-head">
      <div>
        <span class="idx reveal">(${idx})</span>
        <span class="eyebrow reveal">${eyebrow}</span>
        <h2 class="h2 mt-2 reveal">${title}</h2>
        ${desc ? `<p class="reveal">${desc}</p>` : ""}
      </div>
      ${action ? `<div class="reveal">${action}</div>` : ""}
    </div>`;

  const zoomImg = (src, caption, group, extraClass = "") => `
    <button class="zoomable media ${extraClass}" type="button" data-lightbox="${group}" data-src="${src}" data-caption="${esc(caption)}" aria-label="${t("zoomLabel", "ขยายภาพ")}: ${esc(caption)}">
      <img src="${src}" alt="${esc(caption)}" loading="lazy" decoding="async">
      <span class="media-label">⤢ ${t("zoom", "ขยายภาพ")}</span>
    </button>`;

  /* ---------- HOME ---------- */
  function home() {
    const featured = S.projects.filter((p) => p.featured);
    $("#featured").innerHTML = `
      <div class="container">
        ${sectionHead("01", "Selected Work", "Featured Projects", t("featuredLead", "ผลงานที่คัดมาแล้ว แต่ละชิ้นแสดงทักษะที่ต่างกัน ทั้งแบรนด์ AI UX และ E-commerce"), `<a class="link-arrow" href="projects.html">All Projects →</a>`)}
        <div class="feature-list">${featured.map(featureRow).join("")}</div>
      </div>`;

    $("#skills").innerHTML = `
      <div class="container">
        ${sectionHead("02", "Capabilities", t("capTitle", "4 ด้านที่ผมทำได้"), t("capLead", "เครื่องมือและทักษะที่ผมใช้ในงานจริง"))}
        <div class="grid grid-4">
          ${S.skillAreas.map((s, i) => `
            <article class="panel skill-card reveal" style="--d:${i * 90}ms">
              <span class="num">${pad(i + 1)}</span>
              <h3 class="h3">${esc(s.title)}</h3>
              <p>${esc(s.desc)}</p>
              <ul>${s.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
            </article>`).join("")}
        </div>
      </div>`;

    const v = S.videos[0];
    const social = byId("social-content");
    $("#video-highlight").innerHTML = `
      <div class="container">
        ${sectionHead("04", "Video & Content", v ? esc(v.title) : "Short-form &amp; Social Content", v ? esc(v.description) : t("videoLead", "คอนเทนต์วิดีโอสั้นและ Social Media ที่ผมทำเอง (Personal Project) ตัดต่อด้วย CapCut และ Premiere Pro"), `<a class="link-arrow" href="video.html">Video Showcase →</a>`)}
        ${v ? videoPlayer(v) : `<div class="social-shots">${social.gallery.map((g, i) => `<div class="reveal-img" style="--d:${i * 100}ms">${zoomImg(g.src, g.caption, "social-home")}</div>`).join("")}</div>`}
      </div>`;

    $("#about-preview").innerHTML = `
      <div class="container">
        <div class="about-grid">
          <div class="about-photo duotone reveal-img"><img src="${S.person.photo}" alt="${esc(S.person.nameTh)}" loading="lazy"></div>
          <div>
            <span class="idx muted reveal">(05)</span><br>
            <span class="eyebrow reveal">About</span>
            <h2 class="h2 mt-2 mb-3 reveal">${t("aboutQuote", 'ผมเชื่อว่าโค้ดที่ดี<br>ควรมาคู่กับ<span class="accent">ภาพที่ดี</span>')}</h2>
            <p class="lead reveal">${esc(S.person.about[0])}</p>
            <p class="muted reveal">${esc(S.person.about[1])}</p>
            <div class="flex wrap-gap mt-3 reveal">
              <a class="btn btn--primary" href="about.html">${t("readMore", "อ่านเพิ่มเติม")} <span class="arrow" aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
      </div>`;

    $("#contact").innerHTML = contactBlock();
  }

  /* ---------- PROJECTS (gallery + filter) ---------- */
  function projects() {
    const params = new URLSearchParams(location.search);
    let active = params.get("cat") || "all";
    if (!S.categories.some((c) => c.id === active)) active = "all";
    const count = (id) => (id === "all" ? S.projects.length : S.projects.filter((p) => p.categories.includes(id)).length);

    $("#filter").innerHTML = S.categories.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === active}">${esc(c.label)} <sup class="mono-num">${pad(count(c.id))}</sup></button>`).join("");
    $("#project-grid").innerHTML = S.projects.map(projectCard).join("");

    const status = $("#filter-status");
    const apply = (cat, push) => {
      active = cat;
      $("#filter").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
      let n = 0;
      $("#project-grid").querySelectorAll(".card").forEach((card) => {
        const show = cat === "all" || card.dataset.cats.split(" ").includes(cat);
        card.hidden = !show;
        if (show) { n++; card.classList.remove("is-in"); requestAnimationFrame(() => card.classList.add("is-in")); }
      });
      status.textContent = t("showing", `แสดง ${n} ผลงาน — ${catLabel(cat)}`, n, catLabel(cat));
      if (push) {
        const u = new URL(location.href);
        cat === "all" ? u.searchParams.delete("cat") : u.searchParams.set("cat", cat);
        history.replaceState(null, "", u);
      }
    };
    $("#filter").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) apply(b.dataset.cat, true); });
    apply(active, false);
  }

  /* ---------- WEB DEVELOPMENT ---------- */
  function web() {
    const list = S.projects.filter((p) => p.categories.includes("web"));
    $("#web-list").innerHTML = list.map((p, i) => { rowN = 0; return `
      <section class="section" id="${p.id}" aria-labelledby="t-${p.id}">
        <div class="container">
          <div class="flex between center wrap-gap mb-2 reveal">
            <span class="eyebrow">${pad(i + 1)} / ${pad(list.length)} — ${esc(p.type)}</span>
            <div class="tags">${statusTag(p.status)}${p.year ? `<span class="tag mono-num">${p.year}</span>` : ""}</div>
          </div>
          <h2 class="h2 reveal" id="t-${p.id}">${esc(p.title)}</h2>
          <p class="muted mt-1 reveal">${esc(p.subtitle)}</p>
          <div class="cs-cover reveal-img">${zoomImg(p.cover, p.title, "web-" + p.id, "media--natural")}</div>
          <div class="mt-3">
            ${csRow("Overview", p.overview)}
            ${csRow("Objective", p.objective)}
            ${csRow("Design Concept", p.concept)}
            ${p.process ? csRow("Development Process", `<ul>${p.process.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`, true) : ""}
            ${csRow("Technology Stack", `<div class="stack">${p.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`, true)}
            ${csRow("Challenges", p.challenges)}
            ${csRow("Results", p.result)}
          </div>
          <div class="flex wrap-gap mt-2 reveal">${linkButtons(p)}</div>
        </div>
      </section>`; }).join("");
  }

  let rowN = 0;
  function csRow(title, body, raw = false) {
    if (!body) return "";
    rowN++;
    return `
      <div class="cs-row reveal">
        <h2><span class="mono-num">${pad(rowN)}</span>${esc(title)}</h2>
        <div class="prose">${raw ? body : `<p>${esc(body)}</p>`}</div>
      </div>`;
  }

  /* ---------- GRAPHIC (masonry + lightbox + filter) ---------- */
  function graphic() {
    const cats = ["All", ...new Set(S.graphics.map((g) => g.category))];
    $("#g-filter").innerHTML = cats.map((c, i) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
    $("#masonry").innerHTML = S.graphics.map((g, i) => `
      <figure class="reveal" style="--d:${(i % 3) * 80}ms" data-cat="${esc(g.category)}">
        ${zoomImg(g.src, g.title, "graphic")}
        <figcaption><b>${esc(g.title)}</b><span>${esc(g.category)}</span></figcaption>
      </figure>`).join("");
    $("#g-filter").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $("#g-filter").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      $("#masonry").querySelectorAll("figure").forEach((f) => {
        const show = b.dataset.cat === "All" || f.dataset.cat === b.dataset.cat;
        f.hidden = !show;
        f.querySelector("[data-lightbox]").dataset.lightbox = show ? "graphic" : "graphic-hidden";
      });
    });
  }

  /* ---------- VIDEO ---------- */
  function videoPlayer(v) {
    const media = v.type === "youtube"
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.src)}" title="${esc(v.title)}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>`
      : `<video controls preload="none" playsinline ${v.poster ? `poster="${v.poster}"` : ""} aria-label="${esc(v.title)}"><source src="${v.src}" type="video/mp4">${t("noVideo", "เบราว์เซอร์ของคุณไม่รองรับวิดีโอ")}</video>`;
    const ratio = v.ratio ? ` style="aspect-ratio:${esc(v.ratio)}"` : "";
    return `<div class="video-player video-player--${v.orientation || "landscape"} reveal"${ratio}>${media}</div>`;
  }

  const videoMeta = (v) => `
    <div class="tags">${statusTag(v.status)}${v.duration ? `<span class="tag mono-num">${esc(v.duration)}</span>` : ""}${v.format ? `<span class="tag">${esc(v.format)}</span>` : ""}${(v.software || []).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>`;

  // only one video plays at a time
  document.addEventListener("play", (e) => {
    if (e.target.tagName !== "VIDEO") return;
    document.querySelectorAll("video").forEach((o) => { if (o !== e.target) o.pause(); });
  }, true);

  function video() {
    const vids = S.videos;
    const social = byId("social-content");
    let html = "";
    if (vids.length) {
      const [feat, ...rest] = vids;
      rowN = 0;
      html += `
        <section class="section"><div class="container">
          <div class="flex between center wrap-gap mb-2 reveal"><span class="eyebrow">01 — Featured Video</span>${videoMeta(feat)}</div>
          <h2 class="h2 mb-3 reveal">${esc(feat.title)}</h2>
          ${videoPlayer(feat)}
          <div class="mt-3">
            ${csRow("Project Description", feat.description)}
            ${csRow("Creative Concept", feat.concept)}
            ${feat.process && feat.process.length ? csRow("Production Process", `<ul>${feat.process.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`, true) : ""}
            ${feat.software && feat.software.length ? csRow("Editing Software", `<div class="stack">${feat.software.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`, true) : ""}
          </div>
        </div></section>`;
      if (rest.length) {
        html += `
        <section class="section"><div class="container">
          ${sectionHead("02", "More Videos", "Clips &amp; Edits", t("moreVideosLead", "คลิปตัดต่ออื่น ๆ ทั้งคอนเทนต์แนวตั้งและคลิปเกมเพลย์ — กดเล่นได้ทันที"))}
          <div class="video-grid">
            ${rest.map((v, i) => `
              <article class="video-card video-card--${v.orientation || "landscape"} reveal" style="--d:${i * 100}ms">
                ${videoPlayer(v)}
                <div>
                  <span class="muted mono-num" style="font-size:13px">${pad(i + 2)}</span>
                  <h3 class="h3 mt-1 mb-2">${esc(v.title)}</h3>
                  <p class="muted">${esc(v.description)}</p>
                  ${videoMeta(v)}
                </div>
              </article>`).join("")}
          </div>
        </div></section>`;
      }
    }
    html += `
      <section class="section"><div class="container">
        ${sectionHead(pad(Math.min(vids.length, 2) + 1), "Personal Project", "Short-form &amp; Social Media", esc(social.overview))}
        <div class="social-shots">${social.gallery.map((g, i) => `<div class="reveal-img" style="--d:${i * 100}ms">${zoomImg(g.src, g.caption, "social")}</div>`).join("")}</div>
        <div class="cs-row mt-3 reveal" style="border-top:0">
          <h2><span>✦</span>Editing Software</h2>
          <div class="stack">${social.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>
        <div class="channel-list mt-2">
          ${S.channels.map((c) => `<a class="channel reveal" href="${c.url}" ${ext}><span><small>${esc(c.label)} · ${esc(c.note)}</small><span class="h4">${esc(c.handle)}</span></span><span aria-hidden="true">↗</span></a>`).join("")}
        </div>
        ${vids.length ? "" : `<p class="notice mt-3 reveal">${t("videoNotice", "กำลังรวบรวมไฟล์วิดีโอผลงานตัดต่อ (Music Video / Motion Graphics) เพื่อเพิ่มในหน้านี้ ระหว่างนี้ดูคอนเทนต์ล่าสุดได้จากช่องทางด้านบน")}</p>`}
      </div></section>`;
    $("#video-content").innerHTML = html;
  }

  /* ---------- ABOUT ---------- */
  function about() {
    $("#about-photo").innerHTML = `<img src="${S.person.photo}" alt="${esc(S.person.nameTh)}">`;
    $("#about-text").innerHTML = S.person.about.map((t, i) => `<p class="${i === 0 ? "lead" : "muted"} reveal">${esc(t)}</p>`).join("");
    $("#objective").textContent = S.person.objective;
    $("#education").innerHTML = S.education.map((e) => `
      <li class="reveal"><span class="when ${e.now ? "now" : ""} mono-num">${esc(e.when)}</span><div><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p></div></li>`).join("");
    const group = (title, arr) => `
      <div class="skill-group reveal"><h3>${title}</h3><div class="stack">${arr.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>`;
    $("#skill-groups").innerHTML =
      group("Technical Skills", S.skills.technical) +
      group("Creative Skills", S.skills.creative) +
      group("Software &amp; Tools", S.skills.tools) +
      group("Interests", S.skills.interests);
    $("#contact").innerHTML = contactBlock();
  }

  /* ---------- PROJECT DETAIL (case study) ---------- */
  function project() {
    const id = new URLSearchParams(location.search).get("id");
    const p = byId(id);
    const root = $("#case");
    if (!p) {
      root.innerHTML = `<section class="page-hero"><div class="container"><span class="eyebrow">404</span><h1 class="h1">${t("notFound", "ไม่พบผลงานนี้")}</h1><a class="btn btn--primary" href="projects.html">${t("backToProjects", "กลับไปหน้า Projects →")}</a></div></section>`;
      return;
    }
    document.title = `${p.title} — ${S.person.name}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", p.summary);

    rowN = 0;
    const idx = S.projects.indexOf(p);
    const prev = S.projects[(idx - 1 + S.projects.length) % S.projects.length];
    const next = S.projects[(idx + 1) % S.projects.length];
    const related = S.projects.filter((x) => x !== p && x.categories.some((c) => p.categories.includes(c))).slice(0, 3);
    const relatedList = related.length ? related : S.projects.filter((x) => x !== p).slice(0, 3);

    root.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <a class="link-arrow reveal" href="projects.html">← All Projects</a>
          <div class="mt-3 reveal"><span class="eyebrow">Case Study ${projectNo(p)} — ${esc(p.type)}</span></div>
          <h1 class="h1 reveal">${esc(p.title)}</h1>
          <p class="lead reveal">${esc(p.summary)}</p>
          <dl class="page-hero-meta reveal">
            <div><dt>Type</dt><dd>${esc(p.type)}</dd></div>
            <div><dt>Category</dt><dd>${p.categories.map(catLabel).map(esc).join(", ")}</dd></div>
            ${p.status ? `<div><dt>Project</dt><dd class="accent">${esc(S.statusLabels[p.status])}</dd></div>` : ""}
            ${p.year ? `<div><dt>Year</dt><dd class="mono-num">${p.year}</dd></div>` : ""}
            ${p.role ? `<div><dt>Role</dt><dd>${esc(p.role)}</dd></div>` : ""}
          </dl>
          <div class="flex wrap-gap mt-3 reveal">
            ${p.live ? `<a class="btn btn--primary" href="${p.live}" ${ext}>Live Website <span class="arrow" aria-hidden="true">↗</span></a>` : ""}
            ${p.github ? `<a class="btn btn--ghost" href="${p.github}" ${ext}>GitHub ↗</a>` : ""}
            ${p.files ? `<a class="btn btn--ghost" href="${p.files}" ${ext}>Project Files ↗</a>` : ""}
          </div>
          <div class="cs-cover reveal-img">${zoomImg(p.cover, p.title, "case", "media--natural")}</div>
        </div>
      </section>
      <section class="section--tight">
        <div class="container">
          ${p.stats ? csRow("Key Numbers", `<div class="stats">${p.stats.map((s) => `<div class="stat"><b class="mono-num ${s.accent ? "accent" : ""}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>`, true) : ""}
          ${csRow("Project Overview", p.overview)}
          ${csRow("Project Objective", p.objective)}
          ${csRow("Creative Concept", p.concept)}
          ${p.process ? csRow("Design & Development Process", `<ul>${p.process.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`, true) : ""}
          ${csRow("Tools & Technologies", `<div class="stack">${p.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`, true)}
          ${p.table ? csRow("Experiment Results", `<div class="table-scroll"><table class="data-table"><thead><tr>${p.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${p.table.rows.map((r) => `<tr class="${r[3] ? "best" : ""}"><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></div>`, true) : ""}
          ${csRow("Challenges", p.challenges)}
          ${csRow("Final Result", p.result)}
          ${p.skills ? csRow("Skills Gained", `<div class="stack">${p.skills.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`, true) : ""}
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${sectionHead(pad(rowN + 1), "Gallery", "Screenshots", t("galleryLead", "คลิกที่ภาพเพื่อดูขนาดใหญ่"))}
          <div class="gallery-grid">${p.gallery.map((g, i) => `<figure class="reveal" style="--d:${(i % 2) * 80}ms; margin:0 0 var(--gap)">${zoomImg(g.src, g.caption, "gallery").replace('class="zoomable media ', 'class="zoomable media media--natural ')}<figcaption class="muted mt-1" style="font-size:14px">${esc(g.caption)}</figcaption></figure>`).join("")}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${sectionHead(pad(rowN + 2), "More Work", "Related Projects", null, `<a class="link-arrow" href="projects.html">All Projects →</a>`)}
          <div class="grid grid-3">${relatedList.map(projectCard).join("")}</div>
          <div class="project-nav mt-4">
            <a class="panel reveal" href="${detailUrl(prev)}"><span class="muted">← Previous</span><div class="h4 mt-1">${esc(prev.title)}</div></a>
            <a class="panel reveal" href="${detailUrl(next)}" style="text-align:right"><span class="muted">Next →</span><div class="h4 mt-1">${esc(next.title)}</div></a>
          </div>
        </div>
      </section>`;
  }

  /* ---------- boot ---------- */
  const pages = { home, projects, web, graphic, video, about, project };
  const page = document.body.dataset.page;
  if (pages[page]) pages[page]();
  initReveal();
})();
