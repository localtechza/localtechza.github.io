import { BACKEND_URL } from "../config";

// Flat fee used whenever the live rate cannot be obtained: no API key,
// courier API down, timeout, or the customer has not typed a postal code
// yet. Must match COURIER_FEE in backend/server.js.
export const COURIER_FALLBACK = 219;
export const FREE_SHIPPING_MIN = 1500;

// Estimated REAL weight in kg per category, used to work out the parcel
// before The Courier Guy prices it. The API charges on the greater of
// actual and volumetric weight, so the box size below matters as much as
// these numbers. Unknown categories fall back to DEFAULT_WEIGHT_KG.
const REAL_WEIGHT_KG = {
    "Desktop PCs": 8,
    Monitors: 4.5,
    Laptops: 2.5,
    "Mini PCs": 1.5,
    "Vehicle Tech": 2,
    "Visual Tech": 2,
    "Lifestyle Tech": 1.5,
    "Security Tech": 1,
    "Creator Tech": 1.5,
    "PC Accessories": 0.3,
    "Mobile Tech": 0.2,
    "Lighting Tech": 0.5,
    "Audio Tech": 0.3,
};

const DEFAULT_WEIGHT_KG = 1;

// Box chosen by total cart weight. These match the four parcel sizes the
// rate table was quoted against, so a cart prices consistently with them.
function boxFor(weightKg) {
    if (weightKg <= 3) return { lengthCm: 30, widthCm: 20, heightCm: 15 };
    if (weightKg <= 6) return { lengthCm: 40, widthCm: 30, heightCm: 20 };
    if (weightKg <= 15) return { lengthCm: 50, widthCm: 40, heightCm: 30 };
    return { lengthCm: 60, widthCm: 50, heightCm: 35 };
}

// Works out what the cart would weigh and measure as one parcel.
// Booking carts never get priced, so they are reported as null.
export function estimateCartParcel(cart, products) {
    if (!Array.isArray(cart) || cart.length === 0) return null;
    if (cart.some((item) => item && item.booking)) return null;

    let weightKg = 0;
    for (const item of cart) {
        if (!item) continue;
        const product = products.find(
            (p) => p.id === item.id || (item.handle && p.handle === item.handle)
        );
        const category = product ? product.category : null;
        const unitWeight =
            (category && REAL_WEIGHT_KG[category]) || DEFAULT_WEIGHT_KG;
        weightKg += unitWeight * (item.quantity || 1);
    }

    if (weightKg <= 0) weightKg = DEFAULT_WEIGHT_KG;

    return { weightKg: Math.round(weightKg * 100) / 100, ...boxFor(weightKg) };
}

export const isPostalCode = (value) => /^\d{4}$/.test(String(value || "").trim());

// Asks the backend for a live courier rate. Resolves to null rather than
// throwing, so a courier outage can never break checkout.
export async function fetchShippingRate({ postalCode, street, suburb, city, parcel }) {
    if (!isPostalCode(postalCode) || !parcel) return null;

    try {
        const res = await fetch(`${BACKEND_URL}/api/shipping-rate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                postalCode: String(postalCode).trim(),
                street: street || "",
                suburb: suburb || "",
                city: city || "",
                weightKg: parcel.weightKg,
                lengthCm: parcel.lengthCm,
                widthCm: parcel.widthCm,
                heightCm: parcel.heightCm,
            }),
        });
        if (!res.ok) return null;
        const data = await res.json();
        if (typeof data.rate !== "number") return null;
        return data;
    } catch (err) {
        return null;
    }
}
