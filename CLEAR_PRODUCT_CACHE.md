# Clear Old Products Cache - Quick Fix

## The Problem
After changing your MongoDB database, old products are still showing because they're cached by:
1. Browser cache
2. Service Worker cache (PWA)
3. API response cache

## Quick Fix (Do This Now)

### Step 1: Clear Browser Cache
1. Open Developer Tools (`F12`)
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Click **Clear storage** in the left sidebar
4. Check all boxes:
   - ✅ Cache storage
   - ✅ Service Workers
   - ✅ Local storage (optional - will log you out)
   - ✅ IndexedDB
5. Click **Clear site data**
6. Close and reopen the browser

### Step 2: Unregister Service Workers
1. In Developer Tools, go to **Application** tab
2. Click **Service Workers** in the left sidebar
3. Click **Unregister** for any registered service workers
4. Refresh the page (`Ctrl + Shift + R`)

### Step 3: Hard Refresh
- **Windows**: `Ctrl + Shift + R` or `Ctrl + F5`
- **Mac**: `Cmd + Shift + R`

### Step 4: Logout and Login Again
The code now automatically clears cache on login, so:
1. Logout from your account
2. Clear cache (steps above)
3. Login again
4. Products should now be fresh from the new database

## Permanent Solution

The code has been updated to:
- ✅ Automatically clear API cache on login
- ✅ Add cache-busting parameters to all API requests
- ✅ Clear cache when Home and Products pages load
- ✅ Reduce service worker cache time to 5 minutes

## Manual Cache Clear (Browser Console)

If the above doesn't work, open browser console (`F12`) and run:

```javascript
// Clear all caches
caches.keys().then(names => {
  names.forEach(name => {
    console.log('Deleting cache:', name);
    caches.delete(name);
  });
  console.log('✅ All caches cleared!');
});

// Unregister all service workers
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(reg => {
    console.log('Unregistering:', reg);
    reg.unregister();
  });
  console.log('✅ Service workers unregistered!');
});

// Clear localStorage (optional - logs you out)
// localStorage.clear();

// Force reload
setTimeout(() => {
  location.reload(true);
}, 1000);
```

## Verify It's Working

1. After clearing cache, check browser console (F12 → Network tab)
2. Look for product API requests - they should have `_t` and `_nocache` parameters
3. Check the response - it should show products from your NEW database
4. If you still see old products, the backend might be connected to the old database

## Check Backend Database

Verify your backend is connected to the correct database:
1. Check backend terminal - it should show: `✅ MongoDB connected! DB Host: ...`
2. Check `backend/.env` - verify `MONGODB_URI` points to the correct database
3. Test the API directly: `http://localhost:5000/api/v1/products`
   - Should return products from your NEW database

## Still Not Working?

1. **Restart both servers:**
   - Stop backend (`Ctrl + C`)
   - Stop frontend (`Ctrl + C`)
   - Start backend: `cd backend && npm run dev`
   - Start frontend: `cd frontend && npm run dev`

2. **Check Network Tab:**
   - Open Developer Tools → Network tab
   - Try to load products
   - Check if the API response contains old or new products
   - Check the request URL - should have cache-busting parameters

3. **Verify Database:**
   - Connect to your MongoDB and verify products exist in the new database
   - Check if product IDs match what you're seeing in the frontend

