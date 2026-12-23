import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { isDraft, isOutOfStock } from '../../utils/productStatus';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    // Drafted products are hidden from the site entirely (set in Product Lister)
    if (isDraft(product)) return null;

    const outOfStock = isOutOfStock(product);
    const productImage = product.images && Object.values(product.images).length > 0
        ? Object.values(product.images)[0]
        : 'default-image.jpg';

    let priceDisplay = "Price not available";
    let priceValue = null;

    if (product.prices) {
        const priceValues = Object.values(product.prices);
        const minPrice = Math.min(...priceValues);
        const maxPrice = Math.max(...priceValues);
        priceValue = minPrice;
        priceDisplay = minPrice === maxPrice
            ? `R${minPrice.toFixed(2)}`
            : `R${minPrice.toFixed(2)} - R${maxPrice.toFixed(2)}`;
    } else if (product.price !== undefined) {
        priceValue = product.price;
        priceDisplay = `R${product.price.toFixed(2)}`;
    }

    const optionValue = (name) =>
        product.options?.find(option => option.name === name)?.values?.[0] || "";

    const handleAddToCart = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!priceValue || priceValue <= 0) {
            return;
        }

        addToCart({
            id: product.id,
            handle: product.handle,
            title: product.title,
            image: productImage,
            price: priceValue,
            color: optionValue("Color"),
            size: optionValue("Size"),
            quantity: 1,
        });

        setAdded(true);
        window.setTimeout(() => setAdded(false), 1500);
    };

    return (
        <div className={`product-card${outOfStock ? " is-out-of-stock" : ""}`}>
            <Link className="product-card-link" to={product.handle ? `/products/${product.handle}` : '#'}>
                <div className="product-card-media">
                    {/* loading="lazy": grids (Shop All, categories) render every
                        card's LINK immediately for crawlers, but the browser
                        only fetches images near the viewport — so a 161-card
                        page stays fast without hiding products from Google. */}
                    <img
                        src={productImage}
                        alt={product.title || 'Product image'}
                        loading="lazy"
                        decoding="async"
                    />
                    {outOfStock && <span className="product-card-badge">Out of stock</span>}
                </div>
                <div className="product-card-info">
                    <p className="product-card-price">{priceDisplay}</p>
                    <h3 className="product-card-title">{product.title || 'No title available'}</h3>
                </div>
            </Link>
            <button
                type="button"
                className="product-card-add"
                onClick={handleAddToCart}
                disabled={outOfStock}
            >
                {/* Product name rides along visually-hidden so screen readers
                    know which card this is, and the visible label stays in
                    sync with the accessible name. */}
                {outOfStock ? 'Out of stock' : (added ? 'Added ✓' : 'Add to Cart')}
                <span className="sr-only">{` — ${product.title || 'product'}`}</span>
            </button>
        </div>
    );
};

export default ProductCard;
