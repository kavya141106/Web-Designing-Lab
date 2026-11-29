/**
 * Experiment 11: Web Optimization Script (Unminified)
 * Implements IntersectionObserver Lazy Loading, Performance Timing, & Service Worker
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then((registration) => {
        console.log('[SW] Service Worker registered with scope:', registration.scope);
        const swStatus = document.getElementById('swStatus');
        if (swStatus) {
          swStatus.innerHTML = '<span class="badge bg-success"><i class="bi bi-check-circle me-1"></i>Active (Cache-First)</span>';
        }
      })
      .catch((err) => {
        console.warn('[SW] Registration failed:', err);
      });
  }

  // 2. IntersectionObserver for Progressive Lazy Loading
  const lazyImages = document.querySelectorAll('img.lazy-img');
  let loadedCount = 0;
  const lazyCounter = document.getElementById('lazyCounter');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const dataSrc = img.getAttribute('data-src');

          if (dataSrc) {
            img.src = dataSrc;
            img.onload = () => {
              img.classList.add('loaded');
              loadedCount++;
              if (lazyCounter) lazyCounter.textContent = `${loadedCount} / ${lazyImages.length} Images Loaded`;
            };
          }

          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.1
    });

    lazyImages.forEach((img) => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    lazyImages.forEach((img) => {
      img.src = img.getAttribute('data-src');
      img.classList.add('loaded');
    });
  }

  // 3. Navigation Timing API Performance Measurement
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfEntries = performance.getEntriesByType('navigation');
      if (perfEntries.length > 0) {
        const navTiming = perfEntries[0];
        const pageLoadTime = Math.round(navTiming.loadEventEnd - navTiming.startTime);
        const domReadyTime = Math.round(navTiming.domContentLoadedEventEnd - navTiming.startTime);
        const dnsTime = Math.round(navTiming.domainLookupEnd - navTiming.domainLookupStart);

        const metricLoadTime = document.getElementById('metricLoadTime');
        const metricDomReady = document.getElementById('metricDomReady');
        const metricDns = document.getElementById('metricDns');

        if (metricLoadTime) metricLoadTime.textContent = `${pageLoadTime} ms`;
        if (metricDomReady) metricDomReady.textContent = `${domReadyTime} ms`;
        if (metricDns) metricDns.textContent = `${dnsTime} ms`;
      }
    }, 100);
  });

  // 4. Cache Clearing Utility
  const clearCacheBtn = document.getElementById('clearCacheBtn');
  if (clearCacheBtn) {
    clearCacheBtn.addEventListener('click', async () => {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
        alert('Service Worker Cache Storage Cleared Successfully!');
        location.reload();
      }
    });
  }
});
