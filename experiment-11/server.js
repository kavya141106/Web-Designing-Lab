/**
 * Experiment 11: Performance Optimized HTTP Server
 * Implements HTTP Cache-Control, ETag, and Gzip Compression
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

const express = require('express');
const compression = require('compression');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Enable Gzip/Brotli compression for all textual assets
app.use(compression());

// Static serving with Cache-Control headers
// Static assets (CSS, JS, Images): Cached for 1 year (immutable)
// HTML: Network-first / must-revalidate
app.use(express.static(path.join(__dirname), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    } else if (filePath.match(/\.(css|js|png|jpg|jpeg|gif|ico|svg|woff2)$/)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('X-Content-Type-Options', 'nosniff');
    }
  }
}));

app.listen(PORT, () => {
  console.log(`Optimization Demo Server running at http://localhost:${PORT}`);
});
