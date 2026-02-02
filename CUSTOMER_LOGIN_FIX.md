# Customer Login Issue - Fix Guide

## Problem
Customer login is not working after database migration.

## Root Cause
The migrated customer accounts have passwords from the old database that you don't know.

## Solution Options

### Option 1: Set a Known Password for Existing Customer (Recommended)

Run this command to set a password for a customer account:

```bash
cd backend
node set-customer-password.js "dave@ruzio.com" "Customer@123"
```

Or use any customer email:
```bash
node set-customer-password.js "nakkarajulakshmi8@gmail.com" "MyPassword123"
```

**Available Customer Emails:**
- dave@ruzio.com
- sarah@ruzio.com
- john@example.com
- jane@example.com
- nakkarajulakshmi8@gmail.com

### Option 2: Register a New Customer Account

1. Go to: `http://localhost:5173/register`
2. Fill in the registration form
3. Select "Customer" role
4. Register and login with your new credentials

### Option 3: Use Password Reset

1. Go to: `http://localhost:5173/forgot-password`
2. Enter customer email
3. Check email for reset link
4. Set a new password

## Testing Customer Login

After setting a password, test login:

1. Go to: `http://localhost:5173/login`
2. Enter customer email and password
3. Should redirect to home page

## Debugging

If login still doesn't work:

1. **Check browser console** for errors
2. **Check backend logs** for login attempts
3. **Verify backend is running**: `cd backend && npm run dev`
4. **Test with script**: 
   ```bash
   cd backend
   npm run test-login "customer@email.com" "password"
   ```

## Quick Fix Command

Set password for first customer (dave@ruzio.com):
```bash
cd backend
node set-customer-password.js "dave@ruzio.com" "Customer@123"
```

Then login with:
- Email: `dave@ruzio.com`
- Password: `Customer@123`










