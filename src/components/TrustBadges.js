import React from "react";
import "../styles/TrustReviews.css";

// Trust strip for the home page. Every claim here must stay true — these
// are the signals Google (and customers) use to check the store is real.
// Keep them in sync with About / Terms / Returns if a policy changes.
const badges = [
    {
        icon: (
            // shield-check
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" />
                <path d="M8.5 12l2.5 2.5 4.5-4.5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "12-Month Warranty",
        text: "On refurbished PCs — stated on every listing",
    },
    {
        icon: (
            // truck
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1 6h13v9H1zM14 9h4l3 3v3h-7z" />
                <circle cx="6" cy="17.5" r="2" />
                <circle cx="17.5" cy="17.5" r="2" />
            </svg>
        ),
        title: "Free Courier Delivery",
        text: "On orders over R1500, anywhere in SA",
    },
    {
        icon: (
            // wrench
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.7 6.3l-3.4-3.4a6 6 0 00-7.6 7.6L3 18.2 5.8 21l7.7-7.7a6 6 0 007.6-7.6l-3.4 3.4-2.1-.7-.7-2.1z" />
            </svg>
        ),
        title: "Tested Before Dispatch",
        text: "Every refurbished unit is checked by us",
    },
    {
        icon: (
            // lock
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 10h12v11H6z" />
                <path d="M8.5 10V7a3.5 3.5 0 017 0v3" fill="none" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        title: "Secure Checkout",
        text: "Card payments via Stitch, or pay by EFT",
    },
    {
        icon: (
            // map pin
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
            </svg>
        ),
        title: "Real Local Workshop",
        text: "44 Kundalila Road, Waterfall, KZN",
    },
    {
        icon: (
            // clipboard-check
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h14v17H5z" />
                <path d="M9 4V2.8h6V4" fill="none" strokeWidth="2" />
                <path d="M8.5 12.5l2.5 2.5 4.5-5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        title: "Honest Grading",
        text: "Full specs and condition on every product",
    },
];

const TrustBadges = () => (
    <section className="trust-badges" aria-label="Why buy from LocalTech">
        {badges.map((b) => (
            <div className="trust-badge" key={b.title}>
                <span className="trust-badge-icon">{b.icon}</span>
                <span className="trust-badge-copy">
                    <strong>{b.title}</strong>
                    <span>{b.text}</span>
                </span>
            </div>
        ))}
    </section>
);

export default TrustBadges;
