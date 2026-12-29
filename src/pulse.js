// src/pulse.js
// Visit pulse for the ESP32 wall light.
//
// When anyone opens the site (signed in or not), their browser adds one
// tiny "pulse" to the Firebase Realtime Database. The ESP32 on the wall
// polls that database and flashes + fades the LED for each new pulse.
//
// - No login, no cookies, no personal info: just a timestamp.
// - One pulse per browser per 30 minutes, so one person clicking through
//   ten product pages doesn't strobe the room.
// - Fire-and-forget: if it ever fails, nothing on the page is affected.

import { PULSE_URL } from "./config";

const DEDUPE_KEY = "lt_pulse_at";
const DEDUPE_MS = 30 * 60 * 1000; // 30 minutes

export function sendVisitPulse() {
    try {
        const last = Number(localStorage.getItem(DEDUPE_KEY) || 0);
        if (Date.now() - last < DEDUPE_MS) return;
        localStorage.setItem(DEDUPE_KEY, String(Date.now()));

        fetch(`${PULSE_URL}/pulses.json`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ t: Date.now() }),
            keepalive: true,
        }).catch(() => {
            /* offline or blocked — never break the page */
        });
    } catch {
        /* localStorage unavailable — never break the page */
    }
}
