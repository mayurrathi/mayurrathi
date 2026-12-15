const fs = require('fs');
const path = require('path');

const POSTS_DIR = path.join(__dirname, '..', 'blog', 'posts');
const OUTPUT_FILE = path.join(POSTS_DIR, 'posts.json');

// Regex to extract YAML frontmatter (supports LF and CRLF)
const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;

function parseFrontmatter(content) {
    const match = content.match(FRONTMATTER_REGEX);
    if (!match) return null;

    const yamlBlock = match[1];
    const data = {};
    const lines = yamlBlock.split(/\r?\n/);

    let currentKey = null;
    let isList = false;

    for (const line of lines) {
        if (!line.trim()) continue;

        if (line.trim().startsWith('- ')) {
            if (currentKey && isList) {
                const value = line.replace('-', '').trim().replace(/^['"]|['"]$/g, '');
                data[currentKey].push(value);
            }
            continue;
        }

        const separatorIdx = line.indexOf(':');
        if (separatorIdx !== -1) {
            const key = line.substring(0, separatorIdx).trim();
            let value = line.substring(separatorIdx + 1).trim();

            if (!value) {
                currentKey = key;
                data[key] = [];
                isList = true;
            } else {
                currentKey = null;
                isList = false;
                value = value.replace(/^['"]|['"]$/g, '');
                data[key] = value;
            }
        }
    }

    return data;
}

function generatePostsJson() {
    console.log(`Scanning for Markdown files in ${POSTS_DIR}...`);

    if (!fs.existsSync(POSTS_DIR)) {
        console.error(`Error: Directory ${POSTS_DIR} does not exist.`);
        process.exit(1);
    }

    const files = fs.readdirSync(POSTS_DIR);
    const posts = [];

    let existingPosts = [];
    if (fs.existsSync(OUTPUT_FILE)) {
        try {
            existingPosts = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
        } catch (e) {
            console.error('Failed to parse existing posts.json', e);
        }
    }

    const existingPostsMap = new Map(existingPosts.map(p => [p.slug, p]));

    for (const file of files) {
        if (!file.endsWith('.md')) continue;

        const slug = file.replace('.md', '');
        if (slug === 'test' || slug.startsWith('draft-')) {
            console.log(`Skipping draft/test file: ${file}`);
            continue;
        }

        const filePath = path.join(POSTS_DIR, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        const frontmatter = parseFrontmatter(content);

        if (frontmatter) {
            if (frontmatter.draft === 'true' || frontmatter.draft === true) continue;
            posts.push({
                slug: frontmatter.slug || slug,
                title: frontmatter.title || slug,
                excerpt: frontmatter.excerpt || "",
                category: frontmatter.category || "Article",
                tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
                date: frontmatter.date || new Date().toISOString().split('T')[0],
                readTime: frontmatter.readTime || "5 min read",
                author: frontmatter.author || "Mayur Rathi",
                cover: frontmatter.cover || ""
            });
        } else if (existingPostsMap.has(slug)) {
            posts.push(existingPostsMap.get(slug));
        } else {
            posts.push({
                slug: slug,
                title: slug.replace(/-/g, ' '),
                excerpt: "",
                category: "Article",
                tags: [],
                date: new Date().toISOString().split('T')[0],
                readTime: "5 min read",
                author: "Mayur Rathi",
                cover: ""
            });
        }
    }

    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(posts, null, 4) + '\n');
    console.log(`Successfully generated ${OUTPUT_FILE} with ${posts.length} posts.`);
}

generatePostsJson();
