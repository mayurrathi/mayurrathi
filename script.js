/* ==========================================================================
   Mayur Rathi | Pure Static Portfolio Interactions
   Zero external API integrations
   ========================================================================== */

(function () {
  "use strict";

  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    function syncHeader() {
      const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      header.classList.toggle("is-scrolled", y > 18);
    }

    window.addEventListener("scroll", syncHeader, { passive: true });
    document.addEventListener("scroll", syncHeader, { passive: true, capture: true });
    syncHeader();
  }

  function applyStoredTheme(theme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const btn = document.getElementById("theme-toggle");
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (meta) meta.setAttribute("content", "dark");
      if (themeColor) themeColor.setAttribute("content", "#06110e");
      if (btn) btn.setAttribute("aria-label", "Switch to light mode");
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (meta) meta.setAttribute("content", "light");
      if (themeColor) themeColor.setAttribute("content", "#eff2f0");
      if (btn) btn.setAttribute("aria-label", "Switch to dark mode");
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    let saved = null;
    try {
      saved = localStorage.getItem("portfolio_theme");
    } catch (e) { /* storage blocked */ }

    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyStoredTheme(saved ? (saved === "dark" ? "dark" : "light") : (prefersDark ? "dark" : "light"));

    btn.addEventListener("click", function () {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      try {
        localStorage.setItem("portfolio_theme", next);
      } catch (e) { /* storage blocked */ }
      applyStoredTheme(next);
    });

    window.addEventListener("storage", function (e) {
      if (e.key === "portfolio_theme" && e.newValue) {
        applyStoredTheme(e.newValue === "dark" ? "dark" : "light");
      }
    });
  }

  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a[href^="#"]'));
    if (!navLinks.length) return;

    if (CSS.supports && CSS.supports("scroll-target-group: auto")) {
      const syncCurrent = function () {
        const current = document.querySelector('.desktop-nav a:target-current');
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link === current);
          link.setAttribute("aria-current", link === current ? "true" : "false");
        });
      };
      syncCurrent();
      document.addEventListener("scrollend", syncCurrent, { passive: true });
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const sections = navLinks
      .map(function (link) {
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        return target ? { link: link, target: target } : null;
      })
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sections.forEach(function (item) {
              item.link.classList.toggle("is-active", item.target === entry.target);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (item) {
      observer.observe(item.target);
    });
  }

  function initMobileDrawer() {
    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    if (!openBtn || !closeBtn || !drawer) return;

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        closeBtn.focus();
      } else {
        openBtn.focus();
      }
    }

    openBtn.addEventListener("click", function () { setDrawer(true); });
    closeBtn.addEventListener("click", function () { setDrawer(false); });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });
  }

  function initPracticeTabs() {
    const tabBtns = document.querySelectorAll("[data-practice-tab]");
    const panels = document.querySelectorAll("[data-practice-panel]");
    const jumpLinks = document.querySelectorAll("[data-open-practice]");

    if (!tabBtns.length || !panels.length) return;

    const pipelineNodes = document.querySelectorAll("[data-stage]");
    const pipelineCaption = document.getElementById("arch-pipeline-caption");
    const stageConfig = {
      gecx: {
        stages: ["channel", "orchestrator", "reasoning", "fulfillment", "telemetry"],
        caption: "Full-stack Gemini Enterprise (GECX): multilingual voice/chat, CX Agent Studio orchestration, Vertex AI Search grounding, live CRM fulfillment, and Insights CX telemetry."
      },
      ccai: {
        stages: ["channel", "orchestrator", "fulfillment", "telemetry"],
        caption: "High-volume Google CCAI voice: SIP/telephony ingestion, deterministic Dialogflow CX flows, Python cloud webhooks, and 95% containment monitoring."
      },
      adk: {
        stages: ["orchestrator", "reasoning", "fulfillment"],
        caption: "Multi-agent Google ADK: planner-specialist orchestration, tool-calling reasoning loops, and grounded API execution."
      },
      presales: {
        stages: ["channel", "reasoning", "telemetry"],
        caption: "Executive advisory & enablement: rapid discovery framing, ROI architecture blueprints, and measurable adoption telemetry."
      }
    };

    function activateTab(key) {
      tabBtns.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn.getAttribute("data-practice-tab") === key ? "true" : "false");
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("is-active", panel.getAttribute("data-practice-panel") === key);
      });
      const cfg = stageConfig[key] || stageConfig.gecx;
      pipelineNodes.forEach(function (node) {
        node.classList.toggle("is-highlighted", cfg.stages.indexOf(node.getAttribute("data-stage")) !== -1);
      });
      if (pipelineCaption) {
        pipelineCaption.textContent = cfg.caption;
      }
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-practice-tab"));
      });
    });

    jumpLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        const key = link.getAttribute("data-open-practice");
        if (key) {
          activateTab(key);
        }
      });
    });
  }

  function initExperienceFilter() {
    const filterBtns = document.querySelectorAll("[data-exp-filter]");
    const bullets = document.querySelectorAll("[data-track]");
    if (!filterBtns.length || !bullets.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-exp-filter");
        filterBtns.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });

        bullets.forEach(function (li) {
          const track = li.getAttribute("data-track") || "all";
          const matches = chosen === "all" || track === chosen || track === "both";
          li.classList.toggle("is-dimmed", !matches);
        });
      });
    });
  }

  async function initBlogPreviews() {
    const grid = document.getElementById("blog-preview-grid");
    if (!grid || typeof window.fetchAllBlogPosts !== "function") return;

    try {
      const posts = await window.fetchAllBlogPosts("blog/");
      const validPosts = (posts || []).filter(function (post) {
        return post && post.slug && post.slug !== "test" && post.title && post.title.toLowerCase() !== "test";
      });

      const latest = validPosts.slice(0, 3);
      if (!latest.length) return;

      grid.replaceChildren();
      latest.forEach(function (post) {
        const linkHref = post.isExternal ? post.slug : "blog/post.html?slug=" + encodeURIComponent(post.slug);
        const anchor = document.createElement("a");
        anchor.className = "blog-entry";
        anchor.href = linkHref;
        if (post.isExternal) {
          anchor.target = "_blank";
          anchor.rel = "noopener";
        }

        const meta = document.createElement("span");
        meta.className = "item-meta tabular";
        const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        });
        meta.textContent = (post.category || "Article") + " · " + formattedDate + (post.readTime ? " · " + post.readTime : "");

        const title = document.createElement("h3");
        title.className = "blog-entry-title";
        title.textContent = (post.title || "").replace(/\s*—\s*/g, ": ");

        const excerpt = document.createElement("p");
        excerpt.className = "item-body";
        excerpt.textContent = (post.excerpt || "").replace(/\s*—\s*/g, ", ");

        anchor.appendChild(meta);
        anchor.appendChild(title);
        anchor.appendChild(excerpt);
        grid.appendChild(anchor);
      });
    } catch (err) {
      // Static fallback cards remain visible if local JSON fetch is unavailable
    }
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-cmd]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const cmd = btn.getAttribute("data-copy-cmd") || "";
        if (!cmd) return;
        let ok = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(cmd);
            ok = true;
          }
        } catch (e) { /* fallback */ }
        if (!ok) {
          const ta = document.createElement("textarea");
          ta.value = cmd;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand("copy");
          ta.remove();
        }
        const label = btn.querySelector("span");
        const prev = label ? label.textContent : "Copy";
        if (ok) {
          btn.classList.add("is-copied");
          if (label) label.textContent = "Copied";
          setTimeout(function () {
            btn.classList.remove("is-copied");
            if (label) label.textContent = prev;
          }, 1800);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScroll();
    initThemeToggle();
    initScrollSpy();
    initMobileDrawer();
    initPracticeTabs();
    initExperienceFilter();
    initBlogPreviews();
    initCopyButtons();
  });
})();
