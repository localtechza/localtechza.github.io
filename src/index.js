// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { CartProvider } from './context/CartContext'; // Import CartProvider
import { sendVisitPulse } from './pulse';

// Tell the ESP32 wall light that someone just opened the site.
// Once per browser per 30 minutes; fire-and-forget, never blocks the page.
sendVisitPulse();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <CartProvider> {/* Wrap App with CartProvider */}
            <App />
        </CartProvider>
    </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();