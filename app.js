(function () {
  const { projects, site } = PortfolioData;
  const root = document.getElementById("site-root");
  const featured = projects.filter((project) => project.featured);
  const archive = projects.filter((project) => !project.featured);
  const number = (n) => String(n).padStart(2, "0");
  const proof = {
    bloom: { en: "Three detachable lights", zh: "三片可拆卸灯瓣" },
    scentopia: { en: "Core77 Student Notable", zh: "Core77 学生组 Notable" },
    brainco: { en: "20+ form studies", zh: "20+ 造型探索" },
    stingray: { en: "Built & installed", zh: "已制作并安装" },
    camera: { en: "Always-on exhibit system", zh: "长期运行展项系统" },
    plantform: { en: "Field prototype", zh: "户外试装原型" },
    plant: { en: "Published at ACM TEI", zh: "发表于 ACM TEI" },
  };
  const assetMap = {
    "/assets/scentopia-c1.webp": "assets/scentopia-c1.png",
    "/assets/proj-brainco.webp": "assets/proj-brainco.jpg",
    "/assets/stingray-3.webp": "assets/stingray-3.jpg",
    "/assets/camera-1.webp": "assets/camera-1.jpg",
    "/assets/proj-plantform.webp": "assets/proj-plantform.jpg",
    "/assets/proj-plant.webp": "assets/proj-plant.jpg",
  };
  const copy = {
    nav: { work: { en: "Work", zh: "作品" }, about: { en: "About", zh: "关于" }, experience: { en: "Experience", zh: "经历" }, contact: { en: "Contact", zh: "联系" } },
    hero: {
      availability: { en: "Open to industrial design opportunities · 2026", zh: "开放工业设计与创新设计机会 · 2026" },
      lineOne: { en: "Ideas into", zh: "让想法成为" }, lineTwo: { en: "objects.", zh: "产品，" }, lineThree: { en: "Objects into experiences.", zh: "让产品成为体验。" },
      intro: { en: "Industrial designer working across physical products, embedded electronics and interactive experiences—from form and CMF to prototypes, fabrication and field installation.", zh: "工业设计师，贯通实体产品、嵌入式电子与互动体验——从造型与 CMF，到功能原型、制作与现场安装。" },
      view: { en: "View selected work", zh: "查看精选作品" }, email: { en: "Start a conversation", zh: "联系我" },
      caption: { en: "Yechen Zhu · Industrial & interaction designer", zh: "朱烨晨 · 工业与交互设计师" },
    },
    work: { eyebrow: { en: "Selected work", zh: "精选作品" }, title: { en: "Seven projects. Seven ways to bring ideas to life.", zh: "七个项目，七种把想法变成现实的方式。" }, intro: { en: "From outdoor lighting and wearables to interactive exhibits and embedded systems.", zh: "从户外照明与可穿戴产品，到互动展项与嵌入式系统。" } },
    about: {
      eyebrow: { en: "What I bring", zh: "我的价值" },
      title: { en: "I connect industrial design with the systems that make products work.", zh: "我把工业设计与让产品真正运转的系统连接起来。" },
      body: { en: "My experience is strongest where form, electronics and real-world use meet. At the Virginia Aquarium, that means building interactive products for heavy public use: durable mechanisms, serviceable wiring, legacy-system integration and on-site installation. At BrainCo, it meant reconciling wearable comfort with a dense hardware layout and manufacturability.", zh: "我的优势集中在造型、电子系统与真实使用场景的交汇处。在弗吉尼亚水族馆，我为高频公共使用打造互动产品，处理机构耐久性、可维护接线、旧系统兼容与现场安装；在 BrainCo，我则平衡可穿戴舒适度、紧凑硬件布局与可制造性。" },
      capabilities: [
        { no: "01", title: { en: "Product definition", zh: "产品定义" }, text: { en: "Research, requirements, form exploration and CMF direction.", zh: "研究、需求梳理、造型探索与 CMF 方向。" } },
        { no: "02", title: { en: "Functional prototyping", zh: "功能原型" }, text: { en: "CAD, mechanisms, sensors, embedded control and rapid iteration.", zh: "CAD、机构、传感器、嵌入式控制与快速迭代。" } },
        { no: "03", title: { en: "Real-world delivery", zh: "真实交付" }, text: { en: "Fabrication, assembly, installation, testing and maintainability.", zh: "制作、装配、安装、测试与可维护性。" } },
      ],
    },
    experience: {
      eyebrow: { en: "Experience", zh: "工作经历" }, title: { en: "Design, build, learn—then make it last.", zh: "设计、制作、验证，然后让它可靠运行。" }, education: { en: "RISD · Master of Industrial Design, 2024", zh: "罗德岛设计学院 · 工业设计硕士，2024" },
      items: [
        { org: { en: "Virginia Aquarium & Marine Science Center", zh: "弗吉尼亚水族馆与海洋科学中心" }, role: { en: "Exhibits Technician II · 2024—2026", zh: "展项技师 II · 2024—2026" }, text: { en: "Interactive exhibit design, embedded electronics, fabrication and on-site deployment for a high-traffic public environment.", zh: "面向高频公共环境的互动展项设计、嵌入式电子、制作与现场部署。" } },
        { org: { en: "BrainCo", zh: "BrainCo 强脑科技" }, role: { en: "UX / Industrial Design Intern · 2021", zh: "用户体验 / 工业设计实习生 · 2021" }, text: { en: "Wearable product research, competitive teardown, comfort testing, form development and CAD iteration with engineering teams.", zh: "可穿戴产品研究、竞品拆解、舒适度测试、造型开发以及与工程团队共同推进 CAD 迭代。" } },
      ],
    },
    archive: { eyebrow: { en: "Archive", zh: "更多作品" }, title: { en: "Research, experiments and earlier work", zh: "研究、实验与早期作品" } },
    recognition: { eyebrow: { en: "Recognition", zh: "荣誉" }, items: [
      { year: "2025", title: { en: "Core77 Emerging Technologies · Student Notable", zh: "Core77 新兴技术 · 学生组 Notable" } },
      { year: "2025", title: { en: "Published at ACM TEI", zh: "论文发表于 ACM TEI" } },
      { year: "2024", title: { en: "Terra Carta Design Lab · Finalist", zh: "Terra Carta 设计实验室 · 入围" } },
      { year: "2024", title: { en: "International Design Awards · Silver & Bronze", zh: "国际设计奖 · 银奖与铜奖" } },
    ] },
    contact: { eyebrow: { en: "Contact", zh: "联系" }, title: { en: "Have a product worth making?", zh: "有一个值得实现的产品想法？" }, action: { en: "Let’s talk", zh: "和我聊聊" }, note: { en: "Industrial design · Interactive products · Prototyping", zh: "工业设计 · 互动产品 · 功能原型" } },
  };
  let lang = localStorage.getItem("portfolio-language") === "zh" ? "zh" : "en";
  const l = (value) => value[lang];
  const asset = (src) => assetMap[src] || src.replace(/^\//, "");
  const projectUrl = (id) => `project.html?id=${encodeURIComponent(id)}`;

  function render() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh" ? "朱烨晨 — 工业与交互设计师" : "Yechen Zhu — Industrial & Interaction Designer";
    root.innerHTML = `
      <a class="skip-link" href="#work">${lang === "zh" ? "跳到作品" : "Skip to work"}</a>
      <header class="site-header">
        <a class="brand" href="#top" aria-label="Yechen Zhu — home">YECHEN<span>.</span>ZHU</a>
        <nav class="desktop-nav" aria-label="Primary navigation"><a href="#work">${l(copy.nav.work)}</a><a href="#about">${l(copy.nav.about)}</a><a href="#experience">${l(copy.nav.experience)}</a><a href="#contact">${l(copy.nav.contact)}</a></nav>
        <div class="header-actions"><div class="language-switch" aria-label="Language"><button type="button" data-lang="en" class="${lang === "en" ? "active" : ""}" aria-pressed="${lang === "en"}">EN</button><button type="button" data-lang="zh" class="${lang === "zh" ? "active" : ""}" aria-pressed="${lang === "zh"}">中</button></div><a class="header-email" href="mailto:${site.email}">${lang === "zh" ? "邮件" : "Email"}</a></div>
      </header>
      <section class="hero shell" id="top"><div class="hero-copy"><p class="eyebrow status">${l(copy.hero.availability)}</p><h1 class="hero-title ${lang === "zh" ? "chinese" : ""}"><span>${l(copy.hero.lineOne)}</span><em>${l(copy.hero.lineTwo)}</em><span>${l(copy.hero.lineThree)}</span></h1><p class="hero-intro">${l(copy.hero.intro)}</p><div class="hero-actions"><a class="button primary" href="#work">${l(copy.hero.view)} <span aria-hidden="true">↓</span></a><a class="button text-button" href="mailto:${site.email}">${l(copy.hero.email)} <span aria-hidden="true">↗</span></a></div></div><figure class="hero-visual"><div class="hero-image-wrap"><img src="${window.PORTRAIT_DATA}" alt="Portrait of Yechen Zhu" fetchpriority="high" /></div><figcaption>${l(copy.hero.caption)}</figcaption></figure></section>
      <section class="work-section shell" id="work"><div class="section-heading split-heading"><div><p class="eyebrow">${l(copy.work.eyebrow)}</p><h2>${l(copy.work.title)}</h2></div><p>${l(copy.work.intro)}</p></div><div class="project-grid">${featured.map((project, index) => `<a href="${projectUrl(project.id)}" class="project-card project-card-${index + 1}${project.companion ? " project-pair" : ""}"><div class="project-image"><img src="${asset(project.cover)}" alt="${l(project.coverAlt || project.title)}" loading="${index < 2 ? "eager" : "lazy"}" decoding="async" />${project.companion ? `<img class="project-companion" src="${asset(project.companion)}" alt="" loading="lazy" decoding="async" />` : ""}<span class="card-arrow" aria-hidden="true">↗</span><span class="proof-pill">${l(proof[project.id])}</span></div><div class="project-meta"><div><span class="project-number">${number(index + 1)}</span><h3>${l(project.title)}</h3></div><div class="project-meta-right"><span>${l(project.tags)}</span></div></div></a>`).join("")}</div></section>
      <section class="about-section shell" id="about"><p class="eyebrow">${l(copy.about.eyebrow)}</p><div class="about-intro"><h2>${l(copy.about.title)}</h2><p>${l(copy.about.body)}</p></div><div class="capability-grid">${copy.about.capabilities.map((item) => `<article><span>${item.no}</span><h3>${l(item.title)}</h3><p>${l(item.text)}</p></article>`).join("")}</div></section>
      <section class="experience-section" id="experience"><div class="shell"><p class="eyebrow inverse">${l(copy.experience.eyebrow)}</p><div class="experience-title-row"><h2>${l(copy.experience.title)}</h2><span>${l(copy.experience.education)}</span></div><div class="experience-list">${copy.experience.items.map((item) => `<article><h3>${l(item.org)}</h3><p class="experience-role">${l(item.role)}</p><p>${l(item.text)}</p></article>`).join("")}</div></div></section>
      <section class="archive-section shell"><div class="archive-heading"><div><p class="eyebrow">${l(copy.archive.eyebrow)}</p><h2>${l(copy.archive.title)}</h2></div><span>${number(featured.length + 1)}—${number(projects.length)}</span></div><div class="archive-list">${archive.map((project, index) => `<a href="${projectUrl(project.id)}"><span class="archive-number">${number(featured.length + index + 1)}</span><h3>${l(project.title)}</h3><span>${l(project.tags)}</span><span class="archive-arrow" aria-hidden="true">↗</span></a>`).join("")}</div></section>
      <section class="recognition-section shell"><p class="eyebrow">${l(copy.recognition.eyebrow)}</p><div class="recognition-list">${copy.recognition.items.map((item) => `<article><span>${item.year}</span><h3>${l(item.title)}</h3></article>`).join("")}</div></section>
      <footer class="contact-section" id="contact"><div class="shell"><p class="eyebrow inverse">${l(copy.contact.eyebrow)}</p><h2>${l(copy.contact.title)}</h2><a class="contact-link" href="mailto:${site.email}">${l(copy.contact.action)} <span aria-hidden="true">↗</span></a><div class="footer-meta"><span>${site.email}</span><span>${l(copy.contact.note)}</span><span>© 2026 Yechen Zhu</span></div></div></footer>`;
    document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => { lang = button.dataset.lang; localStorage.setItem("portfolio-language", lang); render(); }));
  }
  render();
})();
