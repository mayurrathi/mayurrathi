/* ==========================================================================
   Mayur Rathi | Blog Listing Script (Zero External API Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  let allPosts = [];
  let fuse = null;
  let activeCategory = "all";

  function initHeaderAndTheme() {
    const header = document.getElementById("site-header");
    if (header) {
      const syncHeader = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 18);
      };
      window.addEventListener("scroll", syncHeader, { passive: true });
      syncHeader();
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      const meta = document.querySelector('meta[name="color-scheme"]');
      const themeColor = document.querySelector('meta[name="theme-color"]');
      const applyTheme = function (theme) {
        if (theme === "dark") {
          document.documentElement.setAttribute("data-theme", "dark");
          if (meta) meta.setAttribute("content", "dark");
          if (themeColor) themeColor.setAttribute("content", "#11131a");
          themeBtn.setAttribute("aria-label", "Switch to light mode");
        } else {
          document.documentElement.removeAttribute("data-theme");
          if (meta) meta.setAttribute("content", "light");
          if (themeColor) themeColor.setAttribute("content", "#faf8ff");
          themeBtn.setAttribute("aria-label", "Switch to dark mode");
        }
      };

      let saved = null;
      try {
        saved = localStorage.getItem("portfolio_theme");
      } catch (e) { /* storage blocked */ }
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(saved ? (saved === "dark" ? "dark" : "light") : (prefersDark ? "dark" : "light"));

      themeBtn.addEventListener("click", function () {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        try {
          localStorage.setItem("portfolio_theme", next);
        } catch (e) { /* storage blocked */ }
        applyTheme(next);
      });

      window.addEventListener("storage", function (e) {
        if (e.key === "portfolio_theme" && e.newValue) {
          applyTheme(e.newValue === "dark" ? "dark" : "light");
        }
      });
    }

    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const drawer = document.getElementById("mobile-drawer");
    if (openBtn && closeBtn && drawer) {
      const setDrawer = function (open) {
        drawer.classList.toggle("is-open", open);
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
        openBtn.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
        if (open) {
          closeBtn.focus();
        } else {
          openBtn.focus();
        }
      };

      openBtn.addEventListener("click", function () { setDrawer(true); });
      closeBtn.addEventListener("click", function () { setDrawer(false); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawer(false);
        }
      });
      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          drawer.classList.remove("is-open");
          drawer.setAttribute("aria-hidden", "true");
          openBtn.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        });
      });
    }
  }

  function cleanText(str) {
    return (str || "").replace(/\s*—\s*/g, ": ");
  }

  function buildCategoryFilters() {
    const container = document.getElementById("category-filters");
    if (!container) return;

    const categories = Array.from(new Set(allPosts.map(function (p) {
      return p.category || "Article";
    })));

    const hasLinkedIn = allPosts.some(function (p) {
      return p.isExternal || p.source === "LinkedIn";
    });
    if (hasLinkedIn && categories.indexOf("LinkedIn") === -1) {
      categories.push("LinkedIn");
    }

    categories.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "segment-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      btn.setAttribute("data-category", cat);
      btn.textContent = cat;
      container.appendChild(btn);
    });

    container.querySelectorAll("[data-category]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-category") || "all";
        container.querySelectorAll("[data-category]").forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        applyFilters();
      });
    });
  }

  function renderPosts(posts) {
    const grid = document.getElementById("blog-grid");
    const noResults = document.getElementById("no-results");
    if (!grid || !noResults) return;

    if (!posts.length) {
      grid.replaceChildren();
      noResults.hidden = false;
      return;
    }

    noResults.hidden = true;
    grid.replaceChildren();

    posts.forEach(function (post) {
      const hasEmbed = post.embedUrl && post.embedUrl.indexOf("https://www.linkedin.com/embed/") === 0;
      const cardEl = document.createElement(hasEmbed ? "article" : "a");
      cardEl.className = "blog-card";

      if (!hasEmbed) {
        cardEl.href = post.isExternal ? post.slug : "post.html?slug=" + encodeURIComponent(post.slug);
        if (post.isExternal) {
          cardEl.target = "_blank";
          cardEl.rel = "noopener";
        }
      }

      if (!hasEmbed) {
        const coverWrap = document.createElement("div");
        coverWrap.className = "blog-card-cover-wrap";
        if (post.cover) {
          const img = document.createElement("img");
          img.className = "blog-card-cover";
          img.src = post.cover;
          img.alt = cleanText(post.title);
          img.loading = "lazy";
          coverWrap.appendChild(img);
        } else {
          const plate = document.createElement("div");
          plate.className = "blog-card-plate";
          const kicker = document.createElement("span");
          kicker.className = "blog-plate-kicker";
          kicker.textContent = (post.source === "LinkedIn" ? "LinkedIn · " : "") + (post.category || "Article");
          const plateTitle = document.createElement("span");
          plateTitle.className = "blog-plate-title";
          plateTitle.textContent = cleanText(post.title);
          plate.appendChild(kicker);
          plate.appendChild(plateTitle);
          coverWrap.appendChild(plate);
        }
        cardEl.appendChild(coverWrap);
      }

      const meta = document.createElement("div");
      meta.className = "blog-card-meta tabular";

      const leftMeta = document.createElement("span");
      const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
      leftMeta.textContent =
        (post.category || "Article") +
        " · " +
        formattedDate +
        (post.readTime ? " · " + post.readTime : "");
      meta.appendChild(leftMeta);

      if (post.isExternal || post.source === "LinkedIn") {
        const sourceSpan = document.createElement("span");
        sourceSpan.className = "blog-card-source";
        sourceSpan.textContent = "LinkedIn";
        meta.appendChild(sourceSpan);
      }

      const title = document.createElement("h2");
      title.className = "blog-card-title";
      title.textContent = cleanText(post.title);

      const excerpt = document.createElement("p");
      excerpt.className = "blog-card-excerpt";
      excerpt.textContent = cleanText(post.excerpt);

      cardEl.appendChild(meta);
      cardEl.appendChild(title);
      cardEl.appendChild(excerpt);

      if (hasEmbed) {
        const embedWrap = document.createElement("div");
        embedWrap.className = "linkedin-embed-wrap";
        const iframe = document.createElement("iframe");
        iframe.className = "linkedin-embed-frame";
        iframe.src = post.embedUrl;
        iframe.title = cleanText(post.title);
        iframe.loading = "lazy";
        iframe.allowFullscreen = true;
        embedWrap.appendChild(iframe);
        cardEl.appendChild(embedWrap);

        const openLink = document.createElement("a");
        openLink.href = post.slug;
        openLink.target = "_blank";
        openLink.rel = "noopener";
        openLink.className = "text-action-link";
        openLink.textContent = "Open on LinkedIn";
        cardEl.appendChild(openLink);
      }

      const tagsList = Array.isArray(post.tags) ? post.tags : [];
      if (tagsList.length) {
        const topics = document.createElement("p");
        topics.className = "blog-card-topics";
        topics.textContent = "Topics: " + tagsList.join(" · ");
        cardEl.appendChild(topics);
      }

      grid.appendChild(cardEl);
    });
  }

  function applyFilters() {
    const searchInput = document.getElementById("search-input");
    const query = searchInput ? searchInput.value.trim() : "";
    let results = allPosts;

    if (query) {
      if (fuse) {
        results = fuse.search(query).map(function (r) {
          return r.item;
        });
      } else {
        const q = query.toLowerCase();
        results = results.filter(function (p) {
          return (
            (p.title || "").toLowerCase().indexOf(q) !== -1 ||
            (p.excerpt || "").toLowerCase().indexOf(q) !== -1 ||
            (p.category || "").toLowerCase().indexOf(q) !== -1
          );
        });
      }
    }

    if (activeCategory === "LinkedIn") {
      results = results.filter(function (p) {
        return p.isExternal || p.source === "LinkedIn";
      });
    } else if (activeCategory !== "all") {
      results = results.filter(function (p) {
        return (p.category || "Article") === activeCategory;
      });
    }

    renderPosts(results);
  }

  function initSearch() {
    const searchInput = document.getElementById("search-input");
    if (!searchInput) return;

    let debounce;
    searchInput.addEventListener("input", function () {
      clearTimeout(debounce);
      debounce = setTimeout(applyFilters, 180);
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === "Escape" && document.activeElement === searchInput) {
        searchInput.blur();
        searchInput.value = "";
        applyFilters();
      }
    });
  }

  async function loadPosts() {
    const grid = document.getElementById("blog-grid");
    try {
      const raw = await window.fetchAllBlogPosts("");
      allPosts = (raw || []).filter(function (p) {
        return p && p.slug && p.slug !== "test" && (p.title || "").toLowerCase() !== "test";
      });

      if (typeof Fuse !== "undefined") {
        fuse = new Fuse(allPosts, {
          keys: [
            { name: "title", weight: 3 },
            { name: "excerpt", weight: 2 },
            { name: "tags", weight: 1 },
            { name: "category", weight: 1 }
          ],
          threshold: 0.4,
          includeScore: true,
          ignoreLocation: true
        });
      }

      buildCategoryFilters();
      renderPosts(allPosts);
    } catch (err) {
      if (grid) {
        grid.innerHTML = "<p class=\"item-body\">Unable to load local posts.</p>";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderAndTheme();
    initSearch();
    loadPosts();
  });
})();
