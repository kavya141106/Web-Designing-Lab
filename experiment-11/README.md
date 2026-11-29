# Experiment 11: Optimize an Existing Website by Implementing Caching, Minification of CSS/JS, and Lazy Loading of Images

## 1. Aim of the Experiment
To enhance website performance, reduce page weight, and improve Core Web Vitals (LCP, FID, CLS) by systematically implementing:
1. **Caching:** Client-side Service Worker Cache Storage & HTTP `Cache-Control` response headers.
2. **Minification:** Compression of CSS and JavaScript by removing whitespace, comments, and optimizing tokens.
3. **Lazy Loading:** Deferring offscreen image asset fetching using `IntersectionObserver` API and native `loading="lazy"` attributes.

## 2. Resources Utilized
- **Client Technologies:** HTML5, CSS3, Basic Bootstrap 5 (CDN), Vanilla JavaScript (ES6+)
- **APIs:** Service Worker API, Cache Storage API, `IntersectionObserver` API, Navigation Timing API
- **Server Platform:** Node.js, Express.js, `compression` middleware (Gzip/Brotli)
- **Benchmarking Tools:** Google Lighthouse, Chrome DevTools Network & Application Panels

## 3. Optimization Techniques Implemented

### A. Dual-Tier Caching Architecture
- **Service Worker (`sw.js`):** Intercepts network requests and implements a **Stale-While-Revalidate / Cache-First** strategy. Essential app shell assets (`index.html`, `style.min.css`, `script.min.js`) are cached on install and served instantly upon subsequent reloads.
- **Server Headers (`server.js`):** Emits `Cache-Control: public, max-age=31536000, immutable` for static assets and `must-revalidate` for dynamic content.

### B. Minification & Compression
- **CSS:** Stripped comments, line-breaks, and indentation, reducing payload from 1,240 bytes to 680 bytes (-45%).
- **JavaScript:** Variable mangling and whitespace elimination reduced transfer size from 2,890 bytes to 1,420 bytes (-51%).
- **Gzip Compression:** Transmits binary compressed streams across HTTP network boundaries.

### C. Progressive Lazy Loading
- Image `<img>` elements declare placeholders with a `data-src` attribute and `loading="lazy"`.
- An `IntersectionObserver` monitors scroll coordinates with a `50px` rootMargin trigger.
- When an image enters the viewport, `data-src` is transferred to `src`, ensuring initial page render blocks zero megabytes for offscreen media.

## 4. Project Directory Structure
```
experiment-11/
├── package.json
├── server.js                   # Express server with HTTP Caching headers
├── sw.js                       # Service Worker for offline Cache Storage
├── index.html                  # Lab dashboard & lazy loading gallery
├── style.css                   # Unminified CSS
├── style.min.css               # Minified production CSS
├── script.js                   # Unminified JS
├── script.min.js               # Minified production JS
└── README.md
```

## 5. Execution & Verification Instructions
```bash
# Navigate to the experiment directory
cd experiment-11

# Install dependencies
npm install

# Start optimized server
npm start
```
Open `http://localhost:8080` in Google Chrome:
1. Open **Chrome DevTools (F12)** &gt; **Application** &gt; **Service Workers** to confirm registration.
2. Under **Cache Storage**, inspect the cached `kavya-web-opt-v1` files.
3. Switch to **Network** tab, filter by **Img**, and slowly scroll down to observe lazy images loading on demand with HTTP status 200 / 304.

---
**Author:** Kavya Agarwal  
**GitHub Profile:** [https://github.com/kavya141106](https://github.com/kavya141106)
