(function () {
  "use strict";

  const lang = document.documentElement.lang === "ru" ? "ru" : "en";
  const i18n = {
    en: {
      lightLabel: "Switch to light theme",
      darkLabel: "Switch to dark theme",
      searchEmpty: "No matching repositories",
      searchGroup: "GitHub repositories",
      copied: "Copied",
      copyAria: "Copy",
      linkedin: "LinkedIn",
      github: "GitHub",
      timezone: "Tashkent timezone (UTC+5)",
    },
    ru: {
      lightLabel: "Светлая тема",
      darkLabel: "Тёмная тема",
      searchEmpty: "Репозитории не найдены",
      searchGroup: "GitHub репозитории",
      copied: "Скопировано",
      copyAria: "Скопировать",
      linkedin: "LinkedIn",
      github: "GitHub",
      timezone: "Работаю по времени Ташкента (UTC+5)",
    },
  }[lang];

  const SUN_SVG =
    '<svg class="ico" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg class="ico" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SEND_SVG =
    '<svg class="ico text-accent" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
  const MAIL_SVG =
    '<svg class="ico text-accent" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
  const COPY_SVG =
    '<svg class="ico" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
  const CHECK_SVG =
    '<svg class="ico" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const LINK_SVG =
    '<svg class="ico text-accent" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
  const CODE_SVG =
    '<svg class="ico text-accent" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>';
  const CLOCK_SVG =
    '<svg class="ico text-accent" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
  const BRANCH_SVG =
    '<svg class="ico text-sky" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>';
  const ARROW_UR_SVG =
    '<svg class="ico" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';

  // 1. Theme toggle
  const themeBtns = document.querySelectorAll("[data-theme-toggle]");
  function syncThemeIcons() {
    const isDark = document.documentElement.dataset.theme === "dark";
    themeBtns.forEach((btn) => {
      btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      btn.setAttribute("aria-label", isDark ? i18n.lightLabel : i18n.darkLabel);
    });
  }
  syncThemeIcons();
  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (_) {}
      syncThemeIcons();
    });
  });

  // 2. Mobile drawer
  const drawer = document.getElementById("mobile-drawer");
  const openDrawerBtn = document.getElementById("open-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-hidden", !open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (openDrawerBtn) openDrawerBtn.addEventListener("click", () => setDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll("[data-drawer-link]").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });

  // 3. Active sidebar nav highlighting
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");
  function setActiveNav(hash) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === hash);
    });
  }
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href) setActiveNav(href);
    });
  });

  const sections = Array.from(document.querySelectorAll("section[id]"));
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => spy.observe(s));
  }

  // 4. Track filtering on repository cards
  const trackTabs = document.querySelectorAll("[data-track-tab]");
  const repoCards = Array.from(document.querySelectorAll("[data-repo-card]"));

  function applyTrackFilter(track) {
    trackTabs.forEach((tab) => {
      const active = tab.getAttribute("data-track-tab") === track;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    repoCards.forEach((card) => {
      const matches = track === "all" || card.getAttribute("data-track") === track;
      card.classList.toggle("hidden", !matches);
      if (matches) card.classList.add("is-visible");
    });
  }
  trackTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      applyTrackFilter(tab.getAttribute("data-track-tab") || "all");
    });
  });

  // 5. Interactive repository search (⌘K / Ctrl+K)
  const searchWrap = document.getElementById("search-wrap");
  const searchInput = document.getElementById("repo-search");
  const searchDropdown = document.getElementById("search-dropdown");

  const repoIndex = repoCards.map((card) => ({
    slug: card.getAttribute("data-slug") || "",
    trackLabel: card.getAttribute("data-track-label") || "",
    summary: card.getAttribute("data-summary") || "",
    stack: card.getAttribute("data-stack") || "",
    url: card.getAttribute("data-url") || "#",
  }));

  function renderSearch(rawQuery) {
    if (!searchDropdown) return;
    const q = (rawQuery || "").trim().toLowerCase();
    const matches = repoIndex
      .filter((r) => {
        if (!q) return true;
        return (
          r.slug.toLowerCase().includes(q) ||
          r.trackLabel.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.stack.toLowerCase().includes(q)
        );
      })
      .slice(0, 8);

    if (matches.length === 0) {
      searchDropdown.innerHTML = `<p class="search-empty">${i18n.searchEmpty}</p>`;
    } else {
      const rows = matches
        .map(
          (r) => `
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="search-result-item">
            <span class="search-result-left">
              ${BRANCH_SVG}
              <span class="search-result-slug">${r.slug}</span>
            </span>
            <span class="search-result-track">
              <span>${r.trackLabel}</span>
              ${ARROW_UR_SVG}
            </span>
          </a>`,
        )
        .join("");
      searchDropdown.innerHTML = `<p class="search-dropdown-label">${i18n.searchGroup}</p>${rows}`;
    }
    searchDropdown.classList.remove("hidden");
  }

  if (searchInput && searchDropdown) {
    searchInput.addEventListener("focus", () => renderSearch(searchInput.value));
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    searchDropdown.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        searchDropdown.classList.add("hidden");
        searchInput.value = "";
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        renderSearch(searchInput.value);
      }
    } else if (e.key === "Escape") {
      if (searchDropdown) searchDropdown.classList.add("hidden");
      setDrawer(false);
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (searchWrap && searchDropdown && !searchWrap.contains(e.target)) {
      searchDropdown.classList.add("hidden");
    }
  });

  // 6. Click-to-reveal contacts (client-side assembled + honeypot)
  const contactsTarget = document.getElementById("contacts-container");
  const honeypot = document.getElementById("contact-hp");
  const heroCtaBtn = document.getElementById("hero-contact-btn");
  const revealBtns = document.querySelectorAll("[data-reveal-contacts]");
  let unlocked = false;

  function buildContacts() {
    const tgUser = ["devops", "uz", "support"].join("_");
    const mailUser = "devops";
    const mailHost = ["arcgeom", "uz"].join(".");
    const email = `${mailUser}@${mailHost}`;
    const liSlug = ["devops", "uz", "support"].join("-");
    return {
      tgHandle: `@${tgUser}`,
      tgUrl: `https://t.me/${tgUser}`,
      email,
      mailUrl: `mailto:${email}`,
      liUrl: `https://www.linkedin.com/in/${liSlug}/`,
      ghUrl: "https://github.com/devops-uz-support",
    };
  }

  function unlockContacts(shouldScroll) {
    if (shouldScroll) {
      document.getElementById("devops-contacts")?.scrollIntoView({ behavior: "smooth" });
    }
    if (unlocked || !contactsTarget) return;
    if (honeypot && honeypot.value.trim() !== "") return;
    unlocked = true;
    const c = buildContacts();

    contactsTarget.innerHTML = `
      <div class="contacts-row">
        <div class="glass-tile contact-chip">
          <a href="${c.tgUrl}" target="_blank" rel="noopener noreferrer">${SEND_SVG}<span>${c.tgHandle}</span></a>
          <button type="button" class="copy-btn" data-copy="${c.tgHandle}" aria-label="${i18n.copyAria} ${c.tgHandle}">${COPY_SVG}</button>
        </div>
        <div class="glass-tile contact-chip">
          <a href="${c.mailUrl}">${MAIL_SVG}<span>${c.email}</span></a>
          <button type="button" class="copy-btn" data-copy="${c.email}" aria-label="${i18n.copyAria} ${c.email}">${COPY_SVG}</button>
        </div>
        <a href="${c.liUrl}" target="_blank" rel="noopener noreferrer" class="glass-tile contact-chip">${LINK_SVG}<span>${i18n.linkedin}</span></a>
        <a href="${c.ghUrl}" target="_blank" rel="noopener noreferrer" class="glass-tile contact-chip">${CODE_SVG}<span>${i18n.github}</span></a>
        <span class="tz-note">${CLOCK_SVG}<span>${i18n.timezone}</span></span>
      </div>`;

    document.querySelectorAll("[data-cta-reveal-wrap]").forEach((el) => {
      el.innerHTML = `<a href="${c.tgUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">${SEND_SVG.replace("text-accent", "")}<span>${el.getAttribute("data-cta-label") || "Telegram"}</span></a>`;
    });

    if (heroCtaBtn) {
      const a = document.createElement("a");
      a.href = c.tgUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = heroCtaBtn.className;
      a.innerHTML = heroCtaBtn.innerHTML;
      heroCtaBtn.replaceWith(a);
    }

    contactsTarget.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(value);
          btn.classList.add("is-copied");
          btn.innerHTML = `${CHECK_SVG}<span>${i18n.copied}</span>`;
          setTimeout(() => {
            btn.classList.remove("is-copied");
            btn.innerHTML = COPY_SVG;
          }, 1800);
        } catch (_) {}
      });
    });
  }

  revealBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      unlockContacts(btn.hasAttribute("data-scroll-contacts"));
    });
  });

  // 7. Scroll reveal animation
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );
    reveals.forEach((el) => revObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
