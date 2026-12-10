// src/data/posts.js
// LocalTech blog articles.
//
// HOW TO ADD A POST (SEO/AEO Employee or human — same steps):
//   1. Copy one object below, fill it in, and drop it at the TOP of the list
//      (newest first is how the index sorts anyway).
//   2. Keep `draft: true` until the article is finished and approved — draft
//      posts are hidden from /blog, from sitemap.xml and from the static
//      route pages, exactly like draft products.
//   3. Run the normal deploy (Update LocalTech Website.bat). Sitemap entries,
//      the /blog/<slug>/ page and its per-page <title>/description are all
//      generated from this file — nothing else needs editing.
//
// Field guide:
//   slug      - URL tail, lowercase-hyphens, e.g. "refurbished-pc-guide"
//   title     - the <h1> and the page title (keep it under ~60 characters)
//   date      - publish date, YYYY-MM-DD (shows on the card and the page)
//   updated   - OPTIONAL, YYYY-MM-DD — becomes this URL's <lastmod> in the
//               sitemap. Update it whenever the article is edited.
//   excerpt   - 1-2 sentence summary: the card text, the meta description and
//               the og:description. Write it for a person scanning, with the
//               main keyword in it.
//   image     - OPTIONAL full URL to a thumbnail/hero image. Only use an
//               image the member has supplied; never lift a photo off the
//               site or the internet.
//   category  - shown on the card, e.g. "Guides", "Repairs", "Buying Advice"
//   products  - OPTIONAL list of product handles to link to at the bottom of
//               the article (internal links — good for SEO and for readers).
//               Find handles in src/data/products.js.
//   draft     - true = hidden everywhere. Delete the line (or set false)
//               when the article goes live.
//   body      - the article itself, a list of blocks:
//                 { type: "p",  text: "..." }                  paragraph
//                 { type: "h2", text: "..." }                  section heading
//                 { type: "ul", items: ["...", "..."] }        bullet list
//                 { type: "ol", items: ["...", "..."] }        numbered list
//               Inside `text` and `items` you can add links with
//               [label](/products/handle) or [label](https://example.com).

const posts = [
    // =====================
    // Example (kept as a draft — replace with real articles)
    // =====================
    {
        slug: "refurbished-vs-new-pc",
        title: "Refurbished vs New PC: Which Is Better Value in South Africa?",
        date: "2026-12-10",
        updated: "2026-12-10",
        excerpt:
            "Refurbished business PCs cost far less than new ones and often last just as long. Here is how to decide between refurbished and new, and what to check before you buy.",
        image: "",
        category: "Buying Advice",
        products: [],
        draft: true,
        body: [
            { type: "p", text: "Buying a computer in South Africa usually comes down to one question: is a refurbished PC worth it, or should you buy new? The answer depends on what you need the machine for." },
            { type: "h2", text: "Why refurbished business PCs are cheaper" },
            { type: "p", text: "Large companies replace their machines on a short cycle, so capable business hardware comes back onto the market at a fraction of its original price. The parts are not worn out — they are simply no longer new." },
            { type: "ul", items: [
                "Business-grade machines are built to a higher standard than most consumer hardware.",
                "Refurbished units are tested before they ship.",
                "Full specifications and condition grades are published on the product page.",
            ] },
            { type: "h2", text: "When buying new still makes sense" },
            { type: "p", text: "If you need the latest generation processor, a specific warranty or a machine that will be supported for many years, new may be the better choice." },
            { type: "h2", text: "What to check before you buy" },
            { type: "ol", items: [
                "The condition grade and what it means.",
                "The warranty length and who honours it.",
                "Whether the RAM and storage are upgradeable later.",
            ] },
            { type: "p", text: "Not sure which one fits your budget? Call us on 081 6422 215 and we will point you in the right direction." },
        ],
    },
];

// Live posts only — drafts never reach the site, the sitemap or the index.
export const livePosts = posts.filter((post) => !post.draft);

export default posts;
