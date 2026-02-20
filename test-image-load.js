// test-image-load.js - Test if image URLs actually load
const https = require('https');

const images = [
  { name: 'Masala Dosa', url: 'images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80' },
  { name: 'Plain Dosa', url: 'images.unsplash.com/photo-1617692855027-33b94f2e1385?w=800&q=80' },
  { name: 'Onion Dosa', url: 'images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80' },
  { name: 'Mysore Dosa', url: 'images.unsplash.com/photo-1632832873128-4f60d8d91b3c?w=800&q=80' },
  { name: 'Plain Idly', url: 'images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=800&q=80' },
  { name: 'Rava Idly', url: 'images.unsplash.com/photo-1586201375761-83865001e31c?w=800&q=80' },
  { name: 'Onion Uttapam', url: 'images.unsplash.com/photo-1626202159622-eb121b9c5c6f?w=800&q=80' },
  { name: 'Mixed Veg Uttapam', url: 'images.unsplash.com/photo-1626202159622-eb121b9c5c6f?w=800&q=80' },
  { name: 'Medu Vada', url: 'images.unsplash.com/photo-1626202159622-eb121b9c5c6f?w=800&q=80' },
  { name: 'Sambar Vada', url: 'images.unsplash.com/photo-1632832873128-4f60d8d91b3c?w=800&q=80' },
  { name: 'South Indian Thali', url: 'images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&q=80' },
  { name: 'Mini Meals', url: 'images.unsplash.com/photo-1632832873128-4f60d8d91b3c?w=800&q=80' },
  { name: 'Filter Coffee', url: 'images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80' },
  { name: 'Masala Tea', url: 'images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=800&q=80' },
  { name: 'Fresh Lime Soda', url: 'images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=80' },
  { name: 'Bajji', url: 'images.unsplash.com/photo-1632832873128-4f60d8d91b3c?w=800&q=80' },
  { name: 'Bonda', url: 'images.unsplash.com/photo-1626202159622-eb121b9c5c6f?w=800&q=80' },
  { name: 'Payasam', url: 'images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800&q=80' },
  { name: 'Gulab Jamun', url: 'images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=800&q=80' }
];

function testImage(image) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'images.unsplash.com',
      port: 443,
      path: '/' + image.url.split('/').slice(1).join('/'),
      method: 'HEAD',
      timeout: 5000
    };

    const req = https.request(options, (res) => {
      if (res.statusCode === 200) {
        resolve({ name: image.name, status: '✅ WORKING', code: res.statusCode });
      } else {
        resolve({ name: image.name, status: '❌ FAILED', code: res.statusCode });
      }
    });

    req.on('error', (err) => {
      resolve({ name: image.name, status: '❌ ERROR', error: err.message });
    });

    req.on('timeout', () => {
      req.destroy();
      resolve({ name: image.name, status: '❌ TIMEOUT' });
    });

    req.end();
  });
}

async function testAll() {
  console.log('Testing image URLs...\n');
  
  const results = await Promise.all(images.map(testImage));
  
  let working = 0;
  let failed = 0;
  
  results.forEach(r => {
    console.log(`${r.status} ${r.name}`);
    if (r.status === '✅ WORKING') working++;
    else failed++;
  });
  
  console.log(`\n📊 Results:`);
  console.log(`   Working: ${working}`);
  console.log(`   Failed: ${failed}`);
}

testAll();
