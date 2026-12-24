# Mayur Rathi · Portfolio & Agent Skills Directory (Repo Docs)

Personal website hosted on GitHub Pages at `https://mayur.bhopal.dev` featuring the Google Design / Material 3 Expressive design system, interactive Agentic AI / Google CCAI & GECX workbench, Markdown-driven blog, downloadable CV, and interactive **Awesome Agent Skills v2.0** directory.

> Looking for the GitHub profile overview? See [`README.md`](README.md).

## Key Files & Structure

- `index.html`, `portfolio.css`, `script.js`: Main portfolio featuring Google Sans Flex & Google Sans Code typography, light/dark theme (`portfolio_theme`), geometric brand icon (`assets/favicon.svg` / `favicon.png`), downloadable CV (`assets/Mayur_Rathi_CV.pdf`), Enterprise Agentic AI / CCAI / GECX workbench, **Awesome Agent Skills v2.0** spotlight, experience filter, community leadership, endorsements, and blog previews.
- `skills/`: Interactive **Awesome Agent Skills v2.0** directory (`skills/index.html`, `skills/skills.css`, `skills/skills.js`, `skills/skills-data.json`) indexing all 51 curated super-skills across 8 categories and 8 preset packs with instant search (`/`), pack tabs, category select, URL sync, one-click CLI install copy, and direct GitHub source links.
- `scripts/sync-skills.js`: Zero-dependency Node script that syncs `awesome-agent-skills` (`README.md`, `install.sh`, and `skills/*/SKILL.md` frontmatter) into `skills/skills-data.json`.
- `js/command-palette.js`: Native `<dialog closedby="any">` site-wide command palette (`⌘K` / `Ctrl+K`) searching pages, all 51 Agent Skills, blog articles, theme toggle, and quick actions.
- `js/icons.js`: Lightweight inline SVG icon helper used by `/skills/`.
- `blog/`: Static Markdown-driven blog (`blog/index.html`, `blog/post.html`, `blog/blog.css`, `blog/blog.js`, `blog/fetchPosts.js`) with SRI-verified Fuse.js, Marked, DOMPurify, and Highlight.js CDN dependencies, plus LinkedIn post embeds and `blog/feed.xml`.
- `scripts/generate-posts.js` & `.github/workflows/generate-posts-json.yml`: Rebuilds `blog/posts/posts.json` on pushes to `blog/posts/*.md` or daily via cron (`0 4 * * *`).
- `llms.txt`: AI-crawler-friendly site summary indexing Mayur Rathi's architecture work, writing, and Agent Skills directory.
- `sitemap.xml`: XML sitemap covering `/`, `/skills/`, `/blog/`, and all published articles.
- `TODO.md`: Deferred checklist for evaluating/installing additional viral web-dev agent skills.
- `.nojekyll`: Ensures GitHub Pages serves frontmatter Markdown files verbatim.

## Common Maintenance Commands

```bash
# Refresh skills/skills-data.json from awesome-agent-skills
node scripts/sync-skills.js

# Rebuild blog/posts/posts.json
node scripts/generate-posts.js
```
