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

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function applyTheme(theme) {
      if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        btn.setAttribute("aria-label", "Switch to light mode");
      } else {
        document.documentElement.removeAttribute("data-theme");
        btn.setAttribute("aria-label", "Switch to dark mode");
      }
    }

    const saved = localStorage.getItem("portfolio_theme");
    applyTheme(saved === "dark" ? "dark" : "light");

    btn.addEventListener("click", function () {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      localStorage.setItem("portfolio_theme", next);
      applyTheme(next);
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

    openBtn.addEventListener("click", function () {
      setDrawer(true);
    });

    closeBtn.addEventListener("click", function () {
      setDrawer(false);
    });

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

    function activateTab(key) {
      tabBtns.forEach(function (btn) {
        btn.setAttribute("aria-selected", btn.getAttribute("data-practice-tab") === key ? "true" : "false");
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("is-active", panel.getAttribute("data-practice-panel") === key);
      });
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

      grid.innerHTML = "";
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

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderScroll();
    initThemeToggle();
    initMobileDrawer();
    initPracticeTabs();
    initExperienceFilter();
    initBlogPreviews();
  });
})();
