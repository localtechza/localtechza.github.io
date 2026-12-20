import React from "react";
import reviews from "../data/reviews";
import "../styles/TrustReviews.css";

const FACEBOOK_REVIEWS_URL =
    "https://www.facebook.com/localtechzacomputers/reviews";

// "★★★★★" for a rating out of 5 — accessible via aria-label on the wrapper.
const Stars = ({ rating }) => (
    <span className="review-stars" aria-label={`${rating} out of 5 stars`}>
        {"★".repeat(rating)}
        <span className="review-stars-empty">{"★".repeat(5 - rating)}</span>
    </span>
);

const formatMonth = (iso) => {
    const d = new Date(`${iso}T00:00:00`);
    return Number.isNaN(d.getTime())
        ? ""
        : d.toLocaleDateString("en-ZA", { month: "short", year: "numeric" });
};

// Customer reviews for the home page. Renders nothing but the heading and
// an honest call-to-action while the list is empty — see src/data/reviews.js
// for how to add real reviews.
const Reviews = () => (
    <section className="reviews-section" aria-label="Customer reviews">
        <h2>What Our Customers Say</h2>

        {reviews.length > 0 && (
            <div className="reviews-grid">
                {reviews.map((r) => (
                    <article className="review-card" key={`${r.name}-${r.date}`}>
                        <div className="review-card-head">
                            <Stars rating={Math.min(5, Math.max(1, r.rating))} />
                            {r.date && (
                                <time dateTime={r.date}>{formatMonth(r.date)}</time>
                            )}
                        </div>
                        <p className="review-text">“{r.text}”</p>
                        <p className="review-name">{r.name}</p>
                    </article>
                ))}
            </div>
        )}

        <div className="reviews-cta">
            {reviews.length === 0 && (
                <p>
                    We&apos;re a new online store — if you&apos;ve bought from us,
                    be the first to tell others about your experience.
                </p>
            )}
            <a
                href={FACEBOOK_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="reviews-cta-button"
            >
                {reviews.length === 0
                    ? "Be the first to review us on Facebook"
                    : "Leave a review on Facebook"}
            </a>
        </div>
    </section>
);

export default Reviews;
