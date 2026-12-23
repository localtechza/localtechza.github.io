import React from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import FeaturedCarousel from "../components/FeaturedCarousel";
import TrustBadges from "../components/TrustBadges";
import Reviews from "../components/Reviews";
import categories, { categoryHasProducts } from "../data/categories";
import "../styles/Home.css";
import "../styles/HybridBanner.css";
import paletteImage from "../assets/palette.webp";  // Repairs banner (desktop) — wording baked into the image
import paletteMobileImage from "../assets/palette-mobile.webp";  // PHONE version of the repairs banner — replace this file with your phone-sized image
import leftImage from "../assets/left.webp";  // Left tile: Office solutions
import rightImage from "../assets/right.webp";  // Right tile: Home & gaming
import bannerImage from "../assets/banner.webp";  // Top banner (desktop) — wording baked into the image
import bannerMobileImage from "../assets/banner-mobile.webp";  // PHONE version of the top banner — replace this file with your phone-sized image
import middleImage from "../assets/middle.webp";  // Middle tile: Accessories

// The tiles/carousels below are hand-picked. Skip any whose category has
// been removed in Product Lister so no dead links are left on the home page.
const hasCategory = (title) => categories.some((c) => c.title === title);

const Home = () => {
    return (
        <>
            <main className="home-container">
                {/* SEO heading — kept in the page but visually hidden. The
                    old visible "Welcome to LocalTech!" block was filler that
                    repeated the banner; the trust badges below now do that
                    job. Google still gets a proper h1. */}
                <h1 className="sr-only">
                    LocalTech — refurbished computers, laptops, monitors and
                    accessories, plus PC repairs and custom builds in
                    Waterfall, KZN
                </h1>

                {/* Top banner — one image (all wording is part of the graphic),
                    the whole picture is a single link to Shop All. <picture>
                    loads ONLY the right graphic per screen size (the old
                    desktop+mobile <img> pair downloaded both). width/height
                    reserve the layout box so nothing shifts on load (CLS). */}
                <Link to="/products/all" className="hybrid-banner hybrid-banner--shop">
                    <picture>
                        <source media="(max-width: 768px)" srcSet={bannerMobileImage} />
                        <img
                            src={bannerImage}
                            alt="Shop all PCs &amp; tech — desktops, laptops, gaming rigs, monitors and accessories"
                            className="hybrid-banner-image"
                            width="2048"
                            height="600"
                            fetchpriority="high"
                            decoding="async"
                        />
                    </picture>
                </Link>

                {/* Trust signals — warranty, delivery, workshop address.
                    Sits right under the hero so the value proposition is the
                    first thing after the banner. Every claim mirrors
                    About/Terms; keep them in sync. */}
                <TrustBadges />

                <div className="home-content">
                    {/* Category carousels — same look and behaviour as Featured,
                        capped at 10 cards each with a Show all link underneath.
                        Each is skipped if its category was removed in Product
                        Lister so no dead links are left on the home page. */}
                    {hasCategory("Desktop PCs") && (
                        <FeaturedCarousel
                            title="Desktop PCs"
                            category="Desktop PCs"
                            showAllPath="/products/desktop-pcs"
                        />
                    )}
                    {hasCategory("Laptops") && (
                        <FeaturedCarousel
                            title="Laptops"
                            category="Laptops"
                            showAllPath="/products/laptops"
                        />
                    )}
                    {hasCategory("Monitors") && (
                        <FeaturedCarousel
                            title="Monitors"
                            category="Monitors"
                            showAllPath="/products/monitors"
                        />
                    )}
                    {hasCategory("Mini PCs") && (
                        <FeaturedCarousel
                            title="Mini PCs"
                            category="Mini PCs"
                            showAllPath="/products/mini-pcs"
                        />
                    )}
                    {hasCategory("PC Accessories") && (
                        <FeaturedCarousel
                            title="PC Accessories"
                            category="PC Accessories"
                            showAllPath="/products/pc-accessories"
                        />
                    )}

                    {/* Block 2: three clickable category tiles — labels are part
                        of the images, so nothing sits on top of them. Each tile
                        is skipped if its category was removed in Product Lister. */}
                    <div className="home-images">
                        {hasCategory("Desktop PCs") && categoryHasProducts("Desktop PCs") && (
                            <Link to="/products/desktop-pcs" className="image-container category-tile">
                                <img src={leftImage} alt="Office solutions — desktop PCs" className="home-image" width="960" height="1280" loading="lazy" decoding="async" />
                            </Link>
                        )}
                        {hasCategory("PC Accessories") && categoryHasProducts("PC Accessories") && (
                            <Link to="/products/pc-accessories" className="image-container category-tile">
                                <img src={middleImage} alt="Accessories — PC accessories" className="home-image" width="960" height="1280" loading="lazy" decoding="async" />
                            </Link>
                        )}
                        {hasCategory("Mini PCs") && (
                            <Link to="/products/mini-pcs" className="image-container category-tile">
                                <img src={rightImage} alt="Home &amp; gaming — mini PCs" className="home-image" width="960" height="1280" loading="lazy" decoding="async" />
                            </Link>
                        )}
                    </div>
                </div>

                {/* Featured Products Carousel */}
                <FeaturedCarousel showAllPath="/products/all" />

                {/* Customer reviews — renders an honest "be the first"
                    CTA until real reviews are added in src/data/reviews.js */}
                <Reviews />

                {/* PC repairs banner — same <picture> pattern: one graphic per
                    screen size, dimensions reserved so the page never jumps. */}
                <Link to="/bookings" className="hybrid-banner hybrid-banner--repairs">
                    <picture>
                        <source media="(max-width: 768px)" srcSet={paletteMobileImage} />
                        <img
                            src={paletteImage}
                            alt="Repairs &amp; diagnostics — PC giving you trouble? Drop it off or book a courier"
                            className="hybrid-banner-image"
                            width="2048"
                            height="600"
                            loading="lazy"
                            decoding="async"
                        />
                    </picture>
                </Link>
            </main>
            <Footer />
        </>
    );
};

export default Home;
