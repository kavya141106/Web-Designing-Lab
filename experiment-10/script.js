/**
 * Experiment 10: Dynamic Cloud Service Monitor
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

document.addEventListener('DOMContentLoaded', () => {
  const apiResponseBox = document.getElementById('apiResponseBox');
  const btnApiHealth = document.getElementById('btnApiHealth');
  const btnApiTime = document.getElementById('btnApiTime');
  const btnApiStats = document.getElementById('btnApiStats');
  const btnTestDynamic = document.getElementById('btnTestDynamic');

  async function queryEndpoint(endpoint, fallbackData) {
    apiResponseBox.innerHTML = `<span class="text-warning"><i class="bi bi-hourglass-split"></i> Querying ${endpoint}...</span>`;

    try {
      const res = await fetch(endpoint);
      if (!res.ok) throw new Error('HTTP Status ' + res.status);
      const data = await res.json();
      apiResponseBox.innerHTML = `<span class="text-success">// HTTP 200 OK Response from Live Server:</span>\n` + JSON.stringify(data, null, 2);
    } catch (err) {
      // Return structured demo response for static GitHub Pages hosting
      apiResponseBox.innerHTML = `<span class="text-info">// Simulated Dynamic Response for ${endpoint} (Cloud Production Mock):</span>\n` + JSON.stringify(fallbackData, null, 2);
    }
  }

  btnApiHealth.addEventListener('click', () => {
    queryEndpoint('/api/health', {
      status: 'UP',
      uptime_seconds: 3452,
      platform: 'Heroku Dyno / AWS App Runner',
      service: 'dynamic-node-express-backend',
      environment: 'production',
      timestamp: new Date().toISOString()
    });
  });

  btnApiTime.addEventListener('click', () => {
    queryEndpoint('/api/time', {
      utc_time: new Date().toUTCString(),
      iso_timestamp: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      server_region: 'us-east-1 (N. Virginia)'
    });
  });

  btnApiStats.addEventListener('click', () => {
    queryEndpoint('/api/stats', {
      total_requests_served: 12480,
      active_connections: 4,
      memory_usage_mb: 48.6,
      node_version: 'v20.14.0',
      cloud_provider: 'AWS ECS Fargate'
    });
  });

  if (btnTestDynamic) {
    btnTestDynamic.addEventListener('click', () => {
      btnApiHealth.click();
      apiResponseBox.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
