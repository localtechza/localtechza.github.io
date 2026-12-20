// Customer reviews shown on the home page.
//
// HOW TO ADD A REAL REVIEW: paste an object into the array below, e.g.
//
//   {
//       name: "Sipho M.",
//       rating: 5,                                  // 1-5
//       text: "Bought a refurbished Dell — worked perfectly...",
//       date: "2026-01-15",                          // shown as Jan 2026
//   },
//
// Only add reviews customers have actually given you (Facebook, Google,
// WhatsApp, in person). Fake reviews violate Google's policies and POPIA
// rules on testimonials — never invent them.
//
// While the array is empty the home page shows an honest "be the first"
// call-to-action instead. Once reviews exist, add their aggregate rating
// to the JSON-LD block in public/index.html too (Google uses it for
// seller ratings).
const reviews = [];

export default reviews;
