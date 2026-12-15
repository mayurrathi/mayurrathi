/**
 * Fetches and merges static blog posts from local repository manifests.
 * Zero external API dependencies.
 */

async function fetchAllBlogPosts(basePath = '') {
    const linkedinUrl = basePath + 'posts/linkedin-posts.json';
    const localPostsUrl = basePath + 'posts/posts.json';

    let allPosts = [];

    // 1. Fetch LinkedIn curated articles & embeds (local JSON)
    try {
        const liRes = await fetch(linkedinUrl);
        if (liRes.ok) {
            const liData = await liRes.json();
            const liItems = Array.isArray(liData) ? liData : (liData && Array.isArray(liData.items) ? liData.items : []);
            const liPosts = liItems
                .filter(item => item && item.title && item.slug)
                .map(item => ({
                    ...item,
                    tags: Array.isArray(item.tags) ? item.tags : [],
                    excerpt: item.excerpt || '',
                    readTime: item.readTime || '',
                    category: item.category || 'Community',
                    embedUrl: item.embedUrl || '',
                    source: 'LinkedIn',
                    isExternal: true
                }));
            allPosts = allPosts.concat(liPosts);
        }
    } catch (e) {
        console.error("Failed to fetch local LinkedIn posts:", e);
    }

    // 2. Fetch Local Markdown Posts (from posts.json)
    try {
        const localRes = await fetch(localPostsUrl);
        if (localRes.ok) {
            const localData = await localRes.json();
            const localPosts = (localData || [])
                .filter(item => item && item.slug && item.slug !== 'test' && (item.title || '').toLowerCase() !== 'test')
                .map(item => ({
                    ...item,
                    tags: Array.isArray(item.tags) ? item.tags : [],
                    excerpt: item.excerpt || '',
                    readTime: item.readTime || '',
                    category: item.category || 'Article',
                    isExternal: false
                }));
            allPosts = allPosts.concat(localPosts);
        }
    } catch (e) {
        console.error("Failed to fetch local posts:", e);
    }

    // 3. Sort descending by date
    allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));

    return allPosts;
}

window.fetchAllBlogPosts = fetchAllBlogPosts;
