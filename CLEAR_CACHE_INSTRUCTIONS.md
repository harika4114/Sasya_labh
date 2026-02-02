# How to Clear Cache After Changing MongoDB Database

After changing your MongoDB URI, you may see old products because they're cached. Here's how to fix it:

## Quick Fix (Recommended)

### Option 1: Hard Refresh Browser
1. **Chrome/Edge**: Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
2. **Firefox**: Press `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)
3. **Safari**: Press `Cmd + Option + R`

### Option 2: Clear Browser Cache
1. Open Developer Tools (`F12`)
2. Right-click on the refresh button
3. Select "Empty Cache and Hard Reload"

### Option 3: Clear Service Worker Cache
1. Open Developer Tools (`F12`)
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Click **Service Workers** in the left sidebar
4. Click **Unregister** for any registered service workers
5. Click **Clear storage** → **Clear site data**
6. Refresh the page

### Option 4: Use Browser Console
Open browser console (`F12`) and run:
```javascript
// Clear all caches
caches.keys().then(names => {
  names.forEach(name => caches.delete(name));
  console.log('All caches cleared!');
});

// Unregister service workers
navigator.serviceWorker.getRegistrations().then(registrations => {
  registrations.forEach(reg => reg.unregister());
  console.log('Service workers unregistered!');
});

// Clear localStorage
localStorage.clear();
console.log('localStorage cleared!');

// Reload page
location.reload(true);
```

## Permanent Fix

The code has been updated to:
1. ✅ Add cache-busting headers to all API requests
2. ✅ Reduce API cache time from 24 hours to 5 minutes
3. ✅ Add better error handling for missing products
4. ✅ Clear products list on API errors

## After Clearing Cache

1. **Restart your backend server** to ensure it's connected to the new database
2. **Hard refresh the frontend** (Ctrl + Shift + R)
3. Products should now load from the new database

## Verify Database Connection

Check your backend console to confirm it's connected to the correct database:
- Look for: `✅ MongoDB connected! DB Host: ...`

## If Products Still Don't Show

1. Check if your new database has products:
   - Connect to MongoDB and verify products exist
   - Or check backend logs when fetching products

2. Check browser console for errors:
   - Open Developer Tools (`F12`)
   - Check Console tab for any API errors

3. Verify API URL:
   - Check `frontend/.env` or `vite.config.js` for correct API URL
   - Ensure backend is running on the correct port

