/* ════════════════════════════════════════════════════
   Awesome Agent Skills v2.0 Directory Controller
   Loads static skills-data.json, supports instant search,
   preset pack tabs, category select, URL query sync, and 1-click copy.
   ════════════════════════════════════════════════════ */

(function () {
    'use strict';

    let payload = null;
    let activePack = 'all';
    let activeCategory = 'all';
    let searchQuery = '';

    const COPY_ICON = window.SiteIcons ? window.SiteIcons.svg('copy', 'icon') : '';
    const CHECK_ICON = window.SiteIcons ? window.SiteIcons.svg('check', 'icon') : '';
    const EXTERNAL_ICON = window.SiteIcons ? window.SiteIcons.svg('external', 'icon') : '';

    function escapeHtml(str = '') {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    async function copyText(text) {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }
        } catch {
            // Fallback below
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    }

    function flashCopyButton(btn, labelText = 'Copied', originalLabel = 'Copy') {
        btn.classList.add('is-copied');
        const span = btn.querySelector('span');
        const svg = btn.querySelector('svg');
        if (svg && CHECK_ICON) svg.outerHTML = CHECK_ICON;
        if (span) span.textContent = labelText;

        setTimeout(() => {
            btn.classList.remove('is-copied');
            const currentSvg = btn.querySelector('svg');
            if (currentSvg && COPY_ICON) currentSvg.outerHTML = COPY_ICON;
            if (span) span.textContent = originalLabel;
        }, 1800);
    }

    function syncUrl() {
        const url = new URL(window.location.href);
        if (activePack && activePack !== 'all') url.searchParams.set('pack', activePack);
        else url.searchParams.delete('pack');

        if (activeCategory && activeCategory !== 'all') url.searchParams.set('category', activeCategory);
        else url.searchParams.delete('category');

        if (searchQuery) url.searchParams.set('q', searchQuery);
        else url.searchParams.delete('q');

        window.history.replaceState({}, '', url);
    }

    function initHeroInstallToggle() {
        const buttons = document.querySelectorAll('[data-install-mode]');
        const cmdEl = document.getElementById('hero-install-cmd');
        const noteEl = document.getElementById('hero-install-note');
        if (!buttons.length || !cmdEl || !noteEl) return;

        const modes = {
            router: {
                cmd: 'npx skills add mayurrathi/awesome-agent-skills --skill skill-router',
                note: 'Starts lean: maps any request to the best 1 to 2 skills without bloating your context window.'
            },
            all: {
                cmd: 'npx skills add mayurrathi/awesome-agent-skills',
                note: 'Installs all 51 flagship v2.0 super-skills across 8 categories.'
            }
        };

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = modes[btn.dataset.installMode] || modes.router;
                buttons.forEach((b) => b.setAttribute('aria-selected', b === btn ? 'true' : 'false'));
                cmdEl.textContent = mode.cmd;
                noteEl.textContent = mode.note;
            });
        });

        document.querySelectorAll('[data-copy-target]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const target = document.getElementById(btn.dataset.copyTarget);
                if (!target) return;
                await copyText(target.textContent.trim());
                flashCopyButton(btn, 'Copied', 'Copy');
            });
        });
    }

    function initShell() {
        const header = document.getElementById('site-header');
        if (header) {
            const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
            window.addEventListener('scroll', syncHeader, { passive: true });
            syncHeader();
        }

        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            const meta = document.querySelector('meta[name="color-scheme"]');
            const themeColor = document.querySelector('meta[name="theme-color"]');
            const applyTheme = (theme) => {
                if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    if (meta) meta.setAttribute('content', 'dark');
                    if (themeColor) themeColor.setAttribute('content', '#06110e');
                    themeBtn.setAttribute('aria-label', 'Switch to light mode');
                } else {
                    document.documentElement.removeAttribute('data-theme');
                    if (meta) meta.setAttribute('content', 'light');
                    if (themeColor) themeColor.setAttribute('content', '#eff2f0');
                    themeBtn.setAttribute('aria-label', 'Switch to dark mode');
                }
            };
            let saved = null;
            try { saved = localStorage.getItem('portfolio_theme'); } catch { /* ignore */ }
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            applyTheme(saved ? (saved === 'dark' ? 'dark' : 'light') : (prefersDark ? 'dark' : 'light'));

            themeBtn.addEventListener('click', () => {
                const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                try { localStorage.setItem('portfolio_theme', next); } catch { /* ignore */ }
                applyTheme(next);
            });
        }

        const openBtn = document.getElementById('mobile-menu-btn');
        const closeBtn = document.getElementById('mobile-drawer-close');
        const drawer = document.getElementById('mobile-drawer');
        if (openBtn && closeBtn && drawer) {
            const setDrawer = (open) => {
                drawer.classList.toggle('is-open', open);
                drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
                openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
                document.body.style.overflow = open ? 'hidden' : '';
                if (open) closeBtn.focus();
                else openBtn.focus();
            };
            openBtn.addEventListener('click', () => setDrawer(true));
            closeBtn.addEventListener('click', () => setDrawer(false));
            drawer.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    drawer.classList.remove('is-open');
                    drawer.setAttribute('aria-hidden', 'true');
                    openBtn.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                });
            });
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false);
            });
        }
    }

    function renderPackTabs() {
        const container = document.getElementById('pack-tabs');
        if (!container || !payload?.packs) return;

        const ordered = [
            ...payload.packs.filter((p) => p.id === 'all'),
            ...payload.packs.filter((p) => p.id !== 'all')
        ];

        const frag = document.createDocumentFragment();
        ordered.forEach((pack) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'segment-btn';
            btn.setAttribute('role', 'tab');
            btn.dataset.pack = pack.id;
            btn.setAttribute('aria-selected', pack.id === activePack ? 'true' : 'false');
            btn.textContent = `${pack.name} (${pack.count})`;
            btn.addEventListener('click', () => {
                activePack = pack.id;
                updatePackTabSelection();
                updatePackBanner();
                syncUrl();
                renderSkills();
            });
            frag.appendChild(btn);
        });

        container.replaceChildren(frag);
    }

    function updatePackTabSelection() {
        document.querySelectorAll('#pack-tabs [role="tab"]').forEach((tab) => {
            tab.setAttribute('aria-selected', tab.dataset.pack === activePack ? 'true' : 'false');
        });
    }

    function updatePackBanner() {
        const banner = document.getElementById('pack-install-banner');
        const titleEl = document.getElementById('pack-banner-title');
        const descEl = document.getElementById('pack-banner-desc');
        const cmdEl = document.getElementById('pack-install-cmd');
        if (!banner || !payload?.packs) return;

        if (activePack === 'all') {
            banner.hidden = true;
            return;
        }

        const pack = payload.packs.find((p) => p.id === activePack);
        if (!pack) {
            banner.hidden = true;
            return;
        }

        titleEl.textContent = `${pack.name} pack (${pack.count} skills)`;
        descEl.textContent = pack.bestFor;
        cmdEl.textContent = pack.installCmd;
        banner.hidden = false;
    }

    function renderCategorySelect() {
        const select = document.getElementById('category-select');
        if (!select || !payload?.categories) return;

        const frag = document.createDocumentFragment();
        const allOpt = document.createElement('option');
        allOpt.value = 'all';
        allOpt.textContent = `All categories (${payload.totalSkills})`;
        frag.appendChild(allOpt);

        payload.categories.forEach((cat) => {
            const opt = document.createElement('option');
            opt.value = cat.id;
            opt.textContent = `${cat.name} (${cat.count})`;
            frag.appendChild(opt);
        });

        select.replaceChildren(frag);
        select.value = activeCategory;

        select.addEventListener('change', () => {
            activeCategory = select.value;
            syncUrl();
            renderSkills();
        });
    }

    function getFilteredSkills() {
        if (!payload?.skills) return [];
        const q = searchQuery.trim().toLowerCase();

        return payload.skills.filter((skill) => {
            if (activePack !== 'all' && !(skill.packs || []).includes(activePack)) {
                return false;
            }
            if (activeCategory !== 'all' && skill.categoryId !== activeCategory) {
                return false;
            }
            if (q) {
                const hay = `${skill.slug} ${skill.name} ${skill.category} ${skill.summary} ${skill.description || ''} ${(skill.packs || []).join(' ')}`.toLowerCase();
                return hay.includes(q);
            }
            return true;
        });
    }

    function renderSkills() {
        const grid = document.getElementById('skills-grid');
        const empty = document.getElementById('skills-empty');
        const countEl = document.getElementById('skills-count');
        const resetBtn = document.getElementById('skills-reset');
        if (!grid || !empty || !countEl || !payload) return;

        const filtered = getFilteredSkills();
        const hasFilters = activePack !== 'all' || activeCategory !== 'all' || searchQuery.trim() !== '';

        countEl.textContent = hasFilters
            ? `Showing ${filtered.length} of ${payload.totalSkills} skills`
            : `Showing all ${payload.totalSkills} super-skills across ${payload.categories.length} categories`;

        if (resetBtn) {
            resetBtn.hidden = !hasFilters;
        }

        if (!filtered.length) {
            grid.replaceChildren();
            empty.hidden = false;
            return;
        }

        empty.hidden = true;
        const frag = document.createDocumentFragment();

        filtered.forEach((skill) => {
            const card = document.createElement('article');
            card.className = 'skill-card';
            card.innerHTML = `
                <div class="skill-card-category">${escapeHtml(skill.category)}</div>
                <h2 class="skill-card-title">${escapeHtml(skill.slug)}</h2>
                <p class="skill-card-summary">${escapeHtml(skill.summary)}</p>
                <div class="skill-card-footer">
                    <button type="button" class="skill-copy-btn" data-install-cmd="${escapeHtml(skill.installCmd)}" aria-label="Copy install command for ${escapeHtml(skill.slug)}">
                        ${COPY_ICON}
                        <span>Copy install</span>
                    </button>
                    <a href="${escapeHtml(skill.githubUrl)}" target="_blank" rel="noopener noreferrer" class="text-action-link">
                        GitHub source
                        ${EXTERNAL_ICON}
                    </a>
                </div>
            `;

            const copyBtn = card.querySelector('.skill-copy-btn');
            copyBtn.addEventListener('click', async () => {
                await copyText(skill.installCmd);
                flashCopyButton(copyBtn, 'Copied', 'Copy install');
            });

            frag.appendChild(card);
        });

        grid.replaceChildren(frag);
    }

    function resetFilters() {
        activePack = 'all';
        activeCategory = 'all';
        searchQuery = '';
        const searchInput = document.getElementById('skills-search');
        const categorySelect = document.getElementById('category-select');
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = 'all';
        updatePackTabSelection();
        updatePackBanner();
        syncUrl();
        renderSkills();
    }

    function bindControls() {
        const searchInput = document.getElementById('skills-search');
        const resetBtn = document.getElementById('skills-reset');
        const emptyResetBtn = document.getElementById('skills-empty-reset');

        if (searchInput) {
            searchInput.value = searchQuery;
            let timer;
            searchInput.addEventListener('input', () => {
                clearTimeout(timer);
                timer = setTimeout(() => {
                    searchQuery = searchInput.value;
                    syncUrl();
                    renderSkills();
                }, 120);
            });

            document.addEventListener('keydown', (e) => {
                const tag = document.activeElement?.tagName;
                const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
                if (e.key === '/' && !inInput && !e.metaKey && !e.ctrlKey && !document.getElementById('command-palette')?.open) {
                    e.preventDefault();
                    searchInput.focus();
                }
                if (e.key === 'Escape' && document.activeElement === searchInput) {
                    searchInput.value = '';
                    searchQuery = '';
                    searchInput.blur();
                    syncUrl();
                    renderSkills();
                }
            });
        }

        resetBtn?.addEventListener('click', resetFilters);
        emptyResetBtn?.addEventListener('click', resetFilters);
    }

    async function init() {
        initShell();
        initHeroInstallToggle();

        const params = new URLSearchParams(window.location.search);
        activePack = params.get('pack') || 'all';
        activeCategory = params.get('category') || 'all';
        searchQuery = params.get('q') || '';

        bindControls();

        const countEl = document.getElementById('skills-count');
        try {
            const res = await fetch('skills-data.json', { signal: AbortSignal.timeout(5000) });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            payload = await res.json();

            if (!payload.packs.some((p) => p.id === activePack)) {
                activePack = 'all';
            }
            if (activeCategory !== 'all' && !payload.categories.some((c) => c.id === activeCategory)) {
                activeCategory = 'all';
            }

            renderPackTabs();
            renderCategorySelect();
            updatePackBanner();
            renderSkills();

            const syncNote = document.getElementById('skills-sync-note');
            if (syncNote && payload.generatedAt) {
                syncNote.textContent = `Directory synced from mayurrathi/awesome-agent-skills v${payload.version} on ${payload.generatedAt}.`;
            }
        } catch (err) {
            if (countEl) {
                countEl.textContent = 'Unable to load the skill index right now. Visit github.com/mayurrathi/awesome-agent-skills directly.';
            }
        }
    }

    init();
})();
