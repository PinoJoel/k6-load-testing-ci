import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '5s', target: 5 },   // Ramp-up to 5 VUs
    { duration: '10s', target: 10 }, // Steady load at 10 VUs
    { duration: '5s', target: 0 }    // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests under 2s
    http_req_failed: ['rate<0.01'],    // Error rate < 1%
    checks: ['rate>0.99']              // > 99% assertions passing
  }
};

const BASE_URL = __ENV.BASE_URL || 'https://jsonplaceholder.typicode.com';

export default function () {
  const listRes = http.get(`${BASE_URL}/posts`);
  check(listRes, {
    'GET /posts status is 200': (r) => r.status === 200,
    'GET /posts body is non-empty': (r) => r.body && r.body.length > 100
  });

  const itemRes = http.get(`${BASE_URL}/posts/1`);
  check(itemRes, {
    'GET /posts/1 status is 200': (r) => r.status === 200,
    'GET /posts/1 contains expected id': (r) => r.json('id') === 1
  });

  sleep(0.5);
}

export function handleSummary(data) {
  const m = data.metrics;
  const reqs = m.http_reqs ? m.http_reqs.values.count : 0;
  const failRate = m.http_req_failed ? (m.http_req_failed.values.rate * 100).toFixed(2) : '0.00';
  const p95 = m.http_req_duration ? m.http_req_duration.values['p(95)'].toFixed(1) : '0';
  const avg = m.http_req_duration ? m.http_req_duration.values.avg.toFixed(1) : '0';

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>k6 Load Test Report</title>
<style>
  body{font-family:system-ui,sans-serif;background:#0f172a;color:#e2e8f0;padding:32px;margin:0}
  .wrap{max-width:860px;margin:0 auto}
  h1{color:#38bdf8;margin-bottom:4px}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:24px}
  .card{background:#1e293b;border:1px solid #334155;border-radius:10px;padding:16px}
  .val{font-size:26px;font-weight:700;color:#38bdf8}
  .lbl{font-size:12px;color:#94a3b8;margin-top:4px}
</style></head><body><div class="wrap">
  <h1>k6 Performance &amp; Load Test Summary</h1>
  <p style="color:#94a3b8">Target: ${BASE_URL} · Ramp-up 5 → 10 VUs</p>
  <div class="grid">
    <div class="card"><div class="val">${reqs}</div><div class="lbl">Total Requests</div></div>
    <div class="card"><div class="val">${avg} ms</div><div class="lbl">Avg Duration</div></div>
    <div class="card"><div class="val">${p95} ms</div><div class="lbl">p95 Duration</div></div>
    <div class="card"><div class="val">${failRate}%</div><div class="lbl">Error Rate</div></div>
  </div>
</div></body></html>`;

  return {
    'reports/k6-summary.html': html,
    'reports/k6-summary.json': JSON.stringify(data, null, 2)
  };
}
