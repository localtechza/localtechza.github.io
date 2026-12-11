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
        {
        slug: "refurbished-computers-good-as-new-warranty-south-africa",
        title: "Refurbished Computers That Are as Good as New, With a Warranty and a Lower Price",
        date: "2026-12-11",
        updated: "2026-12-11",
        excerpt: "A refurbished computer can handle the same everyday work as a new one when it has been properly tested, sold with a clear warranty, and matched to the job you need it to do.",
        image: "https://localtechza.co.za/images/blog/refurbished-computers-good-as-new-warranty-south-africa.webp",
        category: "Guides",
        products: [],
        draft: false,
        body: [
            {
                type: "p",
                text: "A refurbished computer can handle the same everyday work as a new one when it has been properly tested, sold with a clear warranty, and matched to the job you actually need it to do. For a home office, a student desk, or a small business, that often means you pay less and still get a machine you can rely on."
            },
            {
                type: "h2",
                text: "What does \"refurbished\" actually mean for a computer?"
            },
            {
                type: "p",
                text: "A refurbished computer is a pre owned machine that has been checked, cleaned, and tested before it is sold again. If a part fails testing, it is repaired or replaced. The point is simple: you are not buying a used computer \"as is\". You are buying a computer that has been through a real check before it reaches you."
            },
            {
                type: "p",
                text: "That is different from buying a second hand computer from a stranger with no testing and no comeback if something is wrong. A proper refurbisher tells you the condition, the specs, and what support comes with it. (For a plain definition of refurbishment in electronics, see [Wikipedia's overview of electronics refurbishment](https://en.wikipedia.org/wiki/Refurbishment_%28electronics%29).)"
            },
            {
                type: "h2",
                text: "Can a refurbished computer really do the same job as a new one?"
            },
            {
                type: "p",
                text: "For most people, yes. The work most computers do every day is email, web, documents, accounting, school work, video calls, and point of sale. A solid business class desktop or laptop with the right processor, enough memory, and a fast solid state drive handles that work comfortably."
            },
            {
                type: "p",
                text: "New does not always mean better for your job. A cheap new computer can be slower and harder to live with than a refurbished business machine that was built for daily work in the first place. The better question is not \"is it new?\" It is \"is the spec right for what I do, and has it been tested?\""
            },
            {
                type: "h2",
                text: "What does a warranty on a refurbished computer cover, and why does it matter?"
            },
            {
                type: "p",
                text: "A warranty is your proof that the seller stands behind the machine. It tells you what happens if a hardware fault shows up after you buy it. That matters more than a low price on its own."
            },
            {
                type: "p",
                text: "When you look at a refurbished computer, check the warranty term on the actual product listing before you buy. LocalTech shows the warranty on each listing so you can see the exact cover for that unit. You can [browse the current refurbished desktops and laptops](/products/all) and read the warranty on the listing that matches the machine you want."
            },
            {
                type: "h2",
                text: "Why does the price gap between refurbished and new make sense?"
            },
            {
                type: "p",
                text: "Refurbished computers cost less because they have already had their first life. The big drop in price has already happened, but the useful life of the machine has not. When the computer is tested and backed by a warranty, that price gap becomes real value instead of a gamble."
            },
            {
                type: "p",
                text: "It also makes sense for the bigger picture. Electronics are replaced fast, and electronic waste keeps growing. The [Global E-waste Monitor 2024](https://ewastemonitor.info/the-global-e-waste-monitor-2024/) tracks how quickly discarded electronics are piling up worldwide. Choosing a refurbished computer keeps a working machine in use for longer."
            },
            {
                type: "h2",
                text: "Which computer brands are worth buying refurbished, and why does brand choice matter?"
            },
            {
                type: "p",
                text: "Brand matters because business class computers from good manufacturers are built to last, easy to service, and have parts available when something needs fixing. That is why brand choice is part of quality, not a logo."
            },
            {
                type: "p",
                text: "LocalTech focuses on trusted names like Dell, HP, Lenovo and Mecer. You can see the brands and specs in the [desktop PC range](/products/desktop-pcs) and across the full [shop](/products/all). The goal is simple: stock computers we would be comfortable putting on a desk and relying on."
            },
            {
                type: "h2",
                text: "How do you pick the right refurbished computer for your work?"
            },
            {
                type: "p",
                text: "Use this quick checklist before you buy."
            },
            {
                type: "ul",
                items: [
                    "What to check: Brand and model Why it matters: Business class brands are built for daily work and are easier to support. What to confirm with LocalTech: Look for trusted brands like Dell, HP, Lenovo and Mecer on the listing.",
                    "What to check: Testing and grade Why it matters: A tested machine with a clear condition grade is not a lucky dip. What to confirm with LocalTech: Read the condition and testing notes on the product page.",
                    "What to check: Warranty Why it matters: A warranty shows the seller stands behind the computer. What to confirm with LocalTech: Check the exact warranty term on the product listing.",
                    "What to check: Specs for your job Why it matters: The right processor, memory and storage matter more than the \"new\" label. What to confirm with LocalTech: Match the spec to your work, or ask for help picking the right one.",
                    "What to check: Total price versus new Why it matters: The value is the saving you get for the work you need done. What to confirm with LocalTech: Compare the listing price with a similar new machine and decide what makes sense."
                ]
            },
            {
                type: "p",
                text: "If you are not sure which spec fits, ask before you buy. We would rather answer a question before you buy than have you order the wrong thing."
            },
            {
                type: "h2",
                text: "Frequently asked questions"
            },
            {
                type: "h2",
                text: "Is a refurbished computer reliable enough for daily office work?"
            },
            {
                type: "p",
                text: "Yes, if it has been tested properly and the spec matches the job. A refurbished business class computer is built for daily use, and a clear warranty backs it up."
            },
            {
                type: "h2",
                text: "How long is the warranty on a refurbished computer from LocalTech?"
            },
            {
                type: "p",
                text: "The warranty term depends on the unit. LocalTech shows the exact warranty on each product listing, so check the listing for the machine you are buying."
            },
            {
                type: "h2",
                text: "Are refurbished computers from top brands better than cheap new computers?"
            },
            {
                type: "p",
                text: "Often, yes for real work. A refurbished business machine from a trusted brand can be sturdier and better to use than a cheap new computer with weak parts. The right choice depends on the spec and the warranty."
            },
            {
                type: "h2",
                text: "What should I check before I buy a refurbished desktop or laptop?"
            },
            {
                type: "p",
                text: "Check the brand, the condition grade, the warranty, and the specs (processor, memory, storage). Make sure the machine fits the work you need to do."
            },
            {
                type: "p",
                text: "Ready to find the right setup? [Browse refurbished computers at LocalTech](/products/all) or give us a shout at 081 6422 215 | localtechza@gmail.com."
            }
        ]
    },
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
