const https = require('https');

// Test all potential image URLs
const testUrls = [
  { name: 'dosa', path: '/photo-1565557623262-b51c2513a641?w=800&q=80' },
  { name: 'dosa2', path: '/photo-1589302168068-964664d93dc0?w=800&q=80' },
  { name: 'idly', path: '/photo-1564834724105-918b73d1b9e0?w=800&q=80' },
  { name: 'idly2', path: '/photo-1586201375761-83865001e31c?w=800&q=80' },
  { name: 'thali', path: '/photo-1668236543090-82eba5ee5976?w=800&q=80' },
  { name: 'coffee', path: '/photo-1514432324607-a09d9b4aefdd?w=800&q=80' },
  { name: 'tea', path: '/photo-1558160074-4d7d8bdf4256?w=800&q=80' },
  { name: 'drink', path: '/photo-1513558161293-cdaf765ed2fd?w=800&q=80' },
  { name: 'dessert', path: '/photo-1542082873-76197b9f9c50?w=800&q=80' },
  { name: 'food', path: '/photo-1567620905732-2d1ec7ab7445?w=800&q=80' },
  { name: 'vada', path: '/photo-1601050690597-df0568f70950?w=800&q=80' },
  { name: 'snack', path: '/photo-1606491956689-2ea866880c84?w=800&q=80' },
  { name: 'pancake', path: '/photo-1565299624946-b28f40a0ae38?w=800&q=80' },
  { name: 'breakfast', path: '/photo-1525351484163-7529414395d8?w=800&q=80' },
  { name: 'southindian', path: '/photo-1585937421612-70a008356f42?w=800&q=80' }
];

function testUrl(urlObj) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'images.unsplash.com',
      port: 443,
      path: urlObj.path,
      method: 'HEAD',
      timeout: 5000
    };

    const req = https.request(options, (res) => {
      resolve({ name: urlObj.name, path: urlObj.path, status: res.statusCode, working: res.statusCode === 200 });
    });

    req.on('error', (err) => {
      resolve({ name: urlObj.name, path: urlObj.path, status: 'ERROR', working: false, error: err.message });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ name: urlObj.name, path: urlObj.path, status: 'TIMEOUT', working: false });
    });

    req.end();
  });
}

async function testAll() {
  console.log('Testing image URLs...\n');
  const results = await Promise.all(testUrls.map(testUrl));
  
  const working = results.filter(r => r.working);
  const failed = results.filter(r => !r.working);
  
  console.log('✅ WORKING URLs:');
  working.forEach(r => console.log(`   ${r.name}: ${r.path}`));
  
  console.log('\n❌ FAILED URLs:');
  failed.forEach(r => console.log(`   ${r.name}: ${r.status}`));
  
  console.log(`\n📊 Results: ${working.length} working, ${failed.length} failed`);
}

testAll();
