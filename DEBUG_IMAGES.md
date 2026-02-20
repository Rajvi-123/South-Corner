## 🔍 Image Debugging Checklist

Follow these steps to identify why images aren't showing:

---

## **Step 1: Check Browser Console**

Open your browser's developer tools (F12) and check:

### **Console Tab:**
- Any red errors about images?
- Any CORS errors?
- Any 404 (not found) errors?

### **Network Tab:**
1. Open Network tab
2. Refresh the menu page (Ctrl+R)
3. Look for requests to:
   - `localhost:5000/api/menu` (API call)
   - `images.unsplash.com` (image URLs)

**What to check:**
- Is the API returning 200 OK?
- Does the API response include `image` field?
- Are image requests failing?

---

## **Step 2: Test API Directly**

Open browser and visit:
```
http://localhost:5000/api/menu
```

**Look for:**
```json
{
  "success": true,
  "data": {
    "menuItems": [
      {
        "name": "Masala Dosa",
        "image": "https://images.unsplash.com/...",  ← SHOULD HAVE THIS
        "imageMetadata": {                           ← SHOULD HAVE THIS
          "alt": "...",
          "caption": "..."
        }
      }
    ]
  }
}
```

**If image field is missing or empty** → Database wasn't seeded properly

**If imageMetadata is missing** → Schema needs updating

---

## **Step 3: Test Image URLs**

Open these URLs directly in your browser:

1. Masala Dosa: `https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80`
2. Plain Idly: `https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=800&q=80`

**Do they load?**
- ✅ Yes → Image URLs work, problem is elsewhere
- ❌ No → URLs are broken, need to replace

---

## **Step 4: Check React App**

In your browser console, run this test:

```javascript
fetch('http://localhost:5000/api/menu')
  .then(r => r.json())
  .then(data => {
    console.log('Menu items:', data.data.menuItems);
    data.data.menuItems.forEach(item => {
      console.log(`${item.name}: ${item.image ? '✓ Has image' : '✗ No image'}`);
    });
  })
  .catch(err => console.error('Error:', err));
```

**Expected output:**
```
Masala Dosa: ✓ Has image
Plain Dosa: ✓ Has image
Onion Dosa: ✓ Has image
...
```

**If "No image"** → Database doesn't have images
**If API error** → Backend not running or CORS issue

---

## **Step 5: Check MongoDB Directly**

Open MongoDB Compass or run this in terminal:

```bash
mongosh
use south-indian-restaurant
db.menuitems.find({}, {name: 1, image: 1})
```

**You should see:**
```javascript
[
  { name: 'Masala Dosa', image: 'https://images.unsplash.com/...' },
  { name: 'Plain Dosa', image: 'https://images.unsplash.com/...' },
  ...
]
```

**If image field is empty** → Database needs re-seeding

---

## **Common Issues & Fixes:**

### **Issue 1: Images in DB but not showing**
**Cause:** Frontend not reading image field
**Fix:** Check MenuPage.tsx line 164-170

### **Issue 2: API returns empty image field**
**Cause:** Database wasn't properly seeded
**Fix:** Run `node seed.js` again

### **Issue 3: CORS errors in console**
**Cause:** Backend CORS not configured
**Fix:** Check server.js has `app.use(cors())`

### **Issue 4: Image URLs broken**
**Cause:** Unsplash URLs changed or blocked
**Fix:** Replace with new working URLs

---

## **Quick Fix Commands:**

```bash
# 1. Clear database and re-seed
cd e:/south-indian-restaurant/server
node seed.js

# 2. Restart backend
# Stop current server (Ctrl+C), then:
npm run dev

# 3. Hard refresh browser
Ctrl+Shift+R

# 4. Check if working
# Open: http://localhost:3000/menu
```

---

## **Still Not Working?**

Tell me what you found:
1. **Browser console errors?** (screenshot or copy-paste)
2. **API response** - does it include image field?
3. **Image URLs** - do they load directly in browser?
4. **MongoDB** - does it have image data?

This will help me pinpoint the exact issue! 🎯
