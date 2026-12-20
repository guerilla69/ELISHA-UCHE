(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function parseVideoEmbed(url) {
    if (!url) return null;
    const trimmed = url.trim();

    // Direct local or remote video file
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
      return { type: "video", src: trimmed };
    }

    // Google Drive file link -> preview iframe
    const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
    if (driveMatch && driveMatch[1]) {
      return {
        type: "iframe",
        src: "https://drive.google.com/file/d/" + driveMatch[1] + "/preview"
      };
    }

    // YouTube (watch, youtu.be, shorts, embed)
    const ytMatch = trimmed.match(
      /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
    );
    if (ytMatch && ytMatch[1]) {
      return {
        type: "iframe",
        src: "https://www.youtube.com/embed/" + ytMatch[1] + "?autoplay=1&rel=0"
      };
    }

    // Vimeo
    const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (vimeoMatch && vimeoMatch[1]) {
      return {
        type: "iframe",
        src: "https://player.vimeo.com/video/" + vimeoMatch[1] + "?autoplay=1"
      };
    }

    return { type: "iframe", src: trimmed };
  }

  // Document title & brand
  document.title = data.pageTitle || data.siteName;
  document.getElementById("siteName").textContent = data.siteName;
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // ========================================================================
  // Hero
  // ========================================================================
  const heroMedia = document.getElementById("heroMedia");
  const heroFallback = heroMedia.querySelector(".hero-fallback-bg");
  if (data.hero.backgroundVideo) {
    const video = el("video", "hero-bg-media");
    video.src = data.hero.backgroundVideo;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    heroMedia.insertBefore(video, heroFallback ? heroFallback.nextSibling : null);
    if (heroFallback) heroFallback.style.display = "none";
  } else if (data.hero.backgroundImage) {
    const img = el("img", "hero-bg-media");
    img.src = data.hero.backgroundImage;
    img.alt = "";
    heroMedia.insertBefore(img, heroFallback ? heroFallback.nextSibling : null);
    if (heroFallback) heroFallback.style.display = "none";
  }

  document.getElementById("heroEyebrow").textContent = data.hero.eyebrow;

  const heroTitle = document.getElementById("heroTitle");
  data.hero.nameLines.forEach(function (line) {
    heroTitle.appendChild(el("span", "", line));
  });

  document.getElementById("heroBio").textContent = data.hero.bio;

  const heroActions = document.getElementById("heroActions");
  if (data.hero.primaryCta) {
    const a = el("a", "btn btn-primary", data.hero.primaryCta.label);
    a.href = data.hero.primaryCta.href;
    heroActions.appendChild(a);
  }
  if (data.hero.secondaryCta) {
    const a = el("a", "btn btn-outline", data.hero.secondaryCta.label);
    a.href = data.hero.secondaryCta.href;
    heroActions.appendChild(a);
  }

  // ========================================================================
  // Work Section
  // ========================================================================
  document.getElementById("workEyebrow").textContent = data.work.eyebrow;
  document.getElementById("workTitle").textContent = data.work.title;

  const catNav = document.getElementById("workCategoryNav");
  const catContainer = document.getElementById("workCategories");

  data.work.categories.forEach(function (cat) {
    // Inline category jump link
    const navLink = el("a");
    navLink.href = "#" + cat.id;
    navLink.appendChild(el("span", "nav-num", cat.number + " / "));
    navLink.appendChild(document.createTextNode(cat.navLabel || cat.title));
    catNav.appendChild(navLink);

    // Category block
    const block = el("div", "category-block reveal");
    block.id = cat.id;

    const heading = el("div", "category-heading");
    heading.appendChild(el("span", "category-num", cat.number + " /"));
    heading.appendChild(el("h3", "category-title", cat.title));
    block.appendChild(heading);

    const grid = el("div", "projects-grid " + (cat.layout || "widescreen-2"));

    // Account showcase cards (grown / monetized / recovered)
    if (cat.type === "accounts") {
      cat.projects.forEach(function (acc) {
        const card = el("a", "account-card");
        card.href = acc.externalUrl;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const top = el("div", "account-top");
        top.appendChild(el("span", "account-tag", acc.label));
        top.appendChild(el("span", "account-arrow", "↗"));

        const mid = el("div", "account-mid");
        mid.appendChild(el("h4", "account-handle", acc.handle));
        if (acc.role) {
          mid.appendChild(el("p", "account-role", acc.role));
        }

        const cta = el("span", "account-cta", acc.ctaText || "VIEW ON INSTAGRAM");

        card.appendChild(top);
        card.appendChild(mid);
        card.appendChild(cta);
        grid.appendChild(card);
      });
    } else {
      // Video / archive project cards
      cat.projects.forEach(function (proj, index) {
        const card = el("article", "project-card");
        const media = el("div", "project-media");

        if (proj.thumbnail) {
          const img = el("img", "project-thumb");
          img.src = proj.thumbnail;
          img.alt = proj.title;
          img.loading = "lazy";
          media.appendChild(img);
        } else if (proj.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(proj.videoUrl)) {
          // Use the actual video frame as a crisp card thumbnail
          const thumbVideo = el("video", "project-thumb-video");
          thumbVideo.src = proj.videoUrl + "#t=1.2";
          thumbVideo.muted = true;
          thumbVideo.playsInline = true;
          thumbVideo.preload = "metadata";
          media.appendChild(thumbVideo);
        } else {
          const placeholder = el(
            "div",
            "project-placeholder placeholder-tone-" + (index % 4)
          );
          media.appendChild(placeholder);
        }

        media.appendChild(el("div", "project-overlay-scrim"));

        if (proj.badgeTop) {
          media.appendChild(el("span", "card-badge card-badge-top", proj.badgeTop));
        }
        if (proj.badgeBottom) {
          media.appendChild(
            el("span", "card-badge card-badge-bottom", proj.badgeBottom)
          );
        }

        if (proj.videoUrl) {
          const playBtn = el("button", "play-btn");
          playBtn.type = "button";
          playBtn.setAttribute("aria-label", "Play " + proj.title);
          playBtn.addEventListener("click", function () {
            openModal(cat.title, proj);
          });
          media.appendChild(playBtn);

          media.style.cursor = "pointer";
          media.addEventListener("click", function (event) {
            if (event.target !== playBtn) {
              openModal(cat.title, proj);
            }
          });
        } else if (proj.externalUrl) {
          const extLink = el("a", "external-btn", "↗");
          extLink.href = proj.externalUrl;
          extLink.target = "_blank";
          extLink.rel = "noopener noreferrer";
          extLink.setAttribute("aria-label", "Open " + proj.title + " on Instagram");
          media.appendChild(extLink);

          media.style.cursor = "pointer";
          media.addEventListener("click", function (event) {
            if (event.target !== extLink) {
              window.open(proj.externalUrl, "_blank", "noopener,noreferrer");
            }
          });
        }

        const meta = el("div", "project-meta");
        meta.appendChild(el("h4", "project-title", proj.title));
        if (proj.subtitle) {
          meta.appendChild(el("p", "project-subtitle", proj.subtitle));
        }
        if (proj.role) {
          meta.appendChild(el("p", "project-role", proj.role));
        }
        if (proj.accentNote) {
          meta.appendChild(el("p", "project-accent", proj.accentNote));
        }

        card.appendChild(media);
        card.appendChild(meta);
        grid.appendChild(card);
      });
    }

    block.appendChild(grid);
    catContainer.appendChild(block);
  });

  // ========================================================================
  // About Section
  // ========================================================================
  document.getElementById("aboutEyebrow").textContent = data.about.eyebrow;
  document.getElementById("aboutTitle").textContent = data.about.title;
  document.getElementById("aboutBio").textContent = data.about.bio;

  const portraitFrame = document.getElementById("portraitFrame");
  if (data.about.portraitImage) {
    const img = el("img");
    img.src = data.about.portraitImage;
    img.alt = data.about.portraitAlt || data.siteName;
    img.loading = "lazy";
    portraitFrame.appendChild(img);
  } else {
    const ph = el("div", "portrait-placeholder");
    ph.appendChild(el("span", "", "Portrait Photo Placeholder"));
    ph.appendChild(el("code", "", "assets/portrait.jpg"));
    portraitFrame.appendChild(ph);
  }

  document.getElementById("trainingLabel").textContent = data.about.trainingLabel;
  const trainingList = document.getElementById("trainingList");
  (data.about.training || []).forEach(function (item) {
    trainingList.appendChild(el("div", "training-item", item));
  });

  // ========================================================================
  // Services Section
  // ========================================================================
  document.getElementById("servicesEyebrow").textContent = data.services.eyebrow;
  document.getElementById("servicesTitle").textContent = data.services.title;

  const servicesList = document.getElementById("servicesList");
  data.services.items.forEach(function (service) {
    const item = el("div", "service-item reveal");

    const trigger = el("button", "service-trigger");
    trigger.type = "button";
    trigger.setAttribute("aria-expanded", "false");

    const left = el("span", "service-trigger-left");
    left.appendChild(el("span", "service-num", service.number));
    left.appendChild(el("span", "service-title", service.title));

    trigger.appendChild(left);
    trigger.appendChild(el("span", "service-plus", "+"));

    const panel = el("div", "service-panel");
    const panelInner = el("div", "service-panel-inner");
    panelInner.appendChild(el("p", "service-desc", service.description || ""));
    panel.appendChild(panelInner);

    trigger.addEventListener("click", function () {
      const isOpen = item.classList.contains("is-open");
      servicesList.querySelectorAll(".service-item.is-open").forEach(function (openItem) {
        openItem.classList.remove("is-open");
        openItem.querySelector(".service-trigger").setAttribute("aria-expanded", "false");
      });
      if (!isOpen && service.description) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    item.appendChild(trigger);
    item.appendChild(panel);
    servicesList.appendChild(item);
  });

  // ========================================================================
  // Contact / Footer
  // ========================================================================
  document.getElementById("contactEyebrow").textContent = data.contact.eyebrow;

  const contactTitle = document.getElementById("contactTitle");
  data.contact.titleLines.forEach(function (line) {
    contactTitle.appendChild(el("span", "", line));
  });

  const contactCards = document.getElementById("contactCards");
  const cardsData = data.contact.cards || [
    {
      label: data.contact.whatsappLabel,
      value: data.contact.whatsappDisplay,
      href: data.contact.whatsappLink,
      external: true
    },
    {
      label: data.contact.emailLabel,
      value: data.contact.email,
      href: "mailto:" + data.contact.email,
      external: false
    }
  ];

  cardsData.forEach(function (cardInfo) {
    const card = el("a", "contact-card");
    card.href = cardInfo.href;
    if (cardInfo.external) {
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }
    card.appendChild(el("span", "contact-card-label", cardInfo.label));
    card.appendChild(el("span", "contact-card-value", cardInfo.value));
    contactCards.appendChild(card);
  });

  document.getElementById("footerWordmark").textContent = data.contact.footerWordmark;

  // ========================================================================
  // Modal Player
  // ========================================================================
  const modal = document.getElementById("videoModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const playerContainer = document.getElementById("modalPlayerContainer");

  function openModal(categoryTitle, proj) {
    modalCategory.textContent = categoryTitle;
    modalTitle.textContent = proj.title;
    playerContainer.innerHTML = "";

    const parsed = parseVideoEmbed(proj.videoUrl);
    if (!parsed) {
      const empty = el("div", "modal-empty");
      empty.appendChild(el("p", "", "No video link added for this project yet."));
      empty.appendChild(el("code", "", "content.js → videoUrl"));
      playerContainer.appendChild(empty);
    } else if (parsed.type === "video") {
      const video = el("video");
      video.src = parsed.src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      playerContainer.appendChild(video);
    } else {
      const iframe = el("iframe");
      iframe.src = parsed.src;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      playerContainer.appendChild(iframe);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    playerContainer.innerHTML = "";
    document.body.style.overflow = "";
  }

  modalBackdrop.addEventListener("click", closeModal);
  modalClose.addEventListener("click", closeModal);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  // ========================================================================
  // Mobile Navigation
  // ========================================================================
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  menuToggle.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // ========================================================================
  // Scroll Reveal & Active Nav Highlight
  // ========================================================================
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealItems.forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = siteNav.querySelectorAll("a");

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = "";
    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop) {
        current = section.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
})();
