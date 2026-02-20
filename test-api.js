// test-api.js - Run this to check if API is returning images
const http = require('http');

function testAPI() {
  console.log('Testing API...\n');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/menu',
    method: 'GET'
  };
  
  const req = http.request(options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        const menuItems = response.data.menuItems;
        
        console.log(`✅ API returned ${menuItems.length} items\n`);
        console.log('Checking images:\n');
        
        let withImages = 0;
        let withoutImages = 0;
        
        menuItems.forEach(item => {
          if (item.image && item.image.trim() !== '') {
            console.log(`✅ ${item.name}: HAS IMAGE`);
            console.log(`   URL: ${item.image.substring(0, 60)}...`);
            withImages++;
          } else {
            console.log(`❌ ${item.name}: NO IMAGE`);
            withoutImages++;
          }
        });
        
        console.log(`\n📊 Summary:`);
        console.log(`   With images: ${withImages}`);
        console.log(`   Without images: ${withoutImages}`);
        console.log(`   Total: ${menuItems.length}`);
        
        if (withoutImages > 0) {
          console.log(`\n⚠️  ${withoutImages} items need images in the database!`);
          console.log(`   Run: node seed.js`);
        } else {
          console.log(`\n✅ All items have images in database!`);
          console.log(`   If images still not showing in browser, check:`);
          console.log(`   1. Browser console for errors`);
          console.log(`   2. Network tab for failed requests`);
          console.log(`   3. Hard refresh: Ctrl+Shift+R`);
        }
        
      } catch (error) {
        console.error('❌ Error parsing response:', error.message);
        console.log('Raw response:', data.substring(0, 200));
      }
    });
  });
  
  req.on('error', (error) => {
    console.error('❌ Error:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('\n⚠️  Is the backend server running on port 5000?');
      console.log('   Start it with: npm run dev');
    }
  });
  
  req.end();
}

testAPI();
