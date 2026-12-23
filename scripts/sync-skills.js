#!/usr/bin/env node
/**
 * Syncs Awesome Agent Skills v2.0 metadata from a local checkout
 * into skills/skills-data.json for zero-latency static rendering.
 *
 * Usage:
 *   node scripts/sync-skills.js
 *   AWESOME_SKILLS_DIR=/path/to/awesome-agent-skills node scripts/sync-skills.js
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..');
const SKILLS_SOURCE_DIR =
  process.env.AWESOME_SKILLS_DIR ||
  path.join(process.env.HOME || '', '.gemini', 'config', 'skills', 'awesome-agent-skills');
const OUTPUT_FILE = path.join(ROOT_DIR, 'skills', 'skills-data.json');

const REPO_URL = 'https://github.com/mayurrathi/awesome-agent-skills';
const ARCHIVE_URL = `${REPO_URL}/tree/v1.0-archive/skills`;
const MIGRATION_URL = `${REPO_URL}/blob/main/MIGRATION.md`;
const COMPANION_REPO = {
  name: 'Video Reels & Shorts Skills',
  slug: 'mayurrathi/video-reels-shorts-skills',
  url: 'https://github.com/mayurrathi/video-reels-shorts-skills',
  count: 14,
  description:
    'Companion creator repository with 14 production skills for Instagram Reels, YouTube Shorts, TikTok, FFmpeg pipelines, HyperFrames motion graphics, and EBU video QA.'
};

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    if (key) data[key] = val;
  }
  return data;
}

function parsePacksFromInstallSh(installShPath) {
  const content = fs.readFileSync(installShPath, 'utf-8');
  const packSkills = {};
  const caseMatch = content.match(/case "\$PACK" in([\s\S]*?)esac/);
  if (caseMatch) {
    const blockRegex = /^\s*([a-z]+)\)\s*\n\s*SKILLS=\(([^)]*)\)/gm;
    let m;
    while ((m = blockRegex.exec(caseMatch[1])) !== null) {
      const packId = m[1];
      const list = m[2].trim();
      packSkills[packId] = list ? list.split(/\s+/).filter(Boolean) : [];
    }
  }
  return packSkills;
}

function parsePackDescriptionsFromReadme(readmeContent) {
  const packs = [];
  const sectionMatch = readmeContent.match(/## 📦 Curated Preset Packs([\s\S]*?)\n---/);
  if (!sectionMatch) return packs;

  const rowRegex = /^\|\s*\*\*`([a-z]+)`\*\*[^|]*\|\s*(\d+)\s*\|\s*(.+?)\s*\|$/gm;
  let m;
  while ((m = rowRegex.exec(sectionMatch[1])) !== null) {
    const id = m[1];
    const count = Number(m[2]);
    const bestFor = m[3].replace(/`/g, '').trim();
    packs.push({ id, count, bestFor });
  }
  return packs;
}

function toCategoryId(name) {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseSkillsFromReadme(readmeContent) {
  const sectionMatch = readmeContent.match(/## 🗂️ Complete Skill Directory[\s\S]*?\n([\s\S]*?)\n---/);
  if (!sectionMatch) {
    throw new Error('Could not locate Complete Skill Directory section in README.md');
  }

  const body = sectionMatch[1];
  const headingRegex = /^###\s+(\d+)\.\s+(.+?)\s*\((\d+)\)\s*$/gm;
  const headings = [];
  let hm;
  while ((hm = headingRegex.exec(body)) !== null) {
    headings.push({
      order: Number(hm[1]),
      name: hm[2].trim(),
      declaredCount: Number(hm[3]),
      index: hm.index,
      end: hm.index + hm[0].length
    });
  }

  const skills = [];
  const categories = [];

  for (let i = 0; i < headings.length; i++) {
    const h = headings[i];
    const nextStart = i + 1 < headings.length ? headings[i + 1].index : body.length;
    const chunk = body.slice(h.end, nextStart);
    const catId = toCategoryId(h.name);
    let count = 0;

    const rowRegex = /^\|\s*\*\*\[`([^`]+)`\]\([^)]+\)\*\*\s*\|\s*(.+?)\s*\|\s*`--skill [^`]+`\s*\|$/gm;
    let rm;
    while ((rm = rowRegex.exec(chunk)) !== null) {
      const slug = rm[1].trim();
      const summary = rm[2].replace(/`/g, '').trim();
      skills.push({
        slug,
        category: h.name,
        categoryId: catId,
        categoryOrder: h.order,
        readmeSummary: summary
      });
      count++;
    }

    categories.push({
      id: catId,
      name: h.name,
      order: h.order,
      count
    });
  }

  return { skills, categories };
}

function formatPackLabel(packId) {
  const labels = {
    core: 'Core',
    ai: 'AI',
    frontend: 'Frontend',
    backend: 'Backend',
    quality: 'Quality',
    devops: 'DevOps',
    security: 'Security',
    growth: 'Growth',
    all: 'All'
  };
  return labels[packId] || packId.charAt(0).toUpperCase() + packId.slice(1);
}

function sync() {
  if (!fs.existsSync(SKILLS_SOURCE_DIR)) {
    throw new Error(`Awesome Agent Skills directory not found at ${SKILLS_SOURCE_DIR}`);
  }

  const readmePath = path.join(SKILLS_SOURCE_DIR, 'README.md');
  const installShPath = path.join(SKILLS_SOURCE_DIR, 'install.sh');
  const marketplacePath = path.join(SKILLS_SOURCE_DIR, '.claude-plugin', 'marketplace.json');

  const readmeContent = fs.readFileSync(readmePath, 'utf-8');
  const packSkillsMap = parsePacksFromInstallSh(installShPath);
  const packDescs = parsePackDescriptionsFromReadme(readmeContent);
  const { skills: parsedSkills, categories } = parseSkillsFromReadme(readmeContent);

  let version = '2.0.0';
  if (fs.existsSync(marketplacePath)) {
    try {
      const mp = JSON.parse(fs.readFileSync(marketplacePath, 'utf-8'));
      version = mp.metadata?.version || version;
    } catch {
      // Keep default version
    }
  }

  const allSlugs = parsedSkills.map((s) => s.slug);

  const packs = packDescs.map((p) => {
    const members = p.id === 'all' ? allSlugs : (packSkillsMap[p.id] || []);
    return {
      id: p.id,
      name: formatPackLabel(p.id),
      count: members.length || p.count,
      bestFor: p.bestFor,
      installCmd: `curl -fsSL https://raw.githubusercontent.com/mayurrathi/awesome-agent-skills/main/install.sh | bash -s -- --pack ${p.id} --agent claude`,
      skills: members
    };
  });

  const skills = parsedSkills.map((entry) => {
    const skillMdPath = path.join(SKILLS_SOURCE_DIR, 'skills', entry.slug, 'SKILL.md');
    let fm = {};
    if (fs.existsSync(skillMdPath)) {
      fm = parseFrontmatter(fs.readFileSync(skillMdPath, 'utf-8'));
    }

    const memberPacks = packs
      .filter((p) => p.id !== 'all' && p.skills.includes(entry.slug))
      .map((p) => p.id);

    const displayName = fm.name && fm.name !== entry.slug
      ? fm.name
      : entry.slug
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');

    return {
      slug: entry.slug,
      name: displayName,
      category: entry.category,
      categoryId: entry.categoryId,
      categoryOrder: entry.categoryOrder,
      summary: entry.readmeSummary || fm.description || '',
      description: fm.description || entry.readmeSummary || '',
      packs: memberPacks,
      installCmd: `npx skills add mayurrathi/awesome-agent-skills --skill ${entry.slug}`,
      githubUrl: `${REPO_URL}/tree/main/skills/${entry.slug}`
    };
  });

  const payload = {
    version,
    totalSkills: skills.length,
    legacyCount: 966,
    repoUrl: REPO_URL,
    archiveUrl: ARCHIVE_URL,
    migrationUrl: MIGRATION_URL,
    quickInstallCmd: 'npx skills add mayurrathi/awesome-agent-skills',
    routerInstallCmd: 'npx skills add mayurrathi/awesome-agent-skills --skill skill-router',
    companionRepo: COMPANION_REPO,
    packs,
    categories,
    skills,
    generatedAt: new Date().toISOString().split('T')[0]
  };

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(payload, null, 2) + '\n');

  console.log(
    `Synced ${skills.length} skills across ${categories.length} categories and ${packs.length} packs -> ${OUTPUT_FILE}`
  );
  if (skills.length !== 51) {
    console.warn(`Warning: expected 51 skills, found ${skills.length}.`);
  }
}

sync();
