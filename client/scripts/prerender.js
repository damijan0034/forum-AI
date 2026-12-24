
import fs from "fs";
import path from "path";

const API_URL = "https://forum-ai-sxxx.onrender.com";

async function prerenderPosts() {
    try {
        console.log("Učitavanje objava...");

        const response = await fetch(`${API_URL}/api/posts`);

        if (!response.ok) {
            throw new Error("Greška pri učitavanju objava.");
        }

        const posts = await response.json();

        const distPath = path.resolve("dist");
        const templatePath = path.join(distPath, "index.html");

        const template = fs.readFileSync(templatePath, "utf-8");

        const postsHtmlPath = path.join(distPath, "posts");

fs.mkdirSync(postsHtmlPath, { recursive: true });

let postsHtml = template;

postsHtml = postsHtml.replace(
    /<title>.*?<\/title>/,
    "<title>Objave i diskusije | Balkan Caffe</title>"
);

postsHtml = postsHtml.replace(
    /<meta\s+name="description"[\s\S]*?>/,
    '<meta name="description" content="Pogledajte najnovije objave na Balkan Caffe forumu. Razgovarajte o muzici, književnosti, aforizmima i drugim zanimljivim temama.">'
);

postsHtml = postsHtml.replace(
    /<link rel="canonical"[^>]*>/,
    '<link rel="canonical" href="https://balkanforum.vercel.app/posts">'
);

postsHtml = postsHtml.replace(
    /<meta property="og:title"[^>]*>/,
    '<meta property="og:title" content="Objave i diskusije | Balkan Caffe">'
);

postsHtml = postsHtml.replace(
    /<meta\s+property="og:description"[\s\S]*?>/,
    '<meta property="og:description" content="Mesto za razgovor, razmenu mišljenja i zanimljive teme.">'
);

postsHtml = postsHtml.replace(
    /<meta property="og:url"[^>]*>/,
    '<meta property="og:url" content="https://balkanforum.vercel.app/posts">'
);

fs.writeFileSync(
    path.join(postsHtmlPath, "index.html"),
    postsHtml,
    "utf-8"
);

console.log("Prerenderovana stranica sa objavama.");

        for (const post of posts) {
            const postPath = path.join(distPath, "posts", post._id);
            
            fs.mkdirSync(postPath, { recursive: true });

            const title = `${post.title} | Balkan Caffe`;
            const description = post.content
                .replace(/<[^>]*>/g, "")
                .replace(/\s+/g, " ")
                .slice(0, 160);

           const postUrl = `https://balkanforum.vercel.app/posts/${post._id}/`;

            let html = template;

            html = html.replace(
                /<title>.*?<\/title>/,
                `<title>${escapeHtml(title)}</title>`
            );

         html = html.replace(
    /<meta\s+name="description"[\s\S]*?>/,
    `<meta name="description" content="${escapeHtml(description)}">`
);

            html = html.replace(
                /<link rel="canonical"[^>]*>/,
                `<link rel="canonical" href="${postUrl}">`
            );

            html = html.replace(
                /<meta property="og:type"[^>]*>/,
                '<meta property="og:type" content="article">'
            );

            html = html.replace(
                /<meta property="og:title"[^>]*>/,
                `<meta property="og:title" content="${escapeHtml(title)}">`
            );

          html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?>/,
    `<meta property="og:description" content="${escapeHtml(description)}">`
);

            html = html.replace(
                /<meta property="og:url"[^>]*>/,
                `<meta property="og:url" content="${postUrl}">`
            );

            html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?>/,
    '<meta property="og:image" content="https://balkanforum.vercel.app/favicon.png">'
);

html = html.replace(
    /<meta\s+name="twitter:card"[^>]*>/,
    '<meta name="twitter:card" content="summary">'
);

html = html.replace(
    /<meta\s+property="article:section"[^>]*>/,
    `<meta property="article:section" content="${escapeHtml(post.category || "Ostalo")}">`
);

const postSchema = {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    "headline": post.title,
    "articleBody": post.content,
    "datePublished": post.createdAt,
    "dateModified": post.updatedAt || post.createdAt,
    "author": {
        "@type": "Person",
        "name": post.author?.username || "Nepoznat autor"
    },
    "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": postUrl
    }
};

const schemaJson = JSON.stringify(postSchema).replace(/</g, "\\u003c");

html = html.replace(
    "</head>",
    `<script type="application/ld+json">${schemaJson}</script>\n</head>`
);

            const outputPath = path.join(postPath, "index.html");

            fs.writeFileSync(outputPath, html, "utf-8");

            console.log(`Prerenderovana objava: ${post.title}`);
        }


        const sitemapUrls = [
            "https://balkanforum.vercel.app/",
            "https://balkanforum.vercel.app/posts",
            "https://balkanforum.vercel.app/login",
            "https://balkanforum.vercel.app/register",
            ...posts.map(post =>
                `https://balkanforum.vercel.app/posts/${post._id}/`
            )
        ];

        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(url => `    <url><loc>${url}</loc></url>`).join("\n")}
</urlset>`;

        fs.writeFileSync(
            path.join(distPath, "sitemap.xml"),
            sitemap,
            "utf-8"
        );


        console.log("Prerenderovanje završeno!");
    } catch (error) {
        console.error("Greška:", error.message);
        process.exit(1);
    }
}

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

prerenderPosts();
