/**
 * Dynamic Application Server for Cloud Deployment (Heroku / AWS)
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const startTime = Date.now();
let requestCount = 0;

app.use(cors());
app.use(express.json());

// Request tracking middleware
app.use((req, res, next) => {
  requestCount++;
  next();
});

// 1. Health check endpoint (Used by AWS Elastic Load Balancer / Heroku router)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    uptime_seconds: Math.floor((Date.now() - startTime) / 1000),
    platform: process.env.DYNO ? 'Heroku Dyno' : (process.env.AWS_REGION ? 'AWS Cloud' : 'Local Node Server'),
    environment: process.env.NODE_ENV || 'production',
    timestamp: new Date().toISOString()
  });
});

// 2. Dynamic Time & Geo endpoint
app.get('/api/time', (req, res) => {
  res.status(200).json({
    utc_time: new Date().toUTCString(),
    iso_timestamp: new Date().toISOString(),
    epoch_ms: Date.now(),
    timezone: 'UTC',
    server_process_pid: process.pid
  });
});

// 3. Dynamic Server Statistics
app.get('/api/stats', (req, res) => {
  const memory = process.memoryUsage();
  res.status(200).json({
    total_requests_served: requestCount,
    node_version: process.version,
    memory_usage_mb: {
      rss: Math.round(memory.rss / 1024 / 1024 * 100) / 100,
      heapTotal: Math.round(memory.heapTotal / 1024 / 1024 * 100) / 100,
      heapUsed: Math.round(memory.heapUsed / 1024 / 1024 * 100) / 100
    },
    platform: process.platform,
    arch: process.arch
  });
});

// Root welcome HTML response
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Dynamic Cloud Backend | Heroku & AWS</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body class="bg-light p-4">
      <div class="container py-5">
        <div class="card p-5 shadow-sm border-0">
          <h1 class="text-success fw-bold">Dynamic Cloud Web Service is Running!</h1>
          <p class="lead text-muted">Deployed by Kavya Agarwal on Heroku / AWS.</p>
          <hr>
          <h6>Available Dynamic API Endpoints:</h6>
          <ul>
            <li><a href="/api/health">/api/health</a> - Health check for load balancers</li>
            <li><a href="/api/time">/api/time</a> - Live UTC timestamp</li>
            <li><a href="/api/stats">/api/stats</a> - Dynamic memory & process metrics</li>
          </ul>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Dynamic Cloud Web Service running on port ${PORT}`);
});
