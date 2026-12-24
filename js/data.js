/* =========================================================
   SITE DATA — แก้ไขเนื้อหาทั้งเว็บได้จากไฟล์นี้ไฟล์เดียว
   ---------------------------------------------------------
   กฎ: ใส่เฉพาะข้อมูลจริง ฟิลด์ไหนยังไม่มีข้อมูลให้ใส่ null
   (เว็บจะซ่อนส่วนนั้นให้อัตโนมัติ ไม่แสดงปุ่มที่กดไม่ได้)
   ========================================================= */

window.SITE = {
  person: {
    nameTh: "เกรียงไกร เทศทอง",
    nameEn: "Kriangkrai Thetthong",
    short: "KT",
    role: "Creative Technologist & Digital Creator",
    location: "Pathum Thani, Thailand",
    status: "นักศึกษาชั้นปีที่ 3 · พร้อมฝึกงาน / ทำงาน",
    photo: "assets/img/profile.jpg",
    intro:
      "นักศึกษาสาขาครีเอทีฟมีเดียเทคโนโลยี แขนงเทคโนโลยีการพัฒนาเว็บไซต์ฟูลสแตก ที่ทำงานตรงรอยต่อระหว่างโค้ด งานออกแบบ และ AI — ตั้งแต่สร้างแบรนด์เสื้อผ้าของตัวเอง ไปจนถึงฝึกโมเดลจำแนกภาพอาหารไทย",
    about: [
      "ผมเป็นนักศึกษาชั้นปีที่ 3 สาขาครีเอทีฟมีเดียเทคโนโลยี แขนงเทคโนโลยีการพัฒนาเว็บไซต์ฟูลสแตก มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี มีพื้นฐานด้านการพัฒนาเว็บไซต์ และสนใจงานพัฒนาเว็บควบคู่กับการออกแบบกราฟิกและ UX/UI",
      "ผมใช้เครื่องมือ AI และการเขียน Prompt ร่วมกับการเขียนโค้ด เพื่อสร้างประสบการณ์ดิจิทัลที่ราบรื่น โดยผมเป็นคนกำหนดแนวคิด ตรวจงาน และตัดสินใจแก้ไขเอง",
      "นอกเวลาเรียน ผมดูแลช่องทาง Social Media ของแบรนด์เสื้อผ้า ถ่ายภาพ และตัดต่อวิดีโอ ผมทำงานภายใต้แรงกดดันและรับมือกับสถานการณ์เฉพาะหน้าได้ดี และพร้อมเรียนรู้จากการทำงานจริง",
    ],
    objective:
      "มองหาโอกาสฝึกงานหรือเริ่มงานในตำแหน่งที่ได้ใช้ทั้งทักษะการพัฒนาเว็บ (Frontend / Web Development) และทักษะสร้างสรรค์ (UX/UI, กราฟิก, วิดีโอ) เพื่อเรียนรู้จากทีมจริงและเติบโตเป็น Creative Technologist",
  },

  /* ช่องทางติดต่อ — นำมาจากหน้า "ติดต่องาน" ของคุณเอง (spiffy-dolphin-5e7e89.netlify.app) */
  contact: {
    email: "kriangkrai.thetthongg@gmail.com",
    links: [
      { label: "Instagram", handle: "@dkong_xp", url: "https://www.instagram.com/dkong_xp/" },
      { label: "TikTok", handle: "@j.kong_d20", url: "https://www.tiktok.com/@j.kong_d20" },
      { label: "Contact page", handle: "LINE · Facebook", url: "https://spiffy-dolphin-5e7e89.netlify.app/" },
    ],
    github: null,   // ใส่ URL GitHub เมื่อมี
    linkedin: null, // ใส่ URL LinkedIn เมื่อมี
  },

  categories: [
    { id: "all", label: "All" },
    { id: "web", label: "Web Development" },
    { id: "graphic", label: "Graphic Design" },
    { id: "video", label: "Video Editing" },
    { id: "uxui", label: "UX/UI Design" },
  ],

  /* status: "personal" | "academic" | "group" | "professional" | null (ยังไม่ยืนยัน → ไม่แสดงป้าย) */
  statusLabels: {
    personal: "Personal Project",
    academic: "Academic Project",
    group: "Group Project",
    professional: "Professional Work",
  },

  projects: [
    {
      id: "love",
      title: "LOVE — Collection 001",
      subtitle: "Gothic streetwear brand & lookbook website",
      type: "Brand · Web · Graphic",
      categories: ["web", "graphic", "uxui"],
      status: "personal",
      year: 2026,
      featured: true,
      cover: "assets/img/love-1.jpg",
      summary:
        "แบรนด์สตรีทแวร์แนวโกธิกที่ผมสร้างเอง ลายเสื้อ 25 ชิ้นใน 4 บท พร้อมเว็บ lookbook ที่เขียนด้วย HTML, CSS และ JavaScript",
      overview:
        "LOVE คือแบรนด์สตรีทแวร์แนวโกธิกที่ผมออกแบบเอง ลายเสื้อผสมผสานระหว่าง \"ความรัก\" กับ \"ความมืด\" โดยใช้ตัวอักษร Blackletter, แสงสีม่วง, ไม้กางเขนโครม และลายเสือดาวแบบ halftone",
      objective:
        "ทำให้คนดูรู้สึกว่ากำลังดูแบรนด์จริง ไม่ใช่แค่ดูรูปเสื้อทีละรูป และใช้เว็บนี้เป็น Portfolio ของแบรนด์",
      concept:
        "ได้ไอเดียมาจากเว็บแบรนด์สตรีทแวร์ เว็บโชว์ Mock-up และนิตยสารแฟชั่น จัดคอลเลกชันเป็น 4 บท (Glow, Chrome Faith, Wild, Welcome to LOVE) ให้แต่ละบทมีอารมณ์ของตัวเอง ภายใต้แนวคิด \"One mark, four moods\"",
      process: [
        "จัดคอลเลกชัน 25 ชิ้น (ฮู้ด 8 ตัว เสื้อยืด 17 ตัว) แบ่งเป็น 4 บทตามธีม",
        "ปรับภาพ: ลบพื้นหลัง ลบเลขหน้า และขยายภาพให้คมขึ้น โดยลายเสื้อไม่ถูกแก้เลย",
        "สร้างเว็บด้วย HTML, CSS และ JavaScript แต่ละบทใช้เลย์เอาต์ไม่ซ้ำกัน มีตัวดูภาพที่ซูมได้ และใช้ได้ทั้งบนคอมพิวเตอร์และมือถือ",
        "ทดสอบทุกส่วน แล้วแก้บั๊กที่เจอจนใช้งานได้ครบ",
        "พัฒนาร่วมกับ AI (Claude) โดยผมเป็นคนกำหนดแนวคิด ตรวจงาน และสั่งแก้เอง",
      ],
      tools: ["HTML", "CSS", "JavaScript", "Claude (AI-assisted)", "Image editing", "Netlify"],
      challenges:
        "ต้องปรับภาพสินค้าให้สะอาดและคมพอสำหรับเว็บ โดยไม่ทำให้ลายเสื้อต้นฉบับเปลี่ยนไป และต้องออกแบบ 4 บทให้มีอารมณ์ต่างกัน แต่ยังเป็นแบรนด์เดียวกัน",
      result:
        "ได้เว็บ Portfolio ของแบรนด์ LOVE ที่ใช้งานได้จริง ภาพทุกตัวคมและสะอาด ลายเหมือนต้นฉบับ คนดูเห็นตัวตนของแบรนด์ชัดเจน ต่อไปสามารถเพิ่มช่องทางติดต่อและพัฒนาเป็นหน้าร้านออนไลน์ได้",
      stats: [
        { value: "25", label: "ชิ้นในคอลเลกชัน" },
        { value: "08", label: "ฮู้ด" },
        { value: "17", label: "เสื้อยืด" },
        { value: "04", label: "บท (Chapters)" },
      ],
      skills: ["Brand building & Art direction", "UX/UI Design", "Digital image retouching", "Creative brief & feedback", "AI-assisted development", "QA testing"],
      live: "https://lucent-meringue-d1da82.netlify.app/",
      github: null,
      gallery: [
        { src: "assets/img/love-1.jpg", caption: "Hero — LOVE Glow, Violet" },
        { src: "assets/img/love-2.jpg", caption: "Chapter I — Glow: ตัวเลือก colourway" },
        { src: "assets/img/love-3.jpg", caption: "Chapter IV — Welcome to LOVE" },
      ],
    },

    {
      id: "thai-food-classifier",
      title: "Thai Food Classifier",
      subtitle: "AI image classification for 10 Thai dishes",
      type: "AI · Machine Learning · Web",
      categories: ["web"],
      status: null, // TODO: ยืนยันว่าเป็นงานรายวิชา (academic) หรือส่วนตัว
      year: null,
      featured: true,
      cover: "assets/img/food-1.jpg",
      summary:
        "เว็บทายเมนูอาหารไทยจากรูปภาพด้วย MobileNetV2 จำแนกได้ 10 เมนู ผลทดลองที่ดีที่สุดแม่นยำ 93.45%",
      overview:
        "ศึกษาและทดลองนำเทคโนโลยี AI มาใช้ในการเรียนรู้และจำแนกภาพอาหารไทย โดยฝึกโมเดลให้จำเมนูอาหารจากรูปภาพได้ แล้วนำมาใช้งานผ่านเว็บไซต์",
      objective:
        "ให้ AI จำแนกเมนูอาหารไทยจากรูปภาพได้อย่างถูกต้อง และให้ผู้ใช้ทดลองได้เองผ่านเว็บ",
      concept:
        "ใช้ Transfer Learning จาก MobileNetV2 แทนการสร้าง CNN เองตั้งแต่ศูนย์ แล้วทดลองเปรียบเทียบหลายวิธีอย่างเป็นระบบ บนเว็บผู้ใช้แค่อัปโหลดรูป ระบบประมวลผลในเครื่องของผู้ใช้ทั้งหมดโดยไม่ส่งรูปออกไปไหน",
      process: [
        "เตรียมชุดข้อมูลภาพอาหารไทย 10 เมนู เช่น ผัดไทย ต้มยำกุ้ง ส้มตำ แกงเขียวหวาน ข้าวมันไก่",
        "สร้าง CNN เองเป็น Baseline เพื่อใช้เป็นเกณฑ์เปรียบเทียบ",
        "ทดลอง MobileNetV2 แบบแช่แข็งชั้น, เพิ่ม Data Augmentation ด้านสีและแสง และ Fine-tune 40 ชั้นท้าย",
        "ทดสอบกับชุดทดสอบ 290 รูป แล้วสรุปผลการทดลอง",
        "พัฒนาเว็บให้อัปโหลดรูป (JPG / PNG / WebP) แล้วแสดงผลการทาย",
      ],
      tools: ["MobileNetV2", "Transfer Learning", "Deep Learning", "Image Classification", "HTML / JavaScript", "Netlify"],
      challenges:
        "CNN ที่สร้างเองได้ความแม่นยำเพียง 56.55% จึงเปลี่ยนไปใช้ Transfer Learning และทดลองปรับทีละตัวแปรเพื่อหาวิธีที่ได้ผลดีที่สุด",
      result:
        "ได้โมเดล AI ที่จำแนกอาหารไทยได้ 10 เมนู ผลการทดลองที่ดีที่สุดแม่นยำ 93.45% และนำโมเดลมาทดลองใช้งานผ่านเว็บไซต์ได้",
      stats: [
        { value: "93.45%", label: "Test accuracy สูงสุด (Exp2)", accent: true },
        { value: "56.55%", label: "Baseline CNN" },
        { value: "10", label: "เมนูอาหาร" },
        { value: "290", label: "รูปในชุดทดสอบ" },
      ],
      table: {
        head: ["การทดลอง", "สิ่งที่เปลี่ยน", "Test %"],
        rows: [
          ["Baseline", "CNN สร้างเอง", "56.55"],
          ["Exp1", "MobileNetV2 แช่แข็ง", "92.41"],
          ["Exp2", "เพิ่ม augmentation สี/แสง", "93.45", true],
          ["Exp3", "Fine-tune 40 ชั้นท้าย", "92.76"],
        ],
      },
      skills: ["AI Training", "Machine Learning & Deep Learning", "Image Classification", "Web Development"],
      live: "https://chic-platypus-da2055.netlify.app/",
      github: null,
      gallery: [
        { src: "assets/img/food-1.jpg", caption: "หน้าอัปโหลดรูปและ 10 เมนูที่ทายได้" },
        { src: "assets/img/food-2.jpg", caption: "ผลการทาย: แกงเขียวหวาน" },
        { src: "assets/img/food-3.jpg", caption: "ผลการทาย: ผัดไทย" },
      ],
    },

    {
      id: "creaquiz",
      title: "CREAQUIZ",
      subtitle: "Interactive vocabulary platform for creative-media students",
      type: "UX/UI · Web Platform",
      categories: ["web", "uxui"],
      status: null, // TODO: ยืนยันประเภทงาน
      year: null,
      featured: true,
      cover: "assets/img/creaquiz-2.jpg",
      summary:
        "แพลตฟอร์มเว็บเชิงโต้ตอบสำหรับเรียนรู้คำศัพท์พื้นฐานด้านครีเอทีฟและสื่อสารมวลชน สำหรับนักศึกษาสาขาครีเอทีฟมีเดียเทคโนโลยี",
      overview:
        "พัฒนาแพลตฟอร์มเว็บเชิงโต้ตอบเพื่อส่งเสริมการเรียนรู้คำศัพท์พื้นฐานด้านครีเอทีฟและสื่อสารมวลชน สำหรับนักศึกษาสาขาครีเอทีฟมีเดียเทคโนโลยี",
      objective:
        "ให้ผู้เรียนศึกษาคำศัพท์และทบทวนความรู้ผ่านเว็บไซต์ได้ด้วยตนเอง",
      concept:
        "ออกแบบให้การท่องคำศัพท์เป็นเหมือนการเล่น: มี mascot, เส้นทางการเรียนแบบเป็นด่าน, ภารกิจประจำวัน และแบบทดสอบพร้อมปุ่มฟังเสียง แบ่งคำศัพท์เป็นหมวด Graphic Design, UX/UI Design และ Web Development",
      process: [
        "ออกแบบและพัฒนาหน้าเว็บไซต์ให้สวยงามและใช้งานง่าย",
        "จัดทำระบบแสดงคำศัพท์พร้อมคำอธิบาย",
        "ออกแบบรูปแบบการเรียนรู้ที่ให้ผู้ใช้โต้ตอบกับเว็บไซต์ได้",
        "จัดหมวดหมู่เนื้อหาให้ง่ายต่อการศึกษาและค้นหาคำศัพท์",
        "ทดสอบการใช้งานและปรับปรุงการแสดงผลของเว็บไซต์",
      ],
      tools: ["Web Design", "Web Development", "UX/UI Design", "Content Management", "User Accounts / Login", "Render"],
      challenges: null,
      result:
        "ได้แพลตฟอร์มเว็บเชิงโต้ตอบที่ออนไลน์ใช้งานได้จริง มีระบบสมาชิกเพื่อบันทึกความก้าวหน้า ช่วยให้นักศึกษาเข้าถึงเนื้อหาและทบทวนคำศัพท์ได้ด้วยตนเอง",
      stats: [
        { value: "577", label: "คำศัพท์ในคลัง", accent: true },
        { value: "3", label: "หมวดหลัก + ส่วนเสริม" },
        { value: "3", label: "ระดับความยาก" },
      ],
      skills: ["Web Design", "Web Development", "UX/UI Design", "Content Management", "Problem solving"],
      live: "https://creaquiz.onrender.com/",
      github: null,
      gallery: [
        { src: "assets/img/creaquiz-1.jpg", caption: "หน้าต้อนรับพร้อม mascot" },
        { src: "assets/img/creaquiz-2.jpg", caption: "Dashboard: หมวดคำศัพท์ ภารกิจประจำวัน และ XP" },
        { src: "assets/img/creaquiz-3.jpg", caption: "เส้นทางการเรียนแบบเป็นด่าน" },
        { src: "assets/img/creaquiz-4.jpg", caption: "แบบทดสอบพร้อมปุ่มฟังเสียง" },
      ],
    },

    {
      id: "sufferheaven",
      title: "SUFFERHEAVEN",
      subtitle: "E-commerce website for a vintage / Y2K / gothic clothing brand",
      type: "E-commerce · WordPress",
      categories: ["web", "uxui"],
      status: "group",
      year: null,
      featured: true,
      cover: "assets/img/sufferheaven-1.jpg",
      summary:
        "งานกลุ่ม: เว็บร้านค้าออนไลน์บน WordPress สำหรับแบรนด์เสื้อผ้าแนว Vintage, Y2K และ Gothic ครบทั้งหมวดสินค้า ตะกร้า และ checkout",
      overview:
        "เว็บไซต์ร้านค้าออนไลน์สำหรับจำหน่ายเสื้อผ้าแฟชั่นที่มีเอกลักษณ์เฉพาะตัว เน้นเสื้อผ้าสไตล์ Vintage, Y2K และ Gothic ทำเป็นงานกลุ่ม โดยผมมีส่วนร่วมในการสร้างเว็บไซต์",
      objective:
        "ถ่ายทอดตัวตนของแบรนด์ผ่านเว็บไซต์ที่โดดเด่น และให้ลูกค้าเลือกชมและค้นหาสินค้าได้ง่าย",
      concept:
        "ใช้โทนสีและองค์ประกอบกราฟิกที่เข้ากับแนวทางของแบรนด์ และจัดสินค้าเป็นหมวด (Black and White Clothing, Colorful Clothing, Long-Sleeved Shirt)",
      process: [
        "ออกแบบหน้าเว็บไซต์หลักเพื่อแสดงเอกลักษณ์และสินค้าแนะนำ",
        "จัดทำระบบหมวดหมู่สินค้า",
        "ออกแบบหน้ารายละเอียดสินค้าพร้อมรูปภาพ ราคา และข้อมูลสินค้า",
        "จัดทำระบบตะกร้าสินค้า (Shopping Cart) และหน้าสั่งซื้อ (Checkout)",
        "จัดทำหน้า About Us, Contact และ FAQ",
      ],
      tools: ["WordPress", "E-commerce", "UX/UI Design", "Brand Identity"],
      challenges: null,
      result:
        "ได้เว็บไซต์ร้านค้าออนไลน์ที่นำเสนอสินค้าอย่างเป็นระบบ มีการแบ่งหมวดหมู่สินค้า หน้ารายละเอียดสินค้า และขั้นตอนการซื้อสินค้า เป็นช่องทางออนไลน์ให้แบรนด์และช่วยให้ลูกค้าซื้อได้สะดวก",
      stats: null,
      role: null, // TODO: ระบุส่วนที่คุณรับผิดชอบในทีม
      skills: ["E-Commerce Design", "Product Management", "User Experience", "User Interface", "Brand Identity"],
      live: null,
      github: null,
      files: "https://drive.google.com/drive/folders/1wGSAxEEPOB3qriMQFGfRzFP5cmMY0tVk?usp=sharing",
      gallery: [
        { src: "assets/img/sufferheaven-1.jpg", caption: "หน้าแรกและหมวดหมู่สินค้า" },
        { src: "assets/img/sufferheaven-2.jpg", caption: "หมวด Black and White Clothing" },
        { src: "assets/img/sufferheaven-3.jpg", caption: "ตะกร้าสินค้า" },
        { src: "assets/img/sufferheaven-4.jpg", caption: "หน้า Checkout" },
      ],
    },

    {
      id: "thai-soft-power",
      title: "THAI SOFT POWER",
      subtitle: "Thai culture, food & travel website",
      type: "Website",
      categories: ["web"],
      status: "academic",
      year: null,
      featured: false,
      cover: "assets/img/softpower-1.jpg",
      summary:
        "เว็บไซต์เผยแพร่เอกลักษณ์ วัฒนธรรม และภูมิปัญญาไทย ผ่าน Soft Power ด้านอาหารและการท่องเที่ยว",
      overview:
        "เว็บไซต์ THAI SOFT POWER เป็นงานออกแบบและพัฒนาเว็บเพื่อเผยแพร่เอกลักษณ์ วัฒนธรรม และภูมิปัญญาของประเทศไทย ผ่านข้อมูลด้าน Soft Power ไทย ทั้งอาหาร วัฒนธรรม และการท่องเที่ยว",
      objective:
        "นำเสนอข้อมูล Soft Power ของไทยในรูปแบบที่สวยงามและเข้าถึงง่าย",
      concept:
        "แบ่งเนื้อหาเป็นหมวด อาหารไทย ที่ท่องเที่ยว และวัฒนธรรม ใช้ภาพประกอบเป็นหลักและจัดวางแบบการ์ดเพื่อให้อ่านง่าย",
      process: [
        "ออกแบบหน้าเว็บไซต์ให้สวยงามและจัดวางเนื้อหาอย่างเป็นระบบ",
        "พัฒนาหน้าแสดงข้อมูลอาหารไทย พร้อมภาพประกอบและรายละเอียดของแต่ละเมนู",
        "พัฒนาหน้าแนะนำสถานที่ท่องเที่ยวในประเทศไทย",
        "จัดหมวดหมู่เนื้อหาเพื่อให้ผู้ใช้ค้นหาและเข้าถึงข้อมูลได้สะดวก",
      ],
      tools: ["Web Design", "Web Development", "Content Management", "Netlify"],
      challenges: null,
      result:
        "ได้เว็บไซต์ที่รวบรวมและนำเสนอข้อมูล Soft Power ของไทย ทั้งด้านอาหารและการท่องเที่ยว ช่วยเผยแพร่ความรู้เรื่องเอกลักษณ์ไทยผ่านสื่อดิจิทัลให้เป็นรูปธรรม",
      stats: null,
      skills: ["Web Design", "Web Development", "Content Management", "User Experience"],
      live: "https://chipper-lollipop-501a96.netlify.app/",
      github: null,
      gallery: [
        { src: "assets/img/softpower-1.jpg", caption: "Hero — THAI SOFT POWER" },
        { src: "assets/img/softpower-2.jpg", caption: "สถานที่ท่องเที่ยวไทย" },
        { src: "assets/img/softpower-3.jpg", caption: "วัฒนธรรมไทยในเวทีโลก" },
        { src: "assets/img/softpower-4.jpg", caption: "อาหารไทย" },
        { src: "assets/img/softpower-5.jpg", caption: "สถานที่ท่องเที่ยวแนะนำ" },
        { src: "assets/img/softpower-6.jpg", caption: "เกี่ยวกับการท่องเที่ยวไทย" },
      ],
    },

    {
      id: "social-content",
      title: "Social Media & Short-form Video",
      subtitle: "Personal content channels & clothing-brand social media",
      type: "Video · Content",
      categories: ["video"],
      status: "personal",
      year: null,
      featured: false,
      cover: "assets/img/social-3.jpg",
      summary:
        "ดูแลช่องทาง Social Media ของแบรนด์เสื้อผ้า และทำคอนเทนต์วิดีโอสั้นของตัวเอง ตัดต่อด้วย CapCut และ Premiere Pro",
      overview:
        "ผมดูแลช่องทาง Social Media ของแบรนด์เสื้อผ้า และทำคอนเทนต์ของตัวเองบน TikTok และ Instagram ผมเป็นคนกล้าแสดงออกและชอบสื่อสารกับผู้คน ซึ่งช่วยมากในการทำคอนเทนต์และตัดต่อ",
      objective: null,
      concept: null,
      process: null,
      tools: ["CapCut", "Adobe Premiere Pro"],
      challenges: null,
      result: null,
      stats: null,
      skills: ["Video Editing", "Short-form Content", "Social Media"],
      live: null,
      github: null,
      gallery: [
        { src: "assets/img/social-1.jpg", caption: "TikTok — @j.kong_d20" },
        { src: "assets/img/social-2.jpg", caption: "Instagram — ช่องส่วนตัว" },
        { src: "assets/img/social-3.jpg", caption: "Instagram — @love.og.official" },
      ],
    },
  ],

  /* วิดีโอ — เพิ่มเมื่อมีไฟล์/ลิงก์
     { title, description, type: "file" | "youtube", src, poster, software: [], concept, process: [], status: "personal" } */
  /* orientation: "landscape" | "portrait"  — กำหนดสัดส่วนกรอบ player ให้ตรงกับวิดีโอจริง */
  videos: [
    {
      title: "Sea Trip — Travel Vlog",
      description:
        "วิดีโอบันทึกการเที่ยวทะเลกับเพื่อน ตัดต่อเป็นคลิปสั้น เล่าบรรยากาศตั้งแต่ชายหาด เมืองริมทะเล ไปจนถึงช่วงเล่นน้ำ และปิดท้ายด้วยข้อความ Thank you",
      type: "file",
      src: "assets/video/sea-trip.mp4",
      poster: "assets/img/video-sea-trip.jpg",
      orientation: "landscape",
      format: "แนวนอน 16:9 · 1920×1080",
      duration: "0:27",
      software: null, // TODO: ระบุโปรแกรมที่ใช้ตัดต่อคลิปนี้ (CapCut / Premiere Pro)
      concept: null,
      process: null,
      status: "personal",
    },
    {
      title: "POV: ไข่ตุ๋นจาก ChatGPT",
      description:
        "คอนเทนต์ตลกแนวตั้งรูปแบบ POV สำหรับ TikTok / Reels — \"ChatGPT บอกทำไข่ตุ๋นได้ แต่ไม่ได้บอกว่าจะได้อะไรกลับมา\" เล่าเรื่องด้วยการตัดสลับภาพไข่ตุ๋นในไมโครเวฟกับปฏิกิริยาของผู้แสดง พร้อมข้อความ caption ตลอดทั้งคลิป",
      type: "file",
      src: "assets/video/steamed-egg.mp4",
      poster: "assets/img/video-steamed-egg.jpg",
      orientation: "portrait",
      format: "แนวตั้ง 9:16 · 720×1280",
      duration: "0:33",
      software: null,
      concept: null,
      process: null,
      status: "personal",
    },
    {
      title: "เกมสุ่มสัตว์ — Gameplay Edit",
      description:
        "คลิปตัดต่อจากการเล่นเกมแนวไล่จับสัตว์ เล่าเหตุการณ์ในหนึ่งแมตช์ตั้งแต่เริ่มจนถึงหน้าสรุปผล (Match Recap) ใส่ซับไตเติลภาษาไทยตามจังหวะการเล่นเพื่อเพิ่มอารมณ์ขันและให้คนดูตามเรื่องได้",
      type: "file",
      src: "assets/video/animal-random-game.mp4",
      poster: "assets/img/video-animal-random-game.jpg",
      orientation: "landscape",
      format: "แนวนอน 16:9 · 1280×720 · 60fps",
      duration: "1:13",
      software: null,
      concept: null,
      process: null,
      status: "personal",
    },
  ],

  channels: [
    { label: "TikTok", handle: "@j.kong_d20", note: "คอนเทนต์วิดีโอส่วนตัว", url: "https://www.tiktok.com/@j.kong_d20" },
    { label: "Instagram", handle: "@love.og.official", note: "Social Media ของแบรนด์ LOVE", url: "https://www.instagram.com/love.og.official/" },
    { label: "Instagram", handle: "@kong.frame", note: "Instagram ส่วนตัว", url: "https://www.instagram.com/kong.frame/" },
  ],

  /* หน้า Graphic — แต่ละรูปคงสัดส่วนต้นฉบับ */
  graphics: [
    { src: "assets/img/love-1.jpg", title: "LOVE Glow — Key visual", category: "Brand / Apparel", project: "love" },
    { src: "assets/img/love-3.jpg", title: "Welcome to LOVE — Campaign", category: "Brand / Apparel", project: "love" },
    { src: "assets/img/love-2.jpg", title: "LOVE Glow — Colourways", category: "Brand / Apparel", project: "love" },
    { src: "assets/img/photo-1.jpg", title: "Untitled 01", category: "Photography" },
    { src: "assets/img/photo-3.jpg", title: "Untitled 03", category: "Photography" },
    { src: "assets/img/photo-2.jpg", title: "Untitled 02", category: "Photography" },
    { src: "assets/img/photo-4.jpg", title: "Untitled 04", category: "Photography" },
    { src: "assets/img/photo-7.jpg", title: "Untitled 07", category: "Photography" },
    { src: "assets/img/photo-5.jpg", title: "Untitled 05", category: "Photography" },
    { src: "assets/img/photo-6.jpg", title: "Untitled 06", category: "Photography" },
    { src: "assets/img/photo-8.jpg", title: "Untitled 08", category: "Photography" },
  ],

  education: [
    {
      when: "2567 — ปัจจุบัน",
      now: true,
      title: "ปริญญาตรี สาขาครีเอทีฟมีเดียเทคโนโลยี แขนงเทคโนโลยีการพัฒนาเว็บไซต์ฟูลสแตก",
      place: "มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี",
    },
    { when: "2563 — 2566", title: "มัธยมศึกษาตอนปลาย", place: "โรงเรียนเตรียมอุดมศึกษาน้อมเกล้า ปทุมธานี" },
    { when: "2560 — 2563", title: "มัธยมศึกษาตอนต้น", place: "โรงเรียนเตรียมอุดมศึกษาน้อมเกล้า ปทุมธานี" },
  ],

  skillAreas: [
    {
      title: "Web Development",
      desc: "สร้างเว็บที่ใช้งานได้จริง ตั้งแต่เว็บ lookbook ที่เขียนเอง ไปจนถึงร้านค้าบน WordPress",
      items: ["HTML · CSS · JavaScript", "Responsive Website", "WordPress / E-commerce", "Deploy บน Netlify"],
    },
    {
      title: "Graphic Design",
      desc: "สร้างภาพลักษณ์แบรนด์ ลายเสื้อ และปรับแต่งภาพดิจิทัลให้พร้อมใช้งาน",
      items: ["Brand & Art Direction", "Apparel Graphics", "Digital Retouching", "Photography"],
    },
    {
      title: "Video & Motion",
      desc: "ตัดต่อวิดีโอสั้นและดูแลคอนเทนต์ Social Media ของแบรนด์",
      items: ["CapCut", "Adobe Premiere Pro", "Short-form Content", "Social Media"],
    },
    {
      title: "UX/UI & Creative Tech",
      desc: "ออกแบบประสบการณ์ใช้งาน และใช้ AI เป็นเครื่องมือทั้งในงานสร้างสรรค์และงานพัฒนา",
      items: ["UX/UI Design", "AI Tools & Prompting", "AI-assisted Development", "ML: Image Classification"],
    },
  ],

  skills: {
    technical: ["HTML", "CSS", "JavaScript", "WordPress", "Responsive Web", "Machine Learning (MobileNetV2, Transfer Learning)", "Image Classification", "Netlify", "พื้นฐานการดูแลระบบ"],
    creative: ["UX/UI Design", "Graphic Design", "Brand & Art Direction", "Digital Retouching", "Photography", "Video Editing", "Content Creation"],
    tools: ["Claude / AI tools", "Prompt Engineering", "CapCut", "Adobe Premiere Pro"],
    interests: ["การสร้างเว็บไซต์", "การสร้างคอนเทนต์", "การตัดต่อวิดีโอ", "การออกแบบ UX/UI", "การดูแลระบบพื้นฐาน", "ถ่ายภาพ", "เล่นเกม"],
  },
};
