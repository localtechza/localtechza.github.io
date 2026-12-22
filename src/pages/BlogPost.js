// src/pages/BlogPost.js
// A single article at /blog/:slug — reads src/data/posts.js by slug.
// Renders the block body, links to the related products named in the post,
// sets per-page title/description/OG tags and emits BlogPosting JSON-LD.
import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { livePosts } from "../data/posts";
import products from "../data/products";
import { isListed } from "../utils/productStatus";
import Footer from "../components/Footer";
import "../styles/Blog.css";

const SITE = "https://localtechza.co.za";
const DEFAULT_TITLE = "LocalTech | Computers, PC Parts & Tech";
const DEFAULT_DESCRIPTION =
    "LocalTech — desktop PCs, mini PCs, monitors, gaming PCs and PC accessories. PC repairs, upgrades and custom builds by your local tech team.";

const formatDate = (iso) => {
    const date = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

// "[label](/products/handle)" or "[label](https://…)" inside any text block.
const renderText = (text) => {
    const parts = [];
    const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0;
    let match = pattern.exec(text);
    let key = 0;
    while (match !== null) {
        if (match.index > last) parts.push(text.slice(last, match.index));
        const href = match[2];
        parts.push(
            href.startsWith("http") ? (
                <a key={key++} href={href} target="_blank" rel="noopener noreferrer">
                    {match[1]}
                </a>
            ) : (
                <Link key={key++} to={href}>
                    {match[1]}
                </Link>
            )
        );
        last = match.index + match[0].length;
        match = pattern.exec(text);
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
};

const setMeta = (selector, attr, value) => {
    let el = document.head.querySelector(selector);
    if (!value) return;
    if (!el) {
        el = document.createElement("meta");
        if (attr.property) el.setAttribute("property", attr.property);
        if (attr.name) el.setAttribute("name", attr.name);
        document.head.appendChild(el);
    }
    el.setAttribute("content", value);
};

const BlogPost = () => {
    const { slug } = useParams();
    const post = livePosts.find((item) => item.slug === slug);

    const url = post ? `${SITE}/blog/${post.slug}/` : "";

    useEffect(() => {
        if (!post) return undefined;
        document.title = `${post.title} | LocalTech`;
        setMeta('meta[name="description"]', { name: "description" }, post.excerpt);
        setMeta('meta[property="og:title"]', { property: "og:title" }, post.title);
        setMeta('meta[property="og:description"]', { property: "og:description" }, post.excerpt);
        setMeta('meta[property="og:type"]', { property: "og:type" }, "article");
        setMeta('meta[property="og:url"]', { property: "og:url" }, url);
        if (post.image) setMeta('meta[property="og:image"]', { property: "og:image" }, post.image);

        return () => {
            document.title = DEFAULT_TITLE;
            setMeta('meta[name="description"]', { name: "description" }, DEFAULT_DESCRIPTION);
        };
    }, [post, url]);

    if (!post) return <Navigate to="/blog" replace />;

    // Related products named in the post (skip any that are drafts or removed)
    const related = (post.products || [])
        .map((handle) => products.find((product) => product.handle === handle))
        .filter((product) => product && isListed(product));

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        datePublished: post.date,
        dateModified: post.updated || post.date,
        author: { "@type": "Organization", name: "LocalTech" },
        publisher: {
            "@type": "Organization",
            name: "LocalTech",
            url: `${SITE}/`,
        },
        ...(post.image ? { image: post.image } : {}),
    };

    return (
        <>
            <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            <main className="blog-page blog-post">
                <article className="blog-article">
                    <nav className="blog-crumbs" aria-label="Breadcrumb">
                        <Link to="/">Home</Link> <span aria-hidden="true">›</span>{" "}
                        <Link to="/blog">Blog</Link>
                        <span aria-hidden="true">›</span> <span>{post.title}</span>
                    </nav>

                    <header className="blog-article-header">
                        {post.category && (
                            <span className="blog-article-category">{post.category}</span>
                        )}
                        <h1>{post.title}</h1>
                        <p className="blog-article-date">
                            Published <time dateTime={post.date}>{formatDate(post.date)}</time>
                            {post.updated && post.updated !== post.date && (
                                <>
                                    {" "}· Updated{" "}
                                    <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                                </>
                            )}
                        </p>
                    </header>

                    {post.image && (
                        <img
                            className="blog-article-hero"
                            src={post.image}
                            alt={post.title}
                        />
                    )}

                    <div className="blog-article-body">
                        {post.body.map((block, index) => {
                            if (block.type === "h2") {
                                return <h2 key={index}>{renderText(block.text)}</h2>;
                            }
                            if (block.type === "ul") {
                                return (
                                    <ul key={index}>
                                        {block.items.map((item, i) => (
                                            <li key={i}>{renderText(item)}</li>
                                        ))}
                                    </ul>
                                );
                            }
                            if (block.type === "ol") {
                                return (
                                    <ol key={index}>
                                        {block.items.map((item, i) => (
                                            <li key={i}>{renderText(item)}</li>
                                        ))}
                                    </ol>
                                );
                            }
                            if (block.type === "table") {
                                return (
                                    <table key={index} className="blog-article-table">
                                        <thead>
                                            <tr>
                                                {block.header.map((cell, i) => (
                                                    <th key={i}>{renderText(cell)}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {block.rows.map((row, r) => (
                                                <tr key={r}>
                                                    {row.map((cell, c) => (
                                                        <td key={c}>{renderText(cell)}</td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                );
                            }
                            return <p key={index}>{renderText(block.text)}</p>;
                        })}
                    </div>

                    {related.length > 0 && (
                        <aside className="blog-related" aria-label="Products mentioned">
                            <h2>Products mentioned in this article</h2>
                            <ul>
                                {related.map((product) => (
                                    <li key={product.handle}>
                                        <Link to={`/products/${product.handle}`}>
                                            {product.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}

                    <footer className="blog-article-footer">
                        <p>
                            Questions? Call{" "}
                            <a href="tel:+27816422215">081 6422 215</a> or email{" "}
                            <a href="mailto:localtechza@gmail.com">localtechza@gmail.com</a>.
                        </p>
                        <p>
                            <Link to="/blog">← All articles</Link>
                        </p>
                    </footer>
                </article>
            </main>
            <Footer />
        </>
    );
};

export default BlogPost;
