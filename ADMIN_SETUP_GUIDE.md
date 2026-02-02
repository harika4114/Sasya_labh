# Admin Login System Setup Guide

## Overview

A secure admin login system has been implemented with:
- ✅ 2 fixed admin accounts
- ✅ Secret login route (`/secure-admin-login`)
- ✅ Role-based authentication
- ✅ Protected admin routes with 403 Access Denied
- ✅ Admin-only features (farmer verification, user management, product moderation, review management)

## Step 1: Seed Admin Users

Run the seed script to create the 2 admin users:

```bash
cd backend
npm run seed-admins
```

### Default Admin Credentials:

**Admin 1:**
- Email: `kusumanakkaraju@gmail.com`
- Password: `Kusuma@630`

**Admin 2:**
- Email: `admin2@manthenafresh.com`
- Password: `Admin@123`

### Customize Admin Credentials:

Edit `backend/.env` to set custom credentials:

```env
ADMIN_EMAIL_1=your-admin-1@email.com
ADMIN_PASSWORD_1=YourSecurePassword1
ADMIN_EMAIL_2=your-admin-2@email.com
ADMIN_PASSWORD_2=YourSecurePassword2
```

Then run: `npm run seed-admins`

## Step 2: Access Admin Login

**Secret Route:** `http://localhost:5173/secure-admin-login`

⚠️ **Important:** This route is NOT visible in the UI. You must type it directly in the browser.

## Step 3: Admin Features

Once logged in as admin, you can access:

1. **Dashboard** - `/admin/dashboard`
   - View statistics (users, products, orders, revenue)
   - Quick action buttons

2. **Farmer Verification** - `/admin/farmers`
   - View all farmers
   - Verify/unverify farmers

3. **User Management** - `/admin/users`
   - View all users
   - Update user details
   - Delete users (except admins)

4. **Product Moderation** - `/admin/products`
   - View all products
   - Activate/deactivate products
   - Delete products

5. **Order Management** - `/admin/orders`
   - View all orders
   - Filter by status

6. **Review Management** - `/admin/reviews`
   - View all reviews
   - Delete inappropriate reviews

## Security Features

### Backend Security:
- ✅ All admin routes protected with `authenticate` + `authorize("admin")` middleware
- ✅ Admin registration blocked in public API
- ✅ Passwords hashed with bcrypt (12 rounds)
- ✅ Admin users cannot be deleted or have role changed
- ✅ Credentials stored securely (environment variables or database)

### Frontend Security:
- ✅ Admin login route hidden from UI
- ✅ Admin routes show 403 Access Denied for non-admins
- ✅ Admin dashboard checks role on mount
- ✅ No admin links in navigation

## API Endpoints

All admin endpoints are prefixed with `/api/v1/admin`:

- `GET /admin/dashboard/stats` - Dashboard statistics
- `GET /admin/farmers` - List all farmers
- `PATCH /admin/farmers/:farmerId/verify` - Verify/unverify farmer
- `GET /admin/users` - List all users
- `GET /admin/users/:userId` - Get user details
- `PATCH /admin/users/:userId` - Update user
- `DELETE /admin/users/:userId` - Delete user
- `GET /admin/products` - List all products
- `PATCH /admin/products/:productId/status` - Update product status
- `DELETE /admin/products/:productId` - Delete product
- `GET /admin/orders` - List all orders
- `GET /admin/reviews` - List all reviews
- `DELETE /admin/reviews/:reviewId` - Delete review

## Testing

1. **Test Admin Login:**
   - Go to: `http://localhost:5173/secure-admin-login`
   - Login with admin credentials
   - Should redirect to `/admin/dashboard`

2. **Test Access Denied:**
   - Login as customer or farmer
   - Try to access: `http://localhost:5173/admin/dashboard`
   - Should show 403 Access Denied page

3. **Test Direct URL Access:**
   - Without logging in, try: `http://localhost:5173/admin/dashboard`
   - Should redirect to login

## Troubleshooting

### Admin login fails:
- Check if admins were seeded: `npm run seed-admins`
- Verify credentials in `.env` or use defaults
- Check backend logs for errors

### 403 Access Denied:
- Verify user role is "admin" in database
- Check JWT token contains correct role
- Clear browser cache and try again

### Admin routes not working:
- Ensure backend server is running
- Check `/api/v1/admin/dashboard/stats` endpoint
- Verify authentication token is valid

