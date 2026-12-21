import { useEffect } from "react";
import { productStatus } from "../utils/productStatus";

// Product structured data (JSON-LD) for Google.
//
// Why this exists: Merchant Center's automatic feed reads the product pages
// to learn price and stock status. Without this block, Google reported
// "Missing attribute: [availability]" on almost every product and only
// discovered a handful of the catalogue. Adding it lets Google see, per
// product: name, price in ZAR, in-stock / out-of-stock, condition and URL.
//
// Keep in sync with src/data/products.js — this component reads the same
// fields the product page renders, so they can never disagree.

const SITE = "https://localtechza.co.za";

// Condition from the product title. Only stated when we are sure — never
// guess, because a wrong itemCondition is a policy problem of its own.
const conditionFor = (title) => {
    const t = String(title || "").toUpperCase();
    if (t.includes("REFURBISHED") || t.includes("DEMO") || t.includes("OPEN BOX")) {
        return "https://schema.org/RefurbishedCondition";
    }
    if (/\bNEW\b/.test(t)) {
        return "https://schema.org/NewCondition";
    }
    return null; // title does not say — leave it out rather than invent it
};

const ProductJsonLd = ({ product }) => {
    useEffect(() => {
        if (!product || !product.handle) return;

        const status = productStatus(product);
        // Drafts are hidden from shoppers, so they are never for sale here.
        const inStock = status === "live";
        const url = `${SITE}/products/${product.handle}/`;
        const images = product.images
            ? Object.values(product.images).filter(Boolean)
            : [];

        const offer = {
            "@type": "Offer",
            url,
            priceCurrency: "ZAR",
            price: Number(product.price).toFixed(2),
            availability: inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            seller: {
                "@type": "Organization",
                name: "LocalTech",
                url: SITE,
            },
            // Where this product ships to. Merchant Center reads this as the
            // shipping attribute, and without it Google assigned a default
            // English-speaking market (United States) to 5 products, which
            // then failed with "Missing shipping info in some countries".
            // addressCountry ZA is the whole point: it declares South Africa
            // as the only destination, so the United States stops being
            // inferred.
            //
            // Timings are the member's real operation, not a guess:
            // handlingTime is same day, because a machine is tested and put
            // on the courier the day it arrives. transitTime is 2 to 3 days
            // with The Courier Guy. Supplier lead time is not in here on
            // purpose: it is stock availability, not shipping, and folding
            // it in would overstate how long the courier takes.
            shippingDetails: {
                "@type": "OfferShippingDetails",
                shippingRate: {
                    "@type": "MonetaryAmount",
                    value: "219",
                    currency: "ZAR",
                },
                shippingDestination: {
                    "@type": "DefinedRegion",
                    addressCountry: "ZA",
                },
                deliveryTime: {
                    "@type": "ShippingDeliveryTime",
                    handlingTime: {
                        "@type": "QuantitativeValue",
                        minValue: 0,
                        maxValue: 1,
                        unitCode: "DAY",
                    },
                    transitTime: {
                        "@type": "QuantitativeValue",
                        minValue: 2,
                        maxValue: 3,
                        unitCode: "DAY",
                    },
                },
                shippingLabel: "Free courier delivery on orders over R1500, anywhere in SA",
            },
        };

        const condition = conditionFor(product.title);
        if (condition) offer.itemCondition = condition;

        const data = {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.title,
            url,
            description: product.description || "",
            ...(images.length ? { image: images } : {}),
            offers: offer,
        };

        // Replace any previous tag (React strict mode runs effects twice).
        const existing = document.getElementById("localtech-product-jsonld");
        if (existing) existing.remove();

        const el = document.createElement("script");
        el.type = "application/ld+json";
        el.id = "localtech-product-jsonld";
        el.textContent = JSON.stringify(data);
        document.head.appendChild(el);

        return () => {
            el.remove();
        };
    }, [product]);

    return null;
};

export default ProductJsonLd;
