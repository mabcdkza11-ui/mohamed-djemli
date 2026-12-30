const navShell = document.querySelector(".nav-shell");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector("#navLinks");
const languageButtons = document.querySelectorAll(".language-button");
const scrollProgress = document.querySelector(".scroll-progress");
const toastEl = document.querySelector("#toast");

const translations = {
  ar: {
    lang: "ar",
    dir: "rtl",
    title: "محمد جملي | مبرمج ومبدع رقمي",
    brandName: "محمد جملي",
    ariaMenuOpen: "فتح القائمة",
    nav: ["الرئيسية", "عني", "أعمالي", "الصور", "تواصلاتي"],
    navCta: "ابدأ مشروعك",
    availability: "متاح للعمل على مشاريع جديدة",
    heroTitle: ["أصنع تجارب", "رقمية استثنائية"],
    heroIntro: "مطوّر ومصمم أجمع بين دقة البرمجة وجمال التصميم لأحوّل الأفكار الطموحة إلى مواقع ومنتجات رقمية سريعة ولا تُنسى",
    primaryAction: "استكشف أعمالي",
    secondaryAction: "تواصلاتي",
    stats: ["سنوات خبرة", "مشروع مكتمل", "عميل سعيد"],
    statusLabel: "الحالة",
    statusValue: "بناء شيء رائع",
    marquee: ["تصميم واجهات", "تطوير الويب", "هوية بصرية", "تجربة مستخدم"],
    aboutKicker: "01 — من أنا",
    aboutTitle: ["أحوّل التفاصيل الصغيرة إلى", "تجارب كبيرة"],
    aboutLead: "أؤمن بأن أفضل المنتجات الرقمية تُبنى عند تقاطع الإبداع والمنطق — واجهات واضحة، أداء سريع، ولمسة جمالية تبقى في الذاكرة",
    services: [
      ["تصميم المنتج", "واجهات حديثة مدروسة بعناية تركّز على سهولة الاستخدام وتمنح الزائر تجربة مريحة ومقنعة"],
      ["تطوير الويب", "مواقع سريعة ومتجاوبة مع كل الشاشات مبنية بكود نظيف وجاهز للأداء العالي"],
      ["الهوية البصرية", "أنظمة ألوان وخطوط متناسقة تمنح علامتك الشخصية حضورًا قويًا ومختلفًا"]
    ],
    workKicker: "02 — أعمال مختارة",
    workTitle: ["مشاريع صنعت", "أثرًا حقيقيًا"],
    workLink: "اطلب مشروعًا مشابهًا",
    viewDetails: "عرض التفاصيل ↗",
    roleLabel: "الدور",
    yearLabel: "السنة",
    projects: [
      ["براندنج وتجربة مستخدم", "منصة دايموند الرقمية", "2026"],
      ["تطبيق موبايل", "تطبيق باث", "2025"],
      ["هوية بصرية", "استوديو فورم", "2025"]
    ],
    projectDetails: [
      {
        description: "منصة رقمية متكاملة تجمع بين الهوية البصرية الجريئة وتجربة مستخدم سريعة وسلسة لعرض الخدمات الرقمية وإدارة العملاء",
        role: "تصميم واجهات وتطوير ويب",
        tags: ["UI/UX", "Design System", "Frontend"]
      },
      {
        description: "تطبيق جوال لتتبع العادات والأهداف اليومية مع رسوم بيانية تفاعلية وتجربة استخدام مريحة تركز على الوضوح",
        role: "تصميم المنتج والتفاعل",
        tags: ["Mobile App", "Product Design", "Prototyping"]
      },
      {
        description: "هوية بصرية معاصرة ونظام طباعي جريء لاستوديو إبداعي، مصممة لتبرز في الوسائط الرقمية والمطبوعة",
        role: "الإخراج الفني والهوية",
        tags: ["Branding", "Art Direction", "Typography"]
      }
    ],
    galleryKicker: "03 — من إنستغرام",
    galleryTitle: ["لحظات من", "عدستي"],
    socialsKicker: "04 — تواصلاتي",
    socialsTitle: ["تواصل معي", "أينما كنت"],
    socialsSub: "كل حساباتي الرسمية في مكان واحد — اختر المنصة التي تفضلها وتواصل معي مباشرة",
    socialsDescriptions: [
      "الصور، اليوميات، وأحدث أعمالي البصرية",
      "تواصل سريع ومباشر للمشاريع والاستفسارات",
      "مقاطع قصيرة وإبداع يومي",
      "لقطات عفوية ومباشرة",
      "البرمجة، المشاريع، والتواصل المهني",
      "للعروض الرسمية والتعاونات"
    ],
    contactKicker: "05 — لنبدأ العمل معًا",
    contactTitle: ["لديك فكرة مشروع؟", "لنجعلها واقعًا"],
    copy: "نسخ البريد",
    copied: "تم نسخ البريد ✓",
    whatsappCta: "راسلني على واتساب",
    rights: "محمد جملي — جميع الحقوق محفوظة",
    backTop: "العودة للأعلى ↑"
  },
  en: {
    lang: "en",
    dir: "ltr",
    title: "Mohamed Djemli | Developer & Digital Creator",
    brandName: "Mohamed Djemli",
    ariaMenuOpen: "Open menu",
    nav: ["Home", "About", "Work", "Gallery", "Socials"],
    navCta: "Start a project",
    availability: "Available for new projects",
    heroTitle: ["I craft", "exceptional digital experiences"],
    heroIntro: "A developer and designer blending clean engineering with thoughtful aesthetics to turn ambitious ideas into fast, unforgettable web products",
    primaryAction: "Explore my work",
    secondaryAction: "My Socials",
    stats: ["Years of experience", "Projects completed", "Happy clients"],
    statusLabel: "Status",
    statusValue: "Building something great",
    marquee: ["Interface design", "Web development", "Visual identity", "User experience"],
    aboutKicker: "01 — About me",
    aboutTitle: ["I turn small details into", "big experiences"],
    aboutLead: "I believe the best digital products live at the intersection of creativity and logic — clear interfaces, fast performance, and memorable craft",
    services: [
      ["Product design", "Modern, user-centered interfaces built for clarity, comfort, and conversion"],
      ["Web development", "Fast, responsive websites engineered with clean code and high performance"],
      ["Visual identity", "Cohesive color and typography systems that make your brand stand out"]
    ],
    workKicker: "02 — Selected work",
    workTitle: ["Projects built to make", "a real impact"],
    workLink: "Request a similar project",
    viewDetails: "View details ↗",
    roleLabel: "Role",
    yearLabel: "Year",
    projects: [
      ["Branding & UX", "Diamond Digital Platform", "2026"],
      ["Mobile app", "Path App", "2025"],
      ["Visual identity", "Form Studio", "2025"]
    ],
    projectDetails: [
      {
        description: "A cohesive digital platform pairing a bold visual identity with a fast, seamless user experience for showcasing digital services",
        role: "UI/UX & Web Development",
        tags: ["UI/UX", "Design System", "Frontend"]
      },
      {
        description: "A mobile app for tracking daily habits and goals with interactive analytics and a calm, clarity-first interface",
        role: "Product & Interaction Design",
        tags: ["Mobile App", "Product Design", "Prototyping"]
      },
      {
        description: "A contemporary visual identity and bold typographic system for a creative studio, crafted for both digital and print",
        role: "Art Direction & Branding",
        tags: ["Branding", "Art Direction", "Typography"]
      }
    ],
    galleryKicker: "03 — From Instagram",
    galleryTitle: ["Moments from", "my lens"],
    socialsKicker: "04 — My Socials",
    socialsTitle: ["Connect with me", "anywhere"],
    socialsSub: "All my official accounts in one place — pick your favorite platform and reach out directly",
    socialsDescriptions: [
      "Photos, stories, and my latest visual work",
      "Fast, direct chat for projects & inquiries",
      "Short clips and daily creativity",
      "Spontaneous moments & behind the scenes",
      "Coding, projects, and professional updates",
      "For official proposals and collaborations"
    ],
    contactKicker: "05 — Let's work together",
    contactTitle: ["Have a project idea?", "Let's make it real"],
    copy: "Copy email",
    copied: "Email copied ✓",
    whatsappCta: "Message on WhatsApp",
    rights: "Mohamed Djemli — All rights reserved",
    backTop: "Back to top ↑"
  },
  fr: {
    lang: "fr",
    dir: "ltr",
    title: "Mohamed Djemli | Développeur & Créateur Numérique",
    brandName: "Mohamed Djemli",
    ariaMenuOpen: "Ouvrir le menu",
    nav: ["Accueil", "À propos", "Projets", "Galerie", "Réseaux"],
    navCta: "Démarrer un projet",
    availability: "Disponible pour de nouveaux projets",
    heroTitle: ["Je crée des", "expériences digitales d'exception"],
    heroIntro: "Développeur et designer, j'unis précision technique et esthétique soignée pour transformer vos idées en produits web rapides et mémorables",
    primaryAction: "Voir mes projets",
    secondaryAction: "Mes Réseaux",
    stats: ["Années d'expérience", "Projets réalisés", "Clients satisfaits"],
    statusLabel: "Statut",
    statusValue: "Créer quelque chose de grand",
    marquee: ["Design d'interfaces", "Développement web", "Identité visuelle", "Expérience utilisateur"],
    aboutKicker: "01 — À propos",
    aboutTitle: ["Je transforme les détails en", "grandes expériences"],
    aboutLead: "Je crois que les meilleurs produits naissent à la croisée de la créativité et de la logique — des interfaces claires, rapides et marquantes",
    services: [
      ["Conception produit", "Des interfaces modernes et intuitives pensées pour l'utilisateur"],
      ["Développement web", "Des sites rapides et responsives bâtis avec un code propre et performant"],
      ["Identité visuelle", "Des systèmes visuels cohérents pour affirmer votre marque"]
    ],
    workKicker: "02 — Projets sélectionnés",
    workTitle: ["Des projets pensés pour", "avoir un impact"],
    workLink: "Demander un projet similaire",
    viewDetails: "Voir détails ↗",
    roleLabel: "Rôle",
    yearLabel: "Année",
    projects: [
      ["Branding & UX", "Plateforme Diamond", "2026"],
      ["Application mobile", "Application Path", "2025"],
      ["Identité visuelle", "Studio Form", "2025"]
    ],
    projectDetails: [
      {
        description: "Une plateforme numérique complète mêlant identité visuelle audacieuse et expérience utilisateur fluide pour présenter des services digitaux",
        role: "UI/UX & Développement Web",
        tags: ["UI/UX", "Design System", "Frontend"]
      },
      {
        description: "Une application mobile de suivi d'habitudes et d'objectifs avec graphiques interactifs et une interface épurée",
        role: "Design Produit & Interaction",
        tags: ["Mobile App", "Product Design", "Prototyping"]
      },
      {
        description: "Une identité visuelle contemporaine et un système typographique affirmé pour un studio créatif, pensé pour le web et l'imprimé",
        role: "Direction Artistique & Branding",
        tags: ["Branding", "Art Direction", "Typography"]
      }
    ],
    galleryKicker: "03 — Sur Instagram",
    galleryTitle: ["Instants capturés", "par mon objectif"],
    socialsKicker: "04 — Mes Réseaux",
    socialsTitle: ["Restons en contact", "partout"],
    socialsSub: "Tous mes comptes officiels au même endroit — choisissez votre plateforme préférée",
    socialsDescriptions: [
      "Photos, stories et mes dernières créations",
      "Contact rapide pour projets et demandes",
      "Formats courts et créativité quotidienne",
      "Instants spontanés au quotidien",
      "Code, projets et actualités pro",
      "Pour vos propositions et collaborations"
    ],
    contactKicker: "05 — Travaillons ensemble",
    contactTitle: ["Une idée de projet ?", "Concrétisons-la"],
    copy: "Copier l’e-mail",
    copied: "E-mail copié ✓",
    whatsappCta: "Écrire sur WhatsApp",
    rights: "Mohamed Djemli — Tous droits réservés",
    backTop: "Haut de page ↑"
  }
};

let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function applyLanguage(language) {
  const text = translations[language] || translations.en;
  document.documentElement.lang = text.lang;
  document.documentElement.dir = text.dir;
  document.title = text.title;

  document.querySelectorAll(".brand-name").forEach((el) => {
    el.textContent = text.brandName;
  });
  document.querySelectorAll(".nav-links a").forEach((link, i) => {
    if (text.nav[i]) link.textContent = text.nav[i];
  });
  document.querySelector(".nav-cta").textContent = text.navCta;
  menuButton.setAttribute("aria-label", text.ariaMenuOpen);

  document.querySelector(".status-pill-text").textContent = text.availability;
  document.querySelector("#hero-title").innerHTML = `${text.heroTitle[0]} <span class="gradient-text">${text.heroTitle[1]}</span>`;
  document.querySelector(".hero-intro").textContent = text.heroIntro;
  document.querySelector(".hero-actions .btn-primary span").textContent = text.primaryAction;
  document.querySelector(".hero-actions .btn-outline").textContent = text.secondaryAction;

  document.querySelector("#statusLabel").textContent = text.statusLabel;
  document.querySelector("#statusValue").textContent = text.statusValue;
  document.querySelectorAll(".stat-card span").forEach((el, i) => {
    if (text.stats[i]) el.textContent = text.stats[i];
  });

  const marqueeTrack = document.querySelector(".marquee-track");
  const marqueeGroup = text.marquee.map((item) => `<span>${item}</span><i></i>`).join("");
  marqueeTrack.innerHTML = `
    <div class="marquee-group">${marqueeGroup}</div>
    <div class="marquee-group" aria-hidden="true">${marqueeGroup}</div>
  `;

  document.querySelector("#about .section-kicker").textContent = text.aboutKicker;
  document.querySelector("#about-title").innerHTML = `${text.aboutTitle[0]} <em>${text.aboutTitle[1]}</em>`;
  document.querySelector("#about .section-lead").textContent = text.aboutLead;
  document.querySelectorAll(".service-card").forEach((card, i) => {
    card.querySelector("h3").textContent = text.services[i][0];
    card.querySelector("p").textContent = text.services[i][1];
  });

  document.querySelector("#work .section-kicker").textContent = text.workKicker;
  document.querySelector("#work-title").innerHTML = `${text.workTitle[0]} <em>${text.workTitle[1]}</em>`;
  document.querySelector("#workCtaLink").childNodes[0].textContent = `${text.workLink} `;
  document.querySelectorAll(".project-pill").forEach((el) => {
    el.textContent = text.viewDetails;
  });
  document.querySelectorAll(".project-info").forEach((info, i) => {
    info.querySelector("p").textContent = text.projects[i][0];
    info.querySelector("h3").textContent = text.projects[i][1];
    info.querySelector("span").textContent = text.projects[i][2];
  });

  document.querySelector("#gallery .section-kicker").textContent = text.galleryKicker;
  document.querySelector("#gallery-title").innerHTML = `${text.galleryTitle[0]} <em>${text.galleryTitle[1]}</em>`;

  document.querySelector("#socials .section-kicker").textContent = text.socialsKicker;
  document.querySelector("#socials-title").innerHTML = `${text.socialsTitle[0]} <em>${text.socialsTitle[1]}</em>`;
  document.querySelector("#socialsSub").textContent = text.socialsSub;
  document.querySelectorAll(".hub-card .hub-body p").forEach((el, i) => {
    if (text.socialsDescriptions[i]) el.textContent = text.socialsDescriptions[i];
  });

  document.querySelector("#contact .section-kicker").textContent = text.contactKicker;
  document.querySelector("#contact-title").innerHTML = `${text.contactTitle[0]}<br /><em>${text.contactTitle[1]}</em>`;
  document.querySelector("#copyEmailBtn").textContent = text.copy;
  document.querySelector("#whatsappCta").textContent = text.whatsappCta;

  document.querySelector("#modalRoleLabel").textContent = text.roleLabel;
  document.querySelector("#modalYearLabel").textContent = text.yearLabel;
  document.querySelector("#modalCta").textContent = text.workLink;

  document.querySelector("#footerRights").innerHTML = `© <span id="year">${new Date().getFullYear()}</span> ${text.rights}`;
  document.querySelector("#backTop").textContent = text.backTop;

  languageButtons.forEach((btn) => {
    const active = btn.dataset.language === language;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  try { localStorage.setItem("portfolio-language", language); } catch {}
}

languageButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.language));
});

// Mobile menu
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Scroll progress & active nav
const sectionLinks = [...document.querySelectorAll(".nav-links a")];
function onScroll() {
  navShell.classList.toggle("scrolled", window.scrollY > 24);
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;

  let current = sectionLinks[0];
  sectionLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.getBoundingClientRect().top < window.innerHeight * 0.42) {
      current = link;
    }
  });
  sectionLinks.forEach((link) => link.classList.toggle("active", link === current));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i % 3, 2) * 80}ms`;
  revealObserver.observe(el);
});

// Stats counter
const stats = document.querySelectorAll("[data-count]");
const statsObserver = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    stats.forEach((stat) => {
      const target = Number(stat.dataset.count);
      const start = performance.now();
      const duration = 850;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        stat.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    statsObserver.disconnect();
  },
  { threshold: 0.4 }
);
statsObserver.observe(document.querySelector(".bento-stats"));

// Portrait upload
const portrait = document.querySelector("#portrait");
const portraitImage = document.querySelector("#portraitImage");

const showPortrait = () => portrait.classList.add("has-image");
if (portraitImage.complete && portraitImage.naturalWidth) showPortrait();
else portraitImage.addEventListener("load", showPortrait);

try {
  const savedPortrait = localStorage.getItem("portfolio-portrait");
  if (savedPortrait) {
    portraitImage.src = savedPortrait;
  } else {
    portraitImage.src = "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.35%20AM.jpeg";
  }
} catch {
  portraitImage.src = "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.35%20AM.jpeg";
}

// Copy email
const copyEmailBtn = document.querySelector("#copyEmailBtn");
copyEmailBtn.addEventListener("click", async () => {
  const email = "mabcdkza11@gmail.com";
  const lang = document.documentElement.lang || "en";
  const text = translations[lang] || translations.en;
  try {
    await navigator.clipboard.writeText(email);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }
  copyEmailBtn.textContent = text.copied;
  showToast(text.copied);
  setTimeout(() => {
    const currentLang = document.documentElement.lang || "en";
    copyEmailBtn.textContent = (translations[currentLang] || translations.en).copy;
  }, 2200);
});

// Project Modal
const projectModal = document.querySelector("#projectModal");
const modalClose = document.querySelector("#modalClose");
const modalCta = document.querySelector("#modalCta");

function openProjectModal(index) {
  const lang = document.documentElement.lang || "en";
  const text = translations[lang] || translations.en;
  const meta = text.projects[index];
  const detail = text.projectDetails[index];
  if (!meta || !detail) return;

  document.querySelector("#modalCategory").textContent = meta[0];
  document.querySelector("#modalTitle").textContent = meta[1];
  document.querySelector("#modalYear").textContent = meta[2];
  document.querySelector("#modalDescription").textContent = detail.description;
  document.querySelector("#modalRole").textContent = detail.role;
  document.querySelector("#modalTags").innerHTML = detail.tags.map((t) => `<span>${t}</span>`).join("");

  projectModal.classList.add("open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
}

function closeProjectModal() {
  projectModal.classList.remove("open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
}

document.querySelectorAll(".project-card[data-project]").forEach((card) => {
  const idx = Number(card.dataset.project);
  card.addEventListener("click", () => openProjectModal(idx));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProjectModal(idx);
    }
  });
});
modalClose.addEventListener("click", closeProjectModal);
modalCta.addEventListener("click", closeProjectModal);
projectModal.querySelector("[data-close-modal]").addEventListener("click", closeProjectModal);

// Instagram Gallery & Lightbox
const galleryItems = [...document.querySelectorAll(".gallery-item")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxClose = document.querySelector("#lightboxClose");

function setGalleryImage(slotIndex, src) {
  const item = galleryItems[slotIndex];
  if (!item || !src) return;
  item.querySelector("img").src = src;
  item.classList.add("has-image");
}

function loadGallery() {
  const galleryCandidates = [
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.35%20AM.jpeg",
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.35%20AM%20(1).jpeg",
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.35%20AM%20(2).jpeg",
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.36%20AM.jpeg",
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.36%20AM%20(1).jpeg",
    "./images/WhatsApp%20Image%202026-12-30%20at%2012.44.36%20AM%20(2).jpeg"
  ];

  try {
    const saved = JSON.parse(localStorage.getItem("portfolio-gallery") || "[]");
    if (Array.isArray(saved) && saved.length) {
      saved.slice(0, galleryItems.length).forEach((src, i) => {
        setGalleryImage(i, src);
        const img = galleryItems[i].querySelector("img");
        img.onerror = () => {
          const fallback = galleryCandidates[i];
          if (fallback) img.src = fallback;
          else galleryItems[i].classList.remove("has-image");
        };
      });
    }
  } catch {}

  galleryItems.forEach((_, i) => {
    const candidate = galleryCandidates[i];
    if (!candidate) return;

    const item = galleryItems[i];
    const img = item.querySelector("img");
    if (!item.classList.contains("has-image")) {
      img.onerror = () => item.classList.remove("has-image");
      img.src = candidate;
      item.classList.add("has-image");
    }
  });
}
loadGallery();

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("menu-open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.classList.contains("has-image")) {
      const img = item.querySelector("img");
      openLightbox(img.src, img.alt);
    }
  });
});
lightboxClose.addEventListener("click", closeLightbox);
lightbox.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (projectModal.classList.contains("open")) closeProjectModal();
    if (lightbox.classList.contains("open")) closeLightbox();
  }
});

// Initialize language
let savedLanguage = "en";
try { savedLanguage = localStorage.getItem("portfolio-language") || "en"; } catch {}
applyLanguage(savedLanguage);
