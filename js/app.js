(function () {
  "use strict";

  const content = window.SITE_CONTENT;
  if (!content) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1. Единый набор чистых векторных иконок (stroke 1.75)
     ========================================================= */
  const ICONS = {
    funnel:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16l-6.2 7.2a1 1 0 0 0-.3.7V19l-3-1.6v-4.5a1 1 0 0 0-.3-.7L4 5Z"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2A4.8 4.8 0 0 1 21 19"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5L2 12.5l7 2.5M21 5l-2.5 14-6-4.5M21 5L9 15m0 0v4.5l3.5-3.2"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevron:
      '<svg class="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
  };

  function byId(id) {
    return document.getElementById(id);
  }

  /* =========================================================
     2. Рендер контента из js/content.js
     ========================================================= */
  function renderContent() {
    byId("brand-name").textContent = content.brand.name;
    byId("footer-note").textContent = content.brand.footerNote;

    // Навигация (десктоп + мобильное меню)
    const desktopNav = byId("desktop-nav");
    const mobileNav = byId("mobile-nav");
    content.nav.forEach(function (item) {
      const aDesktop = document.createElement("a");
      aDesktop.href = item.href;
      aDesktop.textContent = item.label;
      desktopNav.appendChild(aDesktop);

      const aMobile = document.createElement("a");
      aMobile.href = item.href;
      aMobile.textContent = item.label;
      aMobile.addEventListener("click", closeMobileMenu);
      mobileNav.appendChild(aMobile);
    });

    // Hero
    byId("hero-eyebrow").textContent = content.hero.eyebrow;
    byId("hero-title").textContent = content.hero.title;
    byId("hero-subtitle").textContent = content.hero.subtitle;
    byId("hero-secondary").textContent = content.hero.secondaryLabel;
    byId("hero-secondary").href = content.hero.secondaryHref;
    const heroPhoto = byId("hero-photo");
    heroPhoto.src = content.hero.photo;
    heroPhoto.alt = content.hero.photoAlt;

    // Обо мне
    byId("about-title").textContent = content.about.title;
    byId("about-lead").textContent = content.about.lead;
    const aboutPhoto = byId("about-photo");
    aboutPhoto.src = content.about.photo;
    aboutPhoto.alt = content.about.photoAlt;

    const aboutParagraphs = byId("about-paragraphs");
    content.about.paragraphs.forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      aboutParagraphs.appendChild(p);
    });

    const factsStrip = byId("about-facts");
    content.about.facts.forEach(function (fact) {
      const box = document.createElement("div");
      box.className = "fact-item";
      box.innerHTML =
        '<div class="fact-value"></div><div class="fact-label"></div>';
      box.querySelector(".fact-value").textContent = fact.value;
      box.querySelector(".fact-label").textContent = fact.label;
      factsStrip.appendChild(box);
    });

    // Возможности (асимметричный Bento, 4 кликабельные карточки)
    byId("cap-title").textContent = content.capabilities.title;
    byId("cap-subtitle").textContent = content.capabilities.subtitle;
    const capGrid = byId("cap-grid");
    content.capabilities.items.forEach(function (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "cap-card cap-card--" + item.surface + " cap-card--" + item.span + " js-reveal";
      btn.setAttribute("data-cap-id", item.id);
      btn.innerHTML =
        '<div>' +
          '<div class="cap-card-head">' +
            '<span class="cap-icon-wrap">' + (ICONS[item.icon] || ICONS.funnel) + "</span>" +
            '<span class="cap-meta">Модуль ' + item.num + "</span>" +
          "</div>" +
          '<h3 class="cap-title" style="margin-top:20px"></h3>' +
          '<p class="cap-summary"></p>' +
        "</div>" +
        '<div class="cap-footer">' +
          '<span class="cap-status"></span>' +
          '<span class="cap-more">Подробнее ' + ICONS.arrow + "</span>" +
        "</div>";
      btn.querySelector(".cap-title").textContent = item.title;
      btn.querySelector(".cap-summary").textContent = item.summary;
      btn.querySelector(".cap-status").textContent = item.status;
      btn.addEventListener("click", function () {
        openCapabilityModal(item);
      });
      capGrid.appendChild(btn);
    });

    // Motion
    byId("motion-eyebrow").textContent = content.motion.eyebrow;
    byId("motion-title").textContent = content.motion.title;
    byId("motion-subtitle").textContent = content.motion.subtitle;

    // FAQ
    byId("faq-title").textContent = content.faq.title;
    byId("faq-subtitle").textContent = content.faq.subtitle;
    const faqList = byId("faq-list");
    content.faq.items.forEach(function (item, idx) {
      const wrapper = document.createElement("div");
      wrapper.className = "faq-item" + (idx === 0 ? " is-open" : "");

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "faq-trigger";
      trigger.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      trigger.innerHTML = "<span></span>" + ICONS.chevron;
      trigger.querySelector("span").textContent = item.question;

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.innerHTML = '<div class="faq-panel-inner"><p class="faq-answer"></p></div>';
      panel.querySelector(".faq-answer").textContent = item.answer;

      trigger.addEventListener("click", function () {
        const isOpen = wrapper.classList.toggle("is-open");
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      wrapper.appendChild(trigger);
      wrapper.appendChild(panel);
      faqList.appendChild(wrapper);
    });

    // Финальный блок
    byId("final-title").textContent = content.finalCta.title;
    byId("final-subtitle").textContent = content.finalCta.subtitle;

    // Уведомление про бот
    byId("bot-modal-title").textContent = content.botNotice.title;
    byId("bot-modal-message").textContent = content.botNotice.message;
    byId("bot-modal-detail").textContent = content.botNotice.detail;
    byId("bot-modal-ok").textContent = content.botNotice.closeLabel;

    // Настройка всех кнопок CTA
    const botUrl = (content.TELEGRAM_BOT_URL || "").trim();
    document.querySelectorAll(".js-bot-cta").forEach(function (cta) {
      const labelSpan = cta.querySelector("span");
      if (labelSpan) {
        labelSpan.textContent = content.ctaLabel;
      } else {
        cta.textContent = content.ctaLabel;
      }

      if (botUrl) {
        cta.setAttribute("href", botUrl);
        cta.setAttribute("target", "_blank");
        cta.setAttribute("rel", "noopener noreferrer");
      } else {
        cta.setAttribute("href", "#bot");
        cta.addEventListener("click", function (event) {
          event.preventDefault();
          closeMobileMenu();
          closeAllModals();
          openModal(byId("bot-modal"));
        });
      }
    });
  }

  /* =========================================================
     3. Переключатель темы (светлая по умолчанию + тёмная)
     ========================================================= */
  function initThemeToggle() {
    const toggleBtn = byId("theme-toggle");
    const moonIcon = byId("theme-icon-moon");
    const sunIcon = byId("theme-icon-sun");

    function syncThemeUI() {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const isDark = current === "dark";
      moonIcon.hidden = isDark;
      sunIcon.hidden = !isDark;
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
      );
    }

    toggleBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("yb-theme", next);
      } catch (e) {}
      syncThemeUI();
    });

    syncThemeUI();
  }

  /* =========================================================
     4. Мобильное меню
     ========================================================= */
  const burgerBtn = byId("burger-btn");
  const mobileMenu = byId("mobile-menu");
  const burgerOpenIcon = byId("burger-icon-open");
  const burgerCloseIcon = byId("burger-icon-close");

  function openMobileMenu() {
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    burgerBtn.setAttribute("aria-expanded", "true");
    burgerBtn.setAttribute("aria-label", "Закрыть меню");
    burgerOpenIcon.hidden = true;
    burgerCloseIcon.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeMobileMenu() {
    if (!mobileMenu.classList.contains("is-open")) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.setAttribute("aria-label", "Открыть меню");
    burgerOpenIcon.hidden = false;
    burgerCloseIcon.hidden = true;
    if (!activeModal) {
      document.body.classList.remove("modal-open");
    }
  }

  burgerBtn.addEventListener("click", function () {
    if (mobileMenu.classList.contains("is-open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  /* =========================================================
     5. Модальные окна (возможности + уведомление бота)
     ========================================================= */
  let activeModal = null;
  let lastFocused = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocused = document.activeElement;
    activeModal = modalEl;
    modalEl.hidden = false;
    requestAnimationFrame(function () {
      modalEl.classList.add("is-open");
    });
    document.body.classList.add("modal-open");
    const closeBtn = modalEl.querySelector(".js-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    if (!activeModal) return;
    const modalEl = activeModal;
    modalEl.classList.remove("is-open");
    activeModal = null;
    if (!mobileMenu.classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
    setTimeout(function () {
      if (!modalEl.classList.contains("is-open")) {
        modalEl.hidden = true;
      }
    }, 210);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function openCapabilityModal(item) {
    byId("cap-modal-status").textContent = item.status;
    byId("cap-modal-title").textContent = item.title;
    byId("cap-modal-problem").textContent = item.modalProblem;
    byId("cap-modal-solution").textContent = item.modalSolution;
    byId("cap-modal-outcome").textContent = item.modalOutcome;
    openModal(byId("cap-modal"));
  }

  document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        closeAllModals();
      }
    });
  });

  document.querySelectorAll(".js-modal-close").forEach(function (btn) {
    btn.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAllModals();
      closeMobileMenu();
    }
  });

  /* =========================================================
     6. Плеер HyperFrames (масштаб 1280x720 + плавный таймлайн)
     ========================================================= */
  function initHyperFramesPlayer() {
    const stageWrap = byId("motion-stage-wrap");
    const iframe = byId("hyperframes-iframe");
    const playBtn = byId("hf-play-btn");
    const playLabel = byId("hf-play-label");
    const iconPause = byId("hf-icon-pause");
    const iconPlay = byId("hf-icon-play");
    const restartBtn = byId("hf-restart-btn");
    const rangeInput = byId("hf-range");
    const timeLabel = byId("hf-time");
    const beatsWrap = byId("hf-beats");

    const DURATION = 8;
    let currentTime = prefersReducedMotion ? 1.0 : 0;
    let isPlaying = !prefersReducedMotion;
    let isVisible = true;
    let lastRaf = 0;

    // Масштабирование сцены 1280x720 под любую ширину (390px телефон и 1440px ПК)
    function fitStage() {
      const width = stageWrap.clientWidth;
      if (!width) return;
      const scale = width / 1280;
      iframe.style.transform = "scale(" + scale + ")";
    }

    fitStage();
    if ("ResizeObserver" in window) {
      new ResizeObserver(fitStage).observe(stageWrap);
    } else {
      window.addEventListener("resize", fitStage);
    }

    function sendSeek(sec) {
      const clamped = Math.max(0, Math.min(DURATION, sec));
      currentTime = clamped;
      rangeInput.value = clamped.toFixed(2);
      timeLabel.textContent = clamped.toFixed(1) + "s / " + DURATION.toFixed(1) + "s";

      // Пробуем прямое управление таймлайном GSAP (same-origin) и postMessage fallback
      try {
        const tl =
          iframe.contentWindow &&
          iframe.contentWindow.__timelines &&
          iframe.contentWindow.__timelines["intro-motion"];
        if (tl) {
          tl.pause(clamped, false);
          return;
        }
      } catch (e) {}

      if (iframe.contentWindow && iframe.contentWindow.postMessage) {
        iframe.contentWindow.postMessage(
          { source: "hf-parent", cmd: "seek", time: clamped },
          "*"
        );
      }
    }

    function syncPlayUI() {
      iconPause.hidden = !isPlaying;
      iconPlay.hidden = isPlaying;
      playLabel.textContent = isPlaying ? "Пауза" : "Смотреть";
      playBtn.classList.toggle("is-active", isPlaying);
    }

    // Кнопки быстрого перехода к тактам
    content.motion.beats.forEach(function (beat) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "motion-pill-btn";
      b.textContent = beat.label;
      b.addEventListener("click", function () {
        isPlaying = false;
        syncPlayUI();
        sendSeek(beat.time);
      });
      beatsWrap.appendChild(b);
    });

    playBtn.addEventListener("click", function () {
      isPlaying = !isPlaying;
      lastRaf = performance.now();
      syncPlayUI();
    });

    restartBtn.addEventListener("click", function () {
      sendSeek(0);
      isPlaying = true;
      lastRaf = performance.now();
      syncPlayUI();
    });

    rangeInput.addEventListener("input", function () {
      isPlaying = false;
      syncPlayUI();
      sendSeek(parseFloat(rangeInput.value) || 0);
    });

    iframe.addEventListener("load", function () {
      sendSeek(currentTime);
    });

    window.addEventListener("message", function (event) {
      if (event.data && event.data.source === "hf-scene" && event.data.type === "ready") {
        sendSeek(currentTime);
      }
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              lastRaf = performance.now();
            }
          });
        },
        { threshold: 0.15 }
      ).observe(stageWrap);
    }

    function tick(now) {
      if (!lastRaf) lastRaf = now;
      const dt = Math.min(0.1, (now - lastRaf) / 1000);
      lastRaf = now;

      if (isPlaying && isVisible) {
        let next = currentTime + dt;
        if (next >= DURATION) {
          next = 0;
        }
        sendSeek(next);
      }
      requestAnimationFrame(tick);
    }

    syncPlayUI();
    requestAnimationFrame(tick);
  }

  /* =========================================================
     7. Спокойные GSAP-появления через IntersectionObserver
     ========================================================= */
  function initRevealMotion() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") {
      return;
    }

    const targets = document.querySelectorAll(".js-reveal");
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          window.gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        window.gsap.fromTo(
          el,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      } else {
        el.style.opacity = "0";
        observer.observe(el);
      }
    });
  }

  renderContent();
  initThemeToggle();
  initHyperFramesPlayer();
  initRevealMotion();
})();
