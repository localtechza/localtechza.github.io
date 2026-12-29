// src/config.js
// Central configuration for the LocalTech website.

// Render backend for LocalTech (deployed from github.com/localtechza/backend)
export const BACKEND_URL = "https://localtech-backend.onrender.com";

// LocalTech's live domain (GitHub Pages + Resend + Stitch all use this).
export const SITE_DOMAIN = "https://localtechza.co.za";

// Card payments (Stitch Express) are live. EFT remains available alongside
// cards. The backend is in live mode (STITCH_MODE=live on Render); the old
// Paystack code is parked but no longer used.
export const CARD_PAYMENTS_ENABLED = true;
export const CARD_PROVIDER = "stitch";

// Firebase Realtime Database (free Spark plan) used only as a tiny
// "someone is on the site" channel for the ESP32 wall light. Visitors'
// browsers add a pulse; the ESP32 polls for new pulses. Never sleeps,
// costs nothing, and is completely separate from the Render backend.
export const PULSE_URL = "https://localtech-pulse-default-rtdb.europe-west1.firebasedatabase.app";

// Google Analytics is live. The id lives here and in public/index.html;
// both must match. GA only measures visitors, it does not affect whether
// Google finds the site. GA does not affect search visibility.
export const GA_ID = "G-097864T5DY";
