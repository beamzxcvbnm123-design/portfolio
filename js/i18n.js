/* =========================================================
   I18N — Thai / English
   ---------------------------------------------------------
   • เนื้อหาภาษาไทยอยู่ใน data.js และในไฟล์ HTML ตามเดิม
   • ไฟล์นี้เก็บ "ฉบับภาษาอังกฤษ" ไว้ทั้งหมด:
       EN_DATA  → แปลของ data.js (โครงสร้างเดียวกัน, ลำดับเดียวกัน)
       EN_UI    → ข้อความในหน้าเว็บ (ปุ่ม, หัวข้อ, คำอธิบาย)
   • แก้ข้อความไทย → แก้ใน data.js / HTML
     แก้ข้อความอังกฤษ → แก้ในไฟล์นี้
   • ลิงก์ภาษาอังกฤษโดยตรง: เติม ?lang=en ท้าย URL
   ========================================================= */
(function () {
  "use strict";

  /* ---------- which language ---------- */
  const KEY = "kt-lang";
  let lang = null;
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "th" || q === "en") { lang = q; localStorage.setItem(KEY, q); }
    else lang = localStorage.getItem(KEY);
  } catch (e) { /* storage blocked */ }
  if (lang !== "th" && lang !== "en") {
    // first visit: follow the browser; Thai browsers get Thai, everyone else English
    const langs = navigator.languages || [navigator.language || ""];
    lang = langs.some((l) => /^th\b/i.test(l)) ? "th" : "en";
  }
  document.documentElement.lang = lang;
  document.documentElement.classList.add("lang-" + lang);

  /* ---------- English: site data (mirrors data.js) ---------- */
  const EN_DATA = {
    person: {
      status: "3rd-year student · Open to internships / work",
      intro:
        "A Creative Media Technology student majoring in Full-Stack Web Development, working where code, design and AI meet — from building my own clothing brand to training a model that recognises Thai food from photos.",
      about: [
        "I'm a 3rd-year student in Creative Media Technology, majoring in Full-Stack Web Development, at Rajamangala University of Technology Thanyaburi. I have a foundation in web development, and I'm interested in building websites alongside graphic design and UX/UI.",
        "I use AI tools and prompt writing together with code to create smooth digital experiences. I set the direction, review the work and decide on the changes myself.",
        "Outside class, I run the social media of a clothing brand, take photos and edit videos. I work well under pressure, handle the unexpected calmly, and I'm ready to learn from real work.",
      ],
      objective:
        "Looking for an internship or a first role where I can use both web development skills (Frontend / Web Development) and creative skills (UX/UI, graphics, video), learn from a real team and grow into a Creative Technologist.",
    },
    contact: {
      links: [{}, {}, { label: "Contact page" }],
    },
    projects: [
      {
        summary:
          "A gothic streetwear brand I created myself: 25 designs in 4 chapters, with a lookbook website written in HTML, CSS and JavaScript.",
        overview:
          "LOVE is a gothic streetwear brand I designed myself. The graphics blend \"love\" with \"darkness\", using Blackletter type, violet light, chrome crosses and halftone leopard print.",
        objective:
          "Make visitors feel they are looking at a real brand, not just one shirt photo after another, and use the site as the brand's portfolio.",
        concept:
          "Inspired by streetwear brand sites, mock-up showcases and fashion magazines. The collection is arranged in 4 chapters (Glow, Chrome Faith, Wild, Welcome to LOVE), each with its own mood, under the idea \"One mark, four moods\".",
        process: [
          "Organised the 25-piece collection (8 hoodies, 17 T-shirts) into 4 themed chapters",
          "Prepared the images: removed backgrounds and page numbers and upscaled them for sharpness, without altering the shirt graphics at all",
          "Built the site with HTML, CSS and JavaScript — every chapter has its own layout, a zoomable image viewer, and it works on both desktop and mobile",
          "Tested every part and fixed the bugs found until everything worked",
          "Developed together with AI (Claude): I set the concept, reviewed the work and directed the fixes",
        ],
        challenges:
          "The product images had to be clean and sharp enough for the web without changing the original graphics, and the 4 chapters needed different moods while still feeling like one brand.",
        result:
          "A working portfolio website for the LOVE brand. Every image is sharp and clean and true to the original design, and visitors get a clear sense of the brand. It can later be extended with contact channels and grown into an online store.",
        stats: [
          { label: "pieces in the collection" },
          { label: "hoodies" },
          { label: "T-shirts" },
          { label: "chapters" },
        ],
        gallery: [
          {},
          { caption: "Chapter I — Glow: colourway options" },
          {},
        ],
      },
      {
        summary:
          "A website that guesses Thai dishes from a photo using MobileNetV2. It recognises 10 dishes; the best experiment reached 93.45% accuracy.",
        overview:
          "A study and experiment in applying AI to learn and classify images of Thai food: training a model to recognise dishes from photos, then putting it to use through a website.",
        objective:
          "Have the AI classify Thai dishes from photos accurately, and let users try it themselves on the web.",
        concept:
          "Use transfer learning from MobileNetV2 instead of building a CNN from scratch, then compare several approaches systematically. On the website the user just uploads a photo; everything is processed on the user's own device and the photo is never sent anywhere.",
        process: [
          "Prepared an image dataset of 10 Thai dishes, such as pad thai, tom yum goong, som tam, green curry and khao man gai",
          "Built my own CNN as a baseline for comparison",
          "Experimented with a frozen MobileNetV2, added colour and lighting data augmentation, and fine-tuned the last 40 layers",
          "Evaluated on a 290-image test set and summarised the results",
          "Built the website to upload a photo (JPG / PNG / WebP) and show the prediction",
        ],
        challenges:
          "My own CNN reached only 56.55% accuracy, so I switched to transfer learning and changed one variable at a time to find the approach that worked best.",
        result:
          "An AI model that classifies 10 Thai dishes; the best experiment reached 93.45% accuracy, and the model can be tried out on the website.",
        stats: [
          { label: "Best test accuracy (Exp2)" },
          { label: "Baseline CNN" },
          { label: "dishes" },
          { label: "images in the test set" },
        ],
        table: {
          head: ["Experiment", "What changed", "Test %"],
          rows: [
            [null, "Own CNN"],
            [null, "Frozen MobileNetV2"],
            [null, "Added colour/lighting augmentation"],
            [null, "Fine-tuned last 40 layers"],
          ],
        },
        gallery: [
          { caption: "Upload page and the 10 dishes it can recognise" },
          { caption: "Prediction: green curry" },
          { caption: "Prediction: pad thai" },
        ],
      },
      {
        summary:
          "An interactive web platform for learning basic creative and mass-communication vocabulary, made for Creative Media Technology students.",
        overview:
          "An interactive web platform built to support learning basic creative and mass-communication vocabulary for Creative Media Technology students.",
        objective: "Let learners study vocabulary and review on their own through the website.",
        concept:
          "Designed to make vocabulary practice feel like play: a mascot, a level-based learning path, daily missions, and quizzes with a listen button. Words are grouped into Graphic Design, UX/UI Design and Web Development.",
        process: [
          "Designed and built the website to look good and be easy to use",
          "Built the vocabulary display with explanations",
          "Designed learning activities that let users interact with the site",
          "Organised content into categories so words are easy to study and find",
          "Tested the site and refined how it displays",
        ],
        result:
          "A live, working interactive web platform with user accounts to save progress, helping students access the content and review vocabulary on their own.",
        stats: [
          { label: "words in the library" },
          { label: "main categories + extras" },
          { label: "difficulty levels" },
        ],
        gallery: [
          { caption: "Welcome page with the mascot" },
          { caption: "Dashboard: vocabulary categories, daily missions and XP" },
          { caption: "Level-based learning path" },
          { caption: "Quiz with a listen button" },
        ],
      },
      {
        summary:
          "Group project: a WordPress online store for a Vintage, Y2K and Gothic clothing brand, with product categories, a cart and checkout.",
        overview:
          "An online store for distinctive fashion, focused on Vintage, Y2K and Gothic clothing. It was a group project, and I took part in building the website.",
        objective:
          "Express the brand's identity through a standout website, and make it easy for customers to browse and find products.",
        concept:
          "Colours and graphic elements that match the brand, with products grouped into categories (Black and White Clothing, Colorful Clothing, Long-Sleeved Shirt).",
        process: [
          "Designed the home page to show the brand identity and featured products",
          "Set up the product category system",
          "Designed the product detail page with images, price and product information",
          "Set up the shopping cart and checkout",
          "Created the About Us, Contact and FAQ pages",
        ],
        result:
          "An online store that presents products in an organised way, with product categories, product detail pages and a purchase flow — an online channel for the brand that makes buying easy for customers.",
        gallery: [
          { caption: "Home page and product categories" },
          { caption: "Black and White Clothing category" },
          { caption: "Shopping cart" },
          { caption: "Checkout page" },
        ],
      },
      {
        summary:
          "A website sharing Thai identity, culture and wisdom through Thailand's soft power in food and travel.",
        overview:
          "THAI SOFT POWER is a web design and development project that shares Thailand's identity, culture and wisdom through information on Thai soft power: food, culture and travel.",
        objective: "Present Thailand's soft power in a way that is attractive and easy to access.",
        concept:
          "Content is split into Thai food, travel destinations and culture, led by imagery and laid out as cards for easy reading.",
        process: [
          "Designed the pages to look good with a clear content structure",
          "Built the Thai food pages with images and details for each dish",
          "Built the pages recommending travel destinations in Thailand",
          "Organised content into categories so users can find information easily",
        ],
        result:
          "A website that gathers and presents Thailand's soft power in food and travel, helping share knowledge of Thai identity through digital media in a concrete way.",
        gallery: [
          {},
          { caption: "Thai travel destinations" },
          { caption: "Thai culture on the world stage" },
          { caption: "Thai food" },
          { caption: "Recommended destinations" },
          { caption: "About travel in Thailand" },
        ],
      },
      {
        summary:
          "Running a clothing brand's social media and making my own short-form video content, edited in CapCut and Premiere Pro.",
        overview:
          "I run the social media of a clothing brand and make my own content on TikTok and Instagram. I'm outgoing and enjoy communicating with people, which helps a lot with making content and editing.",
        gallery: [{}, { caption: "Instagram — personal account" }, {}],
      },
    ],
    videos: [
      {
        description:
          "A video of a beach trip with friends, edited into a short clip that captures the mood from the beach and the seaside town to playing in the water, closing with a \"Thank you\" message.",
        format: "Landscape 16:9 · 1920×1080",
      },
      {
        title: "POV: Steamed egg by ChatGPT",
        description:
          "A vertical comedy POV clip for TikTok / Reels — \"ChatGPT said I could make a steamed egg, but not what I'd get back\". The story is told by cutting between the egg in the microwave and the performer's reactions, with captions throughout.",
        format: "Portrait 9:16 · 720×1280",
      },
      {
        title: "Random Animal Game — Gameplay Edit",
        description:
          "An edit of an animal-chasing game, telling the story of one match from the start to the Match Recap screen, with Thai subtitles timed to the gameplay to add humour and help viewers follow along.",
        format: "Landscape 16:9 · 1280×720 · 60fps",
      },
    ],
    channels: [
      { note: "Personal video content" },
      { note: "Social media for the LOVE brand" },
      { note: "Personal Instagram" },
    ],
    education: [
      {
        when: "2024 — Present",
        title: "Bachelor's degree, Creative Media Technology (Full-Stack Web Development)",
        place: "Rajamangala University of Technology Thanyaburi",
      },
      { when: "2020 — 2023", title: "Upper secondary school", place: "Triamudomsuksa Nomklao Pathum Thani School" },
      { when: "2017 — 2020", title: "Lower secondary school", place: "Triamudomsuksa Nomklao Pathum Thani School" },
    ],
    skillAreas: [
      {
        desc: "Building websites that work, from a hand-coded lookbook site to a WordPress store.",
        items: [null, null, null, "Deploying on Netlify"],
      },
      { desc: "Building brand identity and apparel graphics, and retouching digital images ready for use." },
      { desc: "Editing short-form video and running a brand's social media content." },
      { desc: "Designing user experiences, and using AI as a tool in both creative and development work." },
    ],
    skills: {
      technical: [null, null, null, null, null, null, null, null, "Basic system administration"],
      interests: ["Building websites", "Content creation", "Video editing", "UX/UI design", "Basic system administration", "Photography", "Gaming"],
    },
  };

  /* ---------- English: interface text ---------- */
  const EN_UI = {
    // shared
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    lbLabel: "Enlarged image",
    lbClose: "Close",
    lbPrev: "Previous image",
    lbNext: "Next image",
    viewDetails: "view details",
    zoom: "Enlarge",
    zoomLabel: "Enlarge image",
    sendEmail: "Send an email",
    noVideo: "Your browser does not support video.",
    langSwitch: "เปลี่ยนเป็นภาษาไทย",
    // home
    heroIntro:
      "Hi, I'm <strong>Kriangkrai Thetthong</strong>, a Creative Media Technology student majoring in Full-Stack Web Development, working where code, design and AI meet — from building my own clothing brand to training a model that recognises Thai food from photos.",
    portraitAlt: "Kriangkrai Thetthong",
    featuredLead: "Selected work, each piece showing a different skill: brand, AI, UX and e-commerce.",
    capTitle: "4 things I do",
    capLead: "The tools and skills I use in real work.",
    videoLead: "Short-form video and social content I make myself (Personal Project), edited in CapCut and Premiere Pro.",
    indexLead: "Every project in one place — hover to preview, click to read the case study.",
    aboutQuote: "I believe good code<br>should come with <span class=\"accent\">good visuals</span>",
    readMore: "Read more",
    contactLead: "Open to internships and roles in Web Development, UX/UI and Creative Technology — reach me through any channel below.",
    // pages
    showing: (n, cat) => `Showing ${n} ${n === 1 ? "project" : "projects"} — ${cat}`,
    moreVideosLead: "More edits, from vertical content to gameplay clips — press play to watch.",
    videoNotice: "Video files of edited work (Music Video / Motion Graphics) are being collected for this page. Meanwhile, see the latest content on the channels above.",
    notFound: "Project not found",
    backToProjects: "Back to Projects →",
    galleryLead: "Click an image to enlarge it.",
    // static page text (HTML [data-i18n])
    projectsLead: "All my work in one place. Filter by type; each piece is clearly marked as a personal, academic or group project.",
    projectsFilter: "Filter projects by type",
    webLead: "Websites I designed and built, from a hand-coded lookbook and an AI image-classification site to a WordPress store — the ones that are online have links you can try.",
    graphicLead: "Visuals for the LOVE brand and personal photography — click an image to see it large. Every image keeps its original proportions.",
    graphicFilter: "Filter by category",
    videoPageLead: "Video editing and social media content — everything on this page is a Personal Project, not client or company work.",
    aboutName: "Kriangkrai Thetthong",
    aboutLead: "Kriangkrai Thetthong — Creative Technologist &amp; Digital Creator",
  };

  /* ---------- merge English over the Thai data ---------- */
  function merge(base, over) {
    if (over == null) return base;
    if (Array.isArray(over)) {
      if (!Array.isArray(base)) return over;
      return base.map((b, i) => (i < over.length ? merge(b, over[i]) : b));
    }
    if (typeof over === "object") {
      if (!base || typeof base !== "object") return over;
      const out = Array.isArray(base) ? base.slice() : { ...base };
      Object.keys(over).forEach((k) => { out[k] = merge(base[k], over[k]); });
      return out;
    }
    return over;
  }
  if (lang === "en" && window.SITE) window.SITE = merge(window.SITE, EN_DATA);
  // ชื่อที่แสดงบนเว็บ เปลี่ยนตามภาษา
  if (window.SITE) window.SITE.person.name = window.SITE.person[lang === "en" ? "nameEn" : "nameTh"];

  /* t("key", "ข้อความไทย") → the Thai text, or its English version */
  function t(key, th, ...args) {
    if (lang !== "en" || !(key in EN_UI)) return th;
    const v = EN_UI[key];
    return typeof v === "function" ? v(...args) : v;
  }

  function setLang(next) {
    try { localStorage.setItem(KEY, next); } catch (e) { /* ignore */ }
    // drop ?lang= so the saved choice wins after reload
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    location.replace(url.href);
  }

  /* static text in the HTML pages: <p data-i18n="key">ไทย</p>, <div data-i18n-label="key"> */
  function applyStatic(root = document) {
    if (lang !== "en") return;
    root.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; if (k in EN_UI) el.innerHTML = EN_UI[k]; });
    root.querySelectorAll("[data-i18n-label]").forEach((el) => { const k = el.dataset.i18nLabel; if (k in EN_UI) el.setAttribute("aria-label", EN_UI[k]); });
    root.querySelectorAll("[data-i18n-alt]").forEach((el) => { const k = el.dataset.i18nAlt; if (k in EN_UI) el.alt = EN_UI[k]; });
  }
  applyStatic();

  window.I18N = { lang, t, setLang };
})();
