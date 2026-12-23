/* ════════════════════════════════════════════════════
   Native <dialog> Command Palette (⌘K / Ctrl+K)
   Searches pages, all 51 Agent Skills, blog articles, and quick actions.
   Uses closedby="any" with bounding-box light-dismiss fallback for Safari.
   ════════════════════════════════════════════════════ */

(function () {
    'use strict';

    const rootAttr = document.body?.dataset.root || '';
    const ROOT = rootAttr ? (rootAttr.endsWith('/') ? rootAttr : `${rootAttr}/`) : '';
    const IS_BLOG_INDEX = document.body?.dataset.page === 'blog-index';

    let dialog = null;
    let input = null;
    let listEl = null;
    let statusEl = null;
    let skillsCache = null;
    let postsCache = null;
    let dataLoading = false;
    let activeIndex = 0;
    let currentItems = [];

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

    function buildBaseItems() {
        return [
            {
                group: 'Pages',
                title: 'Portfolio Home',
                subtitle: 'Overview, track record, communities, and contact',
                action: () => { window.location.href = `${ROOT}index.html`; }
            },
            {
                group: 'Pages',
                title: 'Awesome Agent Skills Directory',
                subtitle: 'Browse and filter all 51 v2.0 super-skills',
                action: () => { window.location.href = `${ROOT}skills/`; }
            },
            {
                group: 'Pages',
                title: 'Field Notes & Blog',
                subtitle: 'Playbooks on communities, GenAI hackathons, and cloud programs',
                action: () => { window.location.href = `${ROOT}blog/`; }
            },
            {
                group: 'Pages',
                title: 'Download CV (PDF)',
                subtitle: 'Direct PDF download (Mayur_Rathi_CV.pdf)',
                action: () => { window.location.href = `${ROOT}assets/Mayur_Rathi_CV.pdf`; }
            },
            {
                group: 'Quick actions',
                title: 'Copy email address',
                subtitle: 'mayurrathicloud@gmail.com',
                keepOpenHint: 'Copied email',
                action: async () => {
                    await copyText('mayurrathicloud@gmail.com');
                    announce('Copied mayurrathicloud@gmail.com');
                }
            },
            {
                group: 'Quick actions',
                title: 'Toggle light / dark theme',
                subtitle: 'Switch between Light Studio and Dark Ink theme',
                action: () => {
                    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                    const next = isDark ? 'light' : 'dark';
                    try { localStorage.setItem('portfolio_theme', next); } catch { /* ignore */ }
                    const meta = document.querySelector('meta[name="color-scheme"]');
                    const themeColor = document.querySelector('meta[name="theme-color"]');
                    if (next === 'dark') {
                        document.documentElement.setAttribute('data-theme', 'dark');
                        if (meta) meta.setAttribute('content', 'dark');
                        if (themeColor) themeColor.setAttribute('content', '#11131a');
                    } else {
                        document.documentElement.removeAttribute('data-theme');
                        if (meta) meta.setAttribute('content', 'light');
                        if (themeColor) themeColor.setAttribute('content', '#faf8ff');
                    }
                    dialog.close();
                }
            },
            {
                group: 'Quick actions',
                title: 'Copy full Agent Skills install command',
                subtitle: 'npx skills add mayurrathi/awesome-agent-skills',
                action: async () => {
                    await copyText('npx skills add mayurrathi/awesome-agent-skills');
                    announce('Copied npx skills add mayurrathi/awesome-agent-skills');
                }
            }
        ];
    }

    function announce(message) {
        if (!statusEl) return;
        statusEl.textContent = message;
        setTimeout(() => {
            if (statusEl && statusEl.textContent === message) {
                statusEl.textContent = '';
            }
        }, 2200);
    }

    async function loadDynamicData() {
        if (dataLoading || (skillsCache && postsCache)) return;
        dataLoading = true;
        try {
            const [skillsRes, postsRes] = await Promise.allSettled([
                fetch(`${ROOT}skills/skills-data.json`, { signal: AbortSignal.timeout(4000) }).then((r) => r.ok ? r.json() : null),
                fetch(`${ROOT}blog/posts/posts.json`, { signal: AbortSignal.timeout(4000) }).then((r) => r.ok ? r.json() : null)
            ]);
            if (skillsRes.status === 'fulfilled' && skillsRes.value?.skills) {
                skillsCache = skillsRes.value.skills;
            }
            if (postsRes.status === 'fulfilled' && Array.isArray(postsRes.value)) {
                postsCache = postsRes.value.filter((p) => p.draft !== true);
            }
        } catch {
            // Leave static navigation available even offline
        } finally {
            dataLoading = false;
            if (dialog?.open) {
                renderResults(input.value);
            }
        }
    }

    function getAllItems() {
        const items = buildBaseItems();
        if (postsCache) {
            for (const post of postsCache) {
                items.push({
                    group: 'Articles',
                    title: post.title,
                    subtitle: post.category || 'Field note',
                    searchText: `${post.title} ${post.excerpt || ''} ${(post.tags || []).join(' ')}`,
                    action: () => {
                        window.location.href = `${ROOT}blog/post.html?slug=${encodeURIComponent(post.slug)}`;
                    }
                });
            }
        }
        if (skillsCache) {
            for (const skill of skillsCache) {
                items.push({
                    group: 'Agent Skills',
                    title: skill.slug,
                    subtitle: `${skill.category} — ${skill.summary}`,
                    searchText: `${skill.slug} ${skill.name} ${skill.category} ${skill.summary} ${(skill.packs || []).join(' ')}`,
                    action: () => {
                        window.location.href = `${ROOT}skills/?q=${encodeURIComponent(skill.slug)}`;
                    }
                });
            }
        }
        return items;
    }

    function renderResults(rawQuery) {
        if (!listEl) return;
        const query = String(rawQuery || '').trim().toLowerCase();
        const all = getAllItems();

        let filtered = all;
        if (query) {
            filtered = all.filter((item) => {
                const hay = `${item.title} ${item.subtitle || ''} ${item.group} ${item.searchText || ''}`.toLowerCase();
                return hay.includes(query);
            });
        } else {
            // Show concise starter set before typing
            filtered = [
                ...all.filter((i) => i.group === 'Pages' || i.group === 'Quick actions'),
                ...all.filter((i) => i.group === 'Articles').slice(0, 3),
                ...all.filter((i) => i.group === 'Agent Skills').slice(0, 5)
            ];
        }

        currentItems = filtered.slice(0, 24);
        activeIndex = 0;

        if (!currentItems.length) {
            const p = document.createElement('p');
            p.className = 'cmd-empty';
            p.textContent = `No results for "${rawQuery}".`;
            listEl.replaceChildren(p);
            return;
        }

        let lastGroup = '';
        const fragments = document.createDocumentFragment();
        currentItems.forEach((item, idx) => {
            if (item.group !== lastGroup) {
                lastGroup = item.group;
                const heading = document.createElement('div');
                heading.className = 'cmd-group-label';
                heading.textContent = lastGroup;
                fragments.appendChild(heading);
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cmd-item';
            btn.setAttribute('role', 'option');
            btn.setAttribute('aria-selected', idx === activeIndex ? 'true' : 'false');
            btn.dataset.index = String(idx);
            btn.innerHTML = `
                <span class="cmd-item-title">${escapeHtml(item.title)}</span>
                <span class="cmd-item-sub">${escapeHtml(item.subtitle || '')}</span>
            `;
            btn.addEventListener('click', () => runItem(idx));
            btn.addEventListener('pointermove', (event) => {
                if (event.pointerType === 'mouse' && idx !== activeIndex && (event.movementX || event.movementY)) {
                    setActive(idx);
                }
            });
            fragments.appendChild(btn);
        });

        listEl.replaceChildren(fragments);
    }

    function setActive(index) {
        if (!currentItems.length || !listEl) return;
        activeIndex = (index + currentItems.length) % currentItems.length;
        const buttons = listEl.querySelectorAll('.cmd-item');
        buttons.forEach((btn) => {
            const selected = Number(btn.dataset.index) === activeIndex;
            btn.setAttribute('aria-selected', selected ? 'true' : 'false');
            if (selected) {
                btn.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    function runItem(index) {
        const item = currentItems[index];
        if (!item) return;
        item.action();
    }

    function createDialog() {
        if (dialog) return;
        dialog = document.createElement('dialog');
        dialog.id = 'command-palette';
        dialog.className = 'cmd-dialog';
        dialog.setAttribute('closedby', 'any');
        dialog.setAttribute('aria-label', 'Quick search and navigation');

        dialog.innerHTML = `
            <div class="cmd-shell">
                <div class="cmd-input-row">
                    <svg class="icon cmd-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                    <input type="search" class="cmd-input" id="cmd-input" placeholder="Search the site…" autocomplete="off" aria-label="Search command palette" />
                    <form method="dialog"><button type="submit" class="cmd-close" id="cmd-close" aria-label="Close search">Esc</button></form>
                </div>
                <div class="cmd-results" id="cmd-results" role="listbox" aria-label="Results"></div>
                <div class="cmd-footer">
                    <span>Use ↑↓ to navigate, Enter to select</span>
                    <span class="cmd-status" id="cmd-status" role="status" aria-live="polite"></span>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);
        input = dialog.querySelector('#cmd-input');
        listEl = dialog.querySelector('#cmd-results');
        statusEl = dialog.querySelector('#cmd-status');

        // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            dialog.addEventListener('click', (event) => {
                if (event.target !== dialog) return;
                const rect = dialog.getBoundingClientRect();
                const inBox =
                    rect.top <= event.clientY &&
                    event.clientY <= rect.top + rect.height &&
                    rect.left <= event.clientX &&
                    event.clientX <= rect.left + rect.width;
                if (!inBox) dialog.close();
            });
        }

        input.addEventListener('input', () => renderResults(input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActive(activeIndex + 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActive(activeIndex - 1);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                runItem(activeIndex);
            }
        });

        dialog.addEventListener('close', () => {
            document.documentElement.classList.remove('cmd-open');
        });
    }

    function openPalette() {
        createDialog();
        if (dialog.open) return;
        input.value = '';
        renderResults('');
        dialog.showModal();
        document.documentElement.classList.add('cmd-open');
        input.focus();
        loadDynamicData();
    }

    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('[data-cmd-open]').forEach((btn) => {
            btn.addEventListener('click', openPalette);
        });
    });

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            // Let /blog/ keep its native article search shortcut
            if (IS_BLOG_INDEX) return;
            e.preventDefault();
            if (dialog?.open) {
                dialog.close();
            } else {
                openPalette();
            }
        }
    });

    window.CommandPalette = { open: openPalette };
})();
