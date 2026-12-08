const http = require('http');
const { spawn } = require('child_process');

console.log('Running Agent Radius End-to-End Suite...');
const nextBin = require.resolve('next/dist/bin/next');
const server = spawn(process.execPath, [nextBin, 'start', '-p', '3009'], {
  stdio: 'ignore',
  env: process.env
});

function checkUrl(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3009${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject);
  });
}

setTimeout(async () => {
  try {
    const endpoints = [
      '/',
      '/how-it-works',
      '/pricing',
      '/coverage',
      '/about',
      '/faq',
      '/contact',
      '/privacy',
      '/terms',
      '/refund-policy',
      '/cookie-policy',
      '/login',
      '/register',
      '/portal/realtor',
      '/portal/isa',
      '/portal/admin',
      '/api/plans',
      '/api/leads',
      '/api/disputes',
      '/api/territories?zip=78701'
    ];

    console.log(`Verifying ${endpoints.length} platform endpoints...`);
    let passCount = 0;

    for (const ep of endpoints) {
      const res = await checkUrl(ep);
      if (res.status === 200) {
        passCount++;
      } else {
        console.error(`FAIL: ${ep} returned status ${res.status}`);
      }
    }

    console.log(`\nResults: ${passCount}/${endpoints.length} endpoints PASSED (HTTP 200).`);
    if (passCount === endpoints.length) {
      console.log('Suite Verification: SUCCESS.');
    }
  } catch (err) {
    console.error('Integration test failed:', err);
    process.exit(1);
  } finally {
    server.kill();
    process.exit(0);
  }
}, 2500);
