// src/pages/Blog.js
// The blog index — a grid of article cards (thumbnail, title, date, excerpt).
// Cards come from src/data/posts.js; draft posts never appear here.
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { livePosts } from "../data/posts";
import Footer from "../components/Footer";
import "../styles/Blog.css";

const formatDate = (iso) => {
    const date = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const Blog = () => {
    // Per-page title while the SPA is open (the static HTML shell carries its
    // own copy for crawlers — see scripts/make_static_routes.py).
    useEffect(() => {
        document.title = "Blog | LocalTech";
        return () => {
            document.title = "LocalTech | Computers, PC Parts & Tech";
        };
    }, []);

    const posts = [...livePosts].sort((a, b) => (a.date < b.date ? 1 : -1));

    return (
        <>
            <main className="blog-page">
                <header className="blog-header">
                    <h1>Blog</h1>
                    <p>
                        Buying advice, repairs and maintenance tips from the LocalTech
                        workshop in Waterfall, KwaZulu-Natal.
                    </p>
                </header>

                <div className="blog-grid">
                    {posts.map((post) => (
                        <Link
                            to={`/blog/${post.slug}`}
                            className="blog-card"
                            key={post.slug}
                        >
                            <div className="blog-card-thumb">
                                {post.image ? (
                                    <img src={post.image} alt="" />
                                ) : (
                                    <span className="blog-card-badge">
                                        {post.category || "Article"}
                                    </span>
                                )}
                            </div>
                            <div className="blog-card-body">
                                <span className="blog-card-meta">
                                    {post.category && <span>{post.category}</span>}
                                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                                </span>
                                <h2>{post.title}</h2>
                                <p>{post.excerpt}</p>
                                <span className="blog-card-more">Read article →</span>
                            </div>
                        </Link>
                    ))}
                </div>

                {posts.length === 0 && (
                    <p className="blog-empty">
                        No articles yet — check back soon.
                    </p>
                )}
            </main>
            <Footer />
        </>
    );
};

export default Blog;
