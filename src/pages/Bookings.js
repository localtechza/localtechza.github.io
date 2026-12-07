import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Bookings.css";
import Footer from "../components/Footer";
import { BACKEND_URL } from "../config";
import { useCart } from "../context/CartContext";
import { useBackendWake, wakeBackend, WAKE_MESSAGE } from "../utils/backendWake";
import { fetchShippingRate, isPostalCode } from "../utils/shippingRate";

// ================= courier pricing =================
// The courier charge is priced live for the collection address: one trip
// to us and one trip back, so the live one-way API rate is doubled.
// The flat R240 (2 trips at R120) is only used once a quote has actually
// been attempted and the API could not price the route — it is never
// shown before that. Any further repair work is quoted after we inspect
// the PC on arrival.
const COURIER_TRIP_PRICE = 120;
const COURIER_TOTAL = COURIER_TRIP_PRICE * 2; // R240.00 fallback

// A PC going in for service is priced as one desktop parcel: the same
// 50 x 40 x 30 box at 8kg the shop uses for a Desktop PC product.
const BOOKING_PARCEL = { weightKg: 8, lengthCm: 50, widthCm: 40, heightCm: 30 };

const Bookings = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    // Start waking the backend while the customer fills in the form.
    useBackendWake();

    const [formData, setFormData] = useState({
        service: "PC Repair & Diagnostics",
        date: "",
        name: "",
        email: "",
        phone: "",
        address: "",
        suburb: "",
        postalCode: "",
        notes: "",
    });

    // Live courier quote for the collection address: the one-way API rate,
    // doubled for the trip back. null until a valid postal code is typed.
    const [liveRate, setLiveRate] = useState(null);
    // True only once a quote has been requested and come back without a
    // live rate. That is the only situation the flat R240 may show.
    const [quoteAttempted, setQuoteAttempted] = useState(false);

    // "courier" = send it to us (charged) | "dropoff" = bring it in personally (free)
    const [deliveryMethod, setDeliveryMethod] = useState("courier");

    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [statusTone, setStatusTone] = useState("info"); // info | success | error

    // Saved customers get their details, including the postal code that
    // drives the courier rate, filled in for them — same as checkout.
    useEffect(() => {
        let stored = null;
        try {
            stored = JSON.parse(localStorage.getItem("userData"));
        } catch (err) {
            stored = null;
        }
        if (!stored) return;
        setFormData((prev) => ({
            ...prev,
            name: prev.name || stored.name || "",
            email: prev.email || stored.email || "",
            phone: prev.phone || stored.phone || "",
            address: prev.address || stored.address || "",
            suburb: prev.suburb || stored.suburb || "",
            postalCode: prev.postalCode || stored.postalCode || "",
        }));
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Ask the backend for the real one-way courier price whenever the
    // postal code or street changes. Debounced, and stale replies are
    // dropped, exactly like checkout. The previous result is cleared at
    // the start so the flat R240 fallback can never flash while a fresh
    // quote is on its way.
    const postalCode = String(formData.postalCode || "").trim();
    const street = String(formData.address || "").trim();

    useEffect(() => {
        if (!isPostalCode(postalCode)) {
            setLiveRate(null);
            setQuoteAttempted(false);
            return;
        }

        setLiveRate(null);
        setQuoteAttempted(false);

        let cancelled = false;
        const timer = setTimeout(async () => {
            const quote = await fetchShippingRate({
                postalCode,
                street,
                suburb: String(formData.suburb || "").trim(),
                city: String(formData.suburb || "").trim(),
                parcel: BOOKING_PARCEL,
            });
            if (cancelled) return;
            if (quote && typeof quote.rate === "number") {
                setLiveRate(quote);
                setQuoteAttempted(false);
            } else {
                setLiveRate(null);
                setQuoteAttempted(true);
            }
        }, 400);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [postalCode, street, formData.suburb]);

    // The charge: live API rate x 2 (collection + return). The flat R240
    // applies only after a quote was attempted and no live rate came
    // back. null means "no quote yet" — show the prompt, add nothing.
    const isLiveRate = !!(liveRate && liveRate.source === "live");
    const courierFee = isLiveRate
        ? liveRate.rate * 2
        : liveRate || quoteAttempted
            ? COURIER_TOTAL
            : null;

    // Open the calendar no matter where the client clicks in the date field
    // (not just the little calendar icon). Works on desktop and mobile.
    const openDatePicker = (e) => {
        const input = e.target;
        if (typeof input.showPicker === "function") {
            try {
                input.showPicker();
            } catch (err) {
                // Older browsers: falling back to the normal focus behaviour
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ============ COURIER: pay at checkout ============
        if (deliveryMethod === "courier") {
            // No quote yet (still fetching, or no postal code) — never
            // send a booking to checkout without a real courier fee.
            if (courierFee === null) {
                setStatusMessage("Please fill the address to get the courier fee.");
                setStatusTone("info");
                return;
            }

            // Put the service (with all the booking details) into the cart
            // and take the client straight to checkout to pay the courier charge.
            // The booking details travel with the cart item and appear on the
            // invoice email that goes to both the client and us. The price is
            // the live API rate x 2 (collection + return), or the flat R240
            // only if a quote was attempted and the API could not price it.
            addToCart({
                id: `service-${Date.now()}`,
                title: `PC Service Booking — ${formData.service} (courier collection & return)`,
                price: courierFee,
                quantity: 1,
                booking: {
                    service: formData.service,
                    date: formData.date,
                    phone: formData.phone,
                    address: formData.address,
                    suburb: formData.suburb,
                    postalCode: formData.postalCode,
                    notes: formData.notes,
                    delivery: "courier",
                },
            });

            navigate("/checkout", {
                state: {
                    fromBooking: true,
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    address: formData.address,
                    suburb: formData.suburb,
                    postalCode: formData.postalCode,
                },
            });
            return;
        }

        // ============ DROP-OFF: free, submit the booking as before ============
        wakeBackend(); // covers tabs left open long enough for the server to sleep again
        setLoading(true);
        setStatusMessage(WAKE_MESSAGE);
        setStatusTone("info");

        try {
            const response = await fetch(`${BACKEND_URL}/book-service`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, delivery: "dropoff" }),
            });

            const result = await response.json();

            if (response.ok) {
                setStatusMessage("Booking request sent! We've emailed you the details and will confirm your drop-off time soon. Check spam or junk if it doesn't arrive.");
                setStatusTone("success");
                setFormData({
                    service: "PC Repair & Diagnostics",
                    date: "",
                    name: "",
                    email: "",
                    phone: "",
                    address: "",
                    suburb: "",
                    postalCode: "",
                    notes: "",
                });
            } else {
                setStatusMessage("Failed to send booking request: " + result.error);
                setStatusTone("error");
            }
        } catch (error) {
            setStatusMessage("An error occurred: " + error.message);
            setStatusTone("error");
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bookings-container">
            <h1>Book Your PC In for Service</h1>
            <form onSubmit={handleSubmit}>
                <label>Choose a Service:</label>
                <select name="service" value={formData.service} onChange={handleChange}>
                    <option value="PC Repair & Diagnostics">PC Repair &amp; Diagnostics</option>
                    <option value="Virus & Malware Removal">Virus &amp; Malware Removal</option>
                    <option value="PC Upgrade">PC Upgrade (RAM, SSD, Graphics Card, etc.)</option>
                    <option value="Custom PC Build">Custom PC Build</option>
                    <option value="Data Transfer & Setup">Data Transfer &amp; Setup</option>
                    <option value="Other (Specify in Special Notes)">Other (Specify in Special Notes)</option>
                </select>

                <label>Select a Date:</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    onClick={openDatePicker}
                    onFocus={openDatePicker}
                    required
                />

                <label>Your Name:</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />

                <label>Email:</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />

                <label>Phone:</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />

                {/* ============ Delivery choice ============ */}
                <label>How would you like to get your PC to us?</label>
                <div className="delivery-options">
                    <label
                        className={`delivery-option${deliveryMethod === "courier" ? " active" : ""}`}
                    >
                        <input
                            type="radio"
                            name="deliveryMethod"
                            value="courier"
                            checked={deliveryMethod === "courier"}
                            onChange={() => setDeliveryMethod("courier")}
                        />
                        <span className="option-text">
                            <span className="option-title">Send it to us by courier</span>
                            <span className="option-detail">We collect your PC and deliver it back — 2 trips</span>
                        </span>
                        <span className="option-price">
                            {courierFee != null ? `R${courierFee.toFixed(2)}` : "fill address"}
                        </span>
                    </label>

                    <label
                        className={`delivery-option${deliveryMethod === "dropoff" ? " active" : ""}`}
                    >
                        <input
                            type="radio"
                            name="deliveryMethod"
                            value="dropoff"
                            checked={deliveryMethod === "dropoff"}
                            onChange={() => setDeliveryMethod("dropoff")}
                        />
                        <span className="option-text">
                            <span className="option-title">Drop it off personally</span>
                            <span className="option-detail">For local clients — bring it to our workshop</span>
                        </span>
                        <span className="option-price">Free</span>
                    </label>
                </div>

                {/* ============ What the charge is, and what for ============ */}
                <div className="booking-price-summary">
                    {deliveryMethod === "courier" ? (
                        <>
                            {courierFee != null ? (
                                <h3>Charge: R{courierFee.toFixed(2)}</h3>
                            ) : (
                                <h3>Please fill the address to get the courier fee.</h3>
                            )}
                            <p>
                                <strong>What it's for:</strong> Courier collection and return — 2 trips
                                {isLiveRate ? (
                                    <> at R{liveRate.rate.toFixed(2)} each, priced live for postal code {postalCode}</>
                                ) : courierFee != null ? (
                                    <> at R{COURIER_TRIP_PRICE.toFixed(2)} each</>
                                ) : null}
                                . We collect your PC from you, carry
                                out the service, and deliver it back to your door.
                            </p>
                            <p>
                                <strong>Good to know:</strong> We inspect your PC on arrival and will quote
                                you for any parts or extra repair work <em>before</em> we do it — you approve
                                any further charges separately.
                            </p>
                            <p>You'll continue to checkout now to pay this charge securely.</p>
                        </>
                    ) : (
                        <>
                            <h3>Charge: Free</h3>
                            <p>
                                <strong>What it's for:</strong> Nothing — local clients can drop their PC
                                off at our workshop in person at no cost.
                            </p>
                            <p>
                                Any parts or repair work will be quoted after we inspect your PC.
                            </p>
                        </>
                    )}
                </div>

                <label>
                    {deliveryMethod === "courier"
                        ? "Collection Address (street, where we should collect the PC):"
                        : "Drop-off Address (street, or let us know where and when to expect you):"}
                </label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} required />

                <label>Town / suburb (optional):</label>
                <input type="text" name="suburb" value={formData.suburb} onChange={handleChange} />

                <label>Postal code (4 digits):</label>
                <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="e.g. 3610"
                    inputMode="numeric"
                    maxLength={4}
                    autoComplete="postal-code"
                    required={deliveryMethod === "courier"}
                />
                {deliveryMethod === "courier" && (
                    <p className="booking-postal-hint">
                        The postal code sets the live courier price for both trips.
                    </p>
                )}

                <label>Tell us about the problem:</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="e.g. PC won't start, blue screen, slow, upgrade wanted..."></textarea>

                <button
                    type="submit"
                    disabled={loading || (deliveryMethod === "courier" && courierFee === null)}
                >
                    {loading
                        ? "Submitting…"
                        : deliveryMethod === "courier"
                            ? courierFee != null
                                ? `Continue to Checkout — Pay R${courierFee.toFixed(2)}`
                                : "Continue to Checkout"
                            : "Submit Booking (No Charge)"}
                </button>
                {statusMessage && (
                    <p className={statusTone === "error" ? "status-message" : statusTone === "success" ? "status-success" : "status-info"}>
                        {statusMessage}
                    </p>
                )}
            </form>
            <Footer />
        </div>

    );
};

export default Bookings;
