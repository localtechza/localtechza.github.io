import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import products from '../../data/products';
import './ProductDetails.css';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { recordView } from '../../utils/viewed';
import { productStatus } from '../../utils/productStatus';

// Descriptions are written with blank lines between paragraphs and "- " in
// front of feature lines. Older/raw imports can arrive as one long block, so
// tidy those into the same shape before rendering.
const BULLET_PREFIX = /^\s*(?:[-•*]|\d+[.)])\s+/;
const FEATURE_START = /^(?:supports|features|automatically|compatible|includes|delivers|provides|offers|ensures|allows|works with|designed to|helps|equipped with|boasts|comes with|uses|built with|connects|operates|reduces|protects|boosts|eliminates)\b/i;
const PARAGRAPH_BREAK = /^(?:users have praised|customers have|many users|don[’']t let|order your|get yours|say goodbye)\b/i;
const DESIGN_BREAK = /^the\b.{0,90}\bis designed\b/i;

function formatPlainDescription(description) {
    const value = String(description || "").replace(/\r\n/g, "\n").trim();
    if (!value || /\n/.test(value)) return value;
    // Never reformat a proper spec sheet — those line breaks are intentional.
    if (/SPECIFICATIONS|CONDITION\/GRADE|WARRANTY|BOX CONTENTS|WHAT'S IN THE BOX/i.test(value)) return value;
    if (value.length < 300) return value;

    const sentences = value
        .replace(/\s+/g, " ")
        // Raw supplier copy often runs feature sentences together without a
        // full stop (e.g. "...streaming Features 2dBi antennas...").
        .replace(/([a-z,;:])\s+(?=(?:Supports|Features|Automatically|Compatible|Users have praised|Don[’']t let|Upgrade your|Experience the)\b)/g,
            "$1. ")
        .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
        .map(sentence => sentence.trim())
        .filter(Boolean);
    if (sentences.filter(sentence => FEATURE_START.test(sentence)).length < 2) return value;

    const parts = [];
    let paragraph = [];
    let bullets = [];
    const flushParagraph = () => {
        if (paragraph.length) parts.push(paragraph.join(" "));
        paragraph = [];
    };
    const flushBullets = () => {
        if (bullets.length) parts.push(bullets.join("\n"));
        bullets = [];
    };

    sentences.forEach((sentence, index) => {
        if (FEATURE_START.test(sentence)) {
            flushParagraph();
            bullets.push(`- ${sentence}`);
            return;
        }
        flushBullets();
        if (index === 0 || PARAGRAPH_BREAK.test(sentence) || DESIGN_BREAK.test(sentence)) {
            flushParagraph();
        }
        paragraph.push(sentence);
    });
    flushParagraph();
    flushBullets();
    return parts.join("\n\n");
}

function renderDescription(description) {
    const text = formatPlainDescription(description);
    if (!text) return null;
    const nodes = [];
    let key = 0;

    text.split(/\n\s*\n/).forEach(block => {
        const lines = block.split("\n").map(line => line.trim()).filter(Boolean);
        if (!lines.length) return;

        const flushParagraph = linesToRender => {
            if (linesToRender.length) {
                nodes.push(<p key={`p${key++}`}>{linesToRender.join('\n')}</p>);
            }
        };
        const flushBullets = linesToRender => {
            if (linesToRender.length) {
                nodes.push(
                    <ul className="product-description-list" key={`u${key++}`}>
                        {linesToRender.map((line, i) => <li key={i}>{line}</li>)}
                    </ul>
                );
            }
        };

        let paragraph = [];
        let bullets = [];
        lines.forEach(line => {
            if (BULLET_PREFIX.test(line)) {
                flushParagraph(paragraph);
                paragraph = [];
                bullets.push(line.replace(BULLET_PREFIX, ''));
            } else {
                flushBullets(bullets);
                bullets = [];
                paragraph.push(line);
            }
        });
        flushParagraph(paragraph);
        flushBullets(bullets);
    });

    return nodes;
}

const ProductDetails = () => {
    const { handle } = useParams();
    const navigate = useNavigate();
    const product = products.find(p => p.handle === handle);

    // "live" = for sale, "out" = listed but not buyable, "draft" = hidden
    const status = productStatus(product);
    const outOfStock = status === "out";
    const drafted = status === "draft";

    const [selectedColor, setSelectedColor] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [basePrice, setBasePrice] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState("");
    const [selectedImage, setSelectedImage] = useState('');

    const { addToCart } = useCart();
    const { token } = useAuth();

    // Remember this product for the customer's "Recently viewed" list
    // (always saved in this browser; mirrored to their account when signed in)
    useEffect(() => {
        if (product) recordView(product, token);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [product?.handle]);

    useEffect(() => {
        if (product) {
            const options = product.options || [];
            if (!selectedColor && options.some(opt => opt.name === "Color")) {
                setSelectedColor(options.find(opt => opt.name === "Color")?.values[0]);
            }
            if (!selectedSize && options.some(opt => opt.name === "Size")) {
                setSelectedSize(options.find(opt => opt.name === "Size")?.values[0]);
            }
        }
    }, [product, selectedColor, selectedSize]);

    useEffect(() => {
        if (product) {
            const calculatedPrice = product?.prices?.[selectedSize] ?? product?.price ?? 0;
            setBasePrice(calculatedPrice);
        }
    }, [selectedSize, product]);

    // Get the color-variant image (controlled by the color selector).
    // Colour photos are keyed either by colour alone or by "<colour> Plain",
    // so both are tried before falling back.
    const firstImage = product.images ? Object.values(product.images)[0] : undefined;
    const colorVariantImage =
        product.images?.[`${selectedColor} Plain`] ||
        product.images?.[selectedColor] ||
        product.images?.["Midnight Sky Plain"] ||
        firstImage ||
        "default-image.jpg";

    // Main image: if user clicked a thumbnail, show that; otherwise show color variant
    const mainImage = selectedImage || colorVariantImage;

    // Reset to color variant when color/line art changes
    const handleColorChange = (e) => {
        setSelectedColor(e.target.value);
        setSelectedImage('');
    };

    const handleSizeChange = (e) => setSelectedSize(e.target.value);

    const handleQuantityChange = (e) => {
        const newQuantity = parseInt(e.target.value, 10);
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
        }
    };

    const incrementQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    const handleAddToCart = () => {
        const itemPrice = basePrice;

        if (outOfStock) {
            alert('This product is out of stock.');
            return false;
        }

        if (isNaN(itemPrice) || itemPrice <= 0) {
            alert('Price is not available or invalid.');
            return false;
        }

        const cartItem = {
            id: product.id,
            handle: product.handle,
            title: product.title,
            image: mainImage,
            price: itemPrice,
            color: selectedColor,
            size: selectedSize,
            quantity: quantity,
        };

        addToCart(cartItem, quantity);

        const itemMessage = `${quantity} ${product.title}(s) added to cart!`;
        setMessage(itemMessage);

        setTimeout(() => {
            setMessage("");
        }, 3000);

        return true;
    };

    const handleBuyNow = () => {
        if (handleAddToCart()) {
            navigate('/checkout');
        }
    };

    // Total price updates automatically whenever quantity or options change
    const totalPrice = (basePrice || product.price || 0) * quantity;

    const hasColorOption = product.options?.some(opt => opt.name === "Color");
    const hasSizeOption = product.options?.some(opt => opt.name === "Size");

    // Thumbnails: the extra photos (allImages) PLUS the default photo —
    // the one showing when the page opens. Without it, once a customer
    // clicked another thumbnail they could never get back to the first
    // image without refreshing. Duplicates are dropped, so a product that
    // already lists its first photo in allImages doesn't show it twice.
    const extraImages = product.allImages || [];
    const galleryImages = extraImages.length
        ? [colorVariantImage, ...extraImages].filter(
              (img, i, arr) => img && arr.indexOf(img) === i
          )
        : [];
    const hasGallery = galleryImages.length > 0;

    // Drafted products are hidden from the site — the link still resolves,
    // but it shows a plain "unavailable" page instead of the product.
    if (drafted) {
        return (
            <div className="product-details product-unavailable">
                <div className="product-unavailable-box">
                    <h1>{product.title}</h1>
                    <p>This product isn't available right now.</p>
                    <Link to="/products/all" className="buy-now">
                        Continue shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="product-details">
            <div className="product-images">
                {/* Main Image */}
                <div className="main-image-container">
                    <img
                        className="main-image"
                        src={mainImage}
                        alt={`${product?.title || "Product"}${selectedColor ? ` — ${selectedColor}` : ""}`}
                    />
                </div>

                {/* Thumbnail Gallery */}
                {hasGallery && (
                    <div className="thumbnail-gallery">
                        {galleryImages.map((img, index) => (
                            <img
                                key={index}
                                className={`thumbnail ${mainImage === img ? 'active' : ''}`}
                                src={img}
                                alt={`${product.title} view ${index + 1}`}
                                onClick={() => setSelectedImage(img)}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className="product-info">
                {/* Title and price stay at the top of the right-hand column */}
                <div className="product-summary">
                    <h1>{product.title}</h1>
                    <p className="product-price">
                        R{totalPrice.toFixed(2)}
                    </p>
                    {outOfStock && (
                        <p className="stock-notice">Out of stock</p>
                    )}
                </div>

                {/* Product options (when the product has any) */}
                <div className="product-options">
                    {/* Color Selection */}
                    {hasColorOption && (
                        <div className="product-option">
                            <label>Color:</label>
                            <select value={selectedColor} onChange={handleColorChange}>
                                {product.options.find(opt => opt.name === "Color")?.values.map(color => (
                                    <option key={color} value={color}>{color}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Size Selection */}
                    {hasSizeOption && (
                        <div className="product-option">
                            <label>Size:</label>
                            <select value={selectedSize} onChange={handleSizeChange}>
                                {product.options.find(opt => opt.name === "Size")?.values.map(size => (
                                    <option key={size} value={size}>{size}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </div>

                {/* Quantity + Add to Cart in their own section */}
                <div className="purchase-section">
                    <div className="quantity-selector">
                        {/* Symbols are aria-hidden so only the spoken labels
                            ("Decrease quantity") reach screen readers — the
                            visible "-" alone would trigger a name mismatch. */}
                        <button onClick={decrementQuantity} aria-label="Decrease quantity"><span aria-hidden="true">−</span></button>
                        <input type="number" min="1" value={quantity} onChange={handleQuantityChange} aria-label="Quantity" />
                        <button onClick={incrementQuantity} aria-label="Increase quantity"><span aria-hidden="true">+</span></button>
                    </div>
                    <button
                        className="add-to-cart"
                        onClick={handleAddToCart}
                        disabled={outOfStock}
                    >
                        {outOfStock ? 'Out of stock' : 'Add to Cart'}
                    </button>
                </div>

                {/* Buy Now goes straight to checkout with this item in the cart */}
                <button
                    className="buy-now"
                    onClick={handleBuyNow}
                    disabled={outOfStock}
                >
                    {outOfStock ? 'Out of stock' : 'Buy Now'}
                </button>

                {/* Trust promises right where the buy decision happens */}
                {/\b(refurbished|used|demo|pre-owned)\b/i.test(
                    `${product.title || ""} ${product.handle || ""}`
                ) && (
                    <p className="product-trust-note">
                        <strong>✓ Tested by us before it ships.</strong> Every refurbished
                        and used unit is checked and working before it leaves the workshop.
                    </p>
                )}
                <p className="product-shipping-note">
                    ✓ Free courier delivery on orders over R1500
                </p>

                {/* Description comes last — paragraphs and real bullets */}
                <div className="product-description">
                    {renderDescription(product.description)}
                </div>
            </div>

            {/* Message Display */}
            {message && <div className="cart-message">{message}</div>}
        </div>
    );
};

export default ProductDetails;
