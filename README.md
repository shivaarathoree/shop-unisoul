# MyShop - Visual Inventory Companion 🏪

MyShop is a mobile-first, Progressive Web App (PWA) designed for small and medium Indian retail store owners (electrical shops, hardware stores, sanitary dealers, appliances) in Tier 2 and Tier 3 cities. It focus on store valuation, visual inventory cards, instant search, and simplified restocking controls.

## Key Features 🚀

- **Mobile-First Layout**: Centered smartphone chassis view on desktop, full-screen standalone layout on mobile device views.
- **Store Valuation Card**: Instantly calculates and displays *Store Value* (formatted in Indian lakhs format: e.g. `₹ 2,54,300` using full numbers), *Purchase Value*, *Potential Selling Value*, and *Expected Profit*.
- **PWA Capabilities**: Fully installable on Android, iOS (Safari), and Desktop. Configured with manifest metadata and service worker caching to work **100% offline**.
- **Multilingual Support**: Quick translation toggles between English and Hindi (`हिन्दी`) available from the onboarding and settings dashboard.
- **Simulated AI Camera Scan**: Snaps photos using the device camera (WebRTC or native mobile camera capture) or presets, triggering a saffron laser-scan simulation to auto-detect brands, categories, and suggest prices.
- **One-Tap Quick Restocking**: Quickly update low stock levels with a single `+10` tap.
- **WhatsApp-Speed Search**: Instant search with scrolling horizontal category filter chips.

## Technical Architecture 🛠️

- **Frontend**: HTML5, Vanilla CSS3 (custom HSL themes and animations), ES6 JavaScript.
- **Database Backend**: LocalStorage browser cache wrapper for instant database read/writes.
- **Offline Shell**: Service Worker (`sw.js`) and PWA descriptor (`manifest.json`) for asset caching.
- **Assets**: Clean, high-fidelity visual card assets.

## Installation 📱💻

1. Serve the project files using a static HTTP server:
   ```bash
   python -m http.server 8000
   ```
2. Open your browser and visit `http://localhost:8000`.
3. Install the app:
   - **On Desktop**: Click the screen-install icon in the right corner of Chrome/Edge address bar.
   - **On Android**: Tap the Chrome settings menu and select **Install App**.
   - **On iOS / iPhone**: Tap the Safari **Share** arrow, scroll down and select **Add to Home Screen**.
