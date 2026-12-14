// src/data/categories.js
// The one list of product categories shown around the site.
//
// The header dropdown and the home-page tiles both read this list, and both
// hide a category while it has no products in the catalogue (products.js).
// As soon as Product Lister adds a product to that category it appears again
// — nothing has to be switched on by hand.
import products from "./products";
import { isListed } from "../utils/productStatus";

const categories = [
    { title: "Desktop PCs", path: "/products/desktop-pcs" },
    { title: "Laptops", path: "/products/laptops" },
    { title: "Mini PCs", path: "/products/mini-pcs" },
    { title: "Monitors", path: "/products/monitors" },
    { title: "Gaming PCs", path: "/products/gaming-pcs" },
    { title: "PC Accessories", path: "/products/pc-accessories" },
    { title: "Vehicle Tech", path: "/products/vehicle-tech" },
    { title: "Security Tech", path: "/products/diy-security" },
    { title: "Visual Tech", path: "/products/visual-tech" },
    { title: "Lighting Tech", path: "/products/lighting-tech" },
    { title: "Lifestyle Tech", path: "/products/lifestyle-tech" },
    { title: "Mobile Tech", path: "/products/mobile-tech" },
    { title: "Audio Tech", path: "/products/audio-tech" },
    { title: "Creator Tech", path: "/products/creator-tech" },
    { title: "Pet Tech", path: "/products/pet-tech" },
    { title: "Home Tech", path: "/products/home-tech" },
];

// Does this category currently have at least one product people can see?
// (Drafted products don't count — the category hides until one is live.)
export const categoryHasProducts = (title) =>
    products.some(
        (product) => product.category === title && isListed(product)
    );

// Only the categories worth showing right now.
export const visibleCategories = categories.filter((category) =>
    categoryHasProducts(category.title)
);

export default categories;
