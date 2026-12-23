(function () {
  const { projects } = PortfolioData;
  const root = document.getElementById("project-root");
  const params = new URLSearchParams(location.search);
  const requested = params.get("id");
  const index = Math.max(0, projects.findIndex((project) => project.id === requested));
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const assetMap = {
    "/assets/scentopia-c1.webp":"assets/scentopia-c1.png", "/assets/scentopia-c4.webp":"assets/scentopia-c4.png", "/assets/scentopia-c3.webp":"assets/scentopia-c3.png", "/assets/scentopia-c5.webp":"assets/scentopia-c5.jpg",
    "/assets/proj-brainco.webp":"assets/proj-brainco.jpg", "/assets/brainco-2.webp":"assets/brainco-2.jpg", "/assets/brainco-3.webp":"assets/brainco-3.jpg",
    "/assets/stingray-3.webp":"assets/stingray-3.jpg", "/assets/stingray-shot2.webp":"assets/stingray-shot2.png", "/assets/stingray-shot3.webp":"assets/stingray-shot3.png", "/assets/stingray-2.webp":"assets/stingray-2.jpg", "/assets/stingray-inuse.webp":"assets/stingray-inuse.png", "/assets/stingray-slide26.webp":"assets/stingray-slide26.jpg",
    "/assets/camera-1.webp":"assets/camera-1.jpg", "/assets/camera-2.webp":"assets/camera-2.jpg", "/assets/camera-3.webp":"assets/camera-3.jpg", "/assets/camera-4.webp":"assets/camera-4.jpg",
    "/assets/proj-plantform.webp":"assets/proj-plantform.jpg", "/assets/plantform-2.webp":"assets/plantform-2.jpg", "/assets/plantform-3.webp":"assets/plantform-3.jpg",
    "/assets/proj-plant.webp":"assets/proj-plant.jpg", "/assets/plant-2.webp":"assets/plant-2.png", "/assets/plant-3.webp":"assets/plant-3.jpg",
    "/assets/proj-brick.webp":"assets/proj-brick.jpg", "/assets/brick-2.webp":"assets/brick-2.jpg", "/assets/brick-3.webp":"assets/brick-3.jpg",
    "/assets/proj-butterfly.webp":"assets/proj-butterfly.png", "/assets/butterfly-2.webp":"assets/butterfly-2.jpg", "/assets/butterfly-3.webp":"assets/butterfly-3.png",
    "/assets/proj-pajama.webp":"assets/proj-pajama.jpg", "/assets/pajama-2.webp":"assets/pajama-2.jpg", "/assets/pajama-3.webp":"assets/pajama-3.jpg",
    "/assets/proj-emofirefly.webp":"assets/proj-emofirefly.png", "/assets/emofirefly-2.webp":"assets/emofirefly-2.jpg", "/assets/emofirefly-3.webp":"assets/emofirefly-3.png",
    "/assets/proj-divcap.webp":"assets/proj-divcap.png", "/assets/divcap-2.webp":"assets/divcap-2.png",
    "/assets/proj-cnc.webp":"assets/proj-cnc.jpg", "/assets/cnc-2.webp":"assets/cnc-2.jpg", "/assets/cnc-3.webp":"assets/cnc-3.png",
    "/assets/proj-other.webp":"assets/proj-other.jpg", "/assets/other-2.webp":"assets/other-2.jpg", "/assets/other-3.webp":"assets/other-3.jpg",
  };
  const labels = {
    allWork:{en:"All work",zh:"全部作品"}, role:{en:"Role",zh:"职责"}, type:{en:"Type",zh:"类型"}, year:{en:"Year",zh:"年份"}, tools:{en:"Tools",zh:"工具"}, overview:{en:"Overview",zh:"项目概述"}, caseStudy:{en:"Case study",zh:"案例分析"}, gallery:{en:"Development & outcome",zh:"开发过程与成果"}, next:{en:"Next project",zh:"下一个项目"},
    captions:[{en:"Form and system development",zh:"造型与系统开发"},{en:"Prototype and design detail",zh:"原型与设计细节"},{en:"Fabrication and implementation",zh:"制作与实现"},{en:"Use context and final outcome",zh:"使用场景与最终成果"},{en:"Project documentation",zh:"项目记录"}],
  };
  let lang = localStorage.getItem("portfolio-language") === "zh" ? "zh" : "en";
  const l = (value) => value[lang];
  const asset = (src) => assetMap[src] || src.replace(/^\//, "");
  const projectUrl = (id) => `project.html?id=${encodeURIComponent(id)}`;
  const detailed = typeof CaseStudies !== "undefined" && CaseStudies.includes(project.id);
  function render() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = `${l(project.title)} — Yechen Zhu`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = l(project.subtitle);
    root.classList.toggle("study-page", detailed);
    const facts = [[labels.role,project.role],[labels.type,project.type],[labels.year,{en:project.year,zh:project.year}],[labels.tools,{en:project.tools,zh:project.tools}]];
    root.innerHTML = `<header class="project-header"><a class="brand" href="index.html#top" aria-label="Yechen Zhu — home">YECHEN<span>.</span>ZHU</a><div class="project-header-actions"><a class="back-link" href="index.html#work"><span aria-hidden="true">←</span> ${l(labels.allWork)}</a><div class="language-switch" aria-label="Language"><button type="button" data-lang="en" class="${lang === "en" ? "active" : ""}" aria-pressed="${lang === "en"}">EN</button><button type="button" data-lang="zh" class="${lang === "zh" ? "active" : ""}" aria-pressed="${lang === "zh"}">中</button></div></div></header>
      ${detailed ? CaseStudies.page(project, lang, asset) : `      <section class="project-hero shell"><p class="eyebrow">${l(project.tags)} · ${project.year}</p><div class="project-title-row"><h1>${l(project.title)}</h1><p>${l(project.subtitle)}</p></div><dl class="project-facts">${facts.map(([key,value]) => `<div><dt>${l(key)}</dt><dd>${l(value)}</dd></div>`).join("")}</dl></section>
      <figure class="project-lead shell"><div><img src="${asset(project.cover)}" alt="${l(project.coverAlt || project.title)}" fetchpriority="high" /></div><figcaption><span>${l(project.title)}</span><span>${l(project.type)} · ${project.year}</span></figcaption></figure>
      <section class="project-overview shell"><p class="eyebrow">${l(labels.overview)}</p><div>${project.overview.map((paragraph) => `<p>${l(paragraph)}</p>`).join("")}</div></section>
      <section class="case-section" id="case-study"><div class="shell"><p class="eyebrow inverse">${l(labels.caseStudy)}</p><div class="case-grid">${project.highlights.map((highlight, i) => `<article><span>0${i + 1} · ${l(highlight.label)}</span><h2>${l(highlight.title)}</h2><p>${l(highlight.text)}</p></article>`).join("")}</div></div></section>
      ${project.gallery.length ? `<section class="project-gallery shell"><div class="gallery-heading"><p class="eyebrow">${l(labels.gallery)}</p><span>${String(project.gallery.length).padStart(2,"0")} ${lang === "zh" ? "张图片" : "images"}</span></div><div class="gallery-grid gallery-${project.id}">${project.gallery.map((image,i) => `<figure><div><img src="${asset(image)}" alt="${l(project.title)} — ${l(project.captions?.[i] || labels.captions[i % labels.captions.length])}" loading="lazy" decoding="async" /></div><figcaption><span>${String(i + 1).padStart(2,"0")}</span><span>${l(project.captions?.[i] || labels.captions[i % labels.captions.length])}</span></figcaption></figure>`).join("")}</div></section>` : ""}
`}
      <section class="next-project"><div class="shell"><p class="eyebrow inverse">${l(labels.next)}</p><a href="${projectUrl(next.id)}"><span>${l(next.title)}</span><span aria-hidden="true">↗</span></a></div></section>`;
    if (detailed) CaseStudies.bind(root);
    root.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
      if (lang === button.dataset.lang) return;
      const sections = [...root.querySelectorAll(".study-block")];
      const active = sections.filter(el => el.getBoundingClientRect().top < 150).pop();
      const offset = active?.getBoundingClientRect().top;
      lang = button.dataset.lang;
      localStorage.setItem("portfolio-language", lang);
      render();
      if (active) window.scrollBy({top: document.getElementById(active.id).getBoundingClientRect().top - offset, behavior:"instant"});
      root.querySelector("[data-lang].active").focus({preventScroll:true});
    }));
  }
  render();
})();
