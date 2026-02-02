# 🚚 Delivery Partner API Documentation

## Base URL
```
https://manthena-fresh.onrender.com/api/v1
```

---

## 📚 Authentication

### Register Delivery Partner
```
POST /auth/register-delivery-partner
Content-Type: application/json

Request Body:
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "phone": "+91 9876543210"
}

Response (201 Created):
{
  "statusCode": 201,
  "data": {
    "user": {
      "_id": "user_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+91 9876543210",
      "role": "delivery_partner"
    },
    "deliveryPartner": {
      "_id": "partner_id",
      "user": "user_id",
      "email": "john@example.com",
      "phone": "+91 9876543210",
      "status": "inactive",
      "totalOrdersAssigned": 0,
      "totalOrdersDelivered": 0
    },
    "accessToken": "jwt_token"
  },
  "message": "Delivery partner registered successfully. You will be active once a seller adds you."
}
```

---

## 🔍 Delivery Partner Endpoints

### 1. Search Delivery Partner
```
GET /delivery-partners/search?query=9876543210
Authorization: Not required

Query Parameters:
- query (string, min 3 chars): Phone or email to search

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "partner_id",
    "user": {
      "_id": "user_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+91 9876543210"
    },
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "status": "inactive",
    "totalOrdersAssigned": 5,
    "totalOrdersDelivered": 4,
    "rating": 4.5,
    "reviewCount": 8
  },
  "message": "Delivery partner found"
}

Error (404 Not Found):
{
  "statusCode": 404,
  "message": "Delivery partner not found"
}
```

---

### 2. Add Delivery Partner (Seller)
```
POST /delivery-partners/add
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "deliveryPartnerId": "partner_id"
}

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "partner_id",
    "user": {
      "_id": "user_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+91 9876543210",
      "avatar": ""
    },
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "status": "active",
    "sellers": [
      {
        "seller": "seller_id",
        "status": "active",
        "addedAt": "2026-01-31T10:30:00Z"
      }
    ],
    "totalOrdersAssigned": 5,
    "totalOrdersDelivered": 4
  },
  "message": "Delivery partner added successfully"
}

Errors:
- 400: Delivery partner is already added to your list
- 404: Delivery partner not found
- 401: Unauthorized (must be logged in)
- 403: Only farmers can add delivery partners
```

---

### 3. Get Seller's Delivery Partners
```
GET /delivery-partners/seller/list
Authorization: Bearer {accessToken}

Response (200 OK):
{
  "statusCode": 200,
  "data": [
    {
      "_id": "partner_id_1",
      "user": {
        "_id": "user_id",
        "fullName": "John Doe",
        "email": "john@example.com",
        "phone": "+91 9876543210",
        "avatar": ""
      },
      "email": "john@example.com",
      "phone": "+91 9876543210",
      "status": "active",
      "totalOrdersAssigned": 5,
      "totalOrdersDelivered": 4,
      "rating": 4.5,
      "reviewCount": 8
    },
    {
      "_id": "partner_id_2",
      "user": {...},
      ...
    }
  ],
  "message": "Delivery partners retrieved successfully"
}
```

---

### 4. Get Delivery Partner Profile
```
GET /delivery-partners/profile
Authorization: Bearer {accessToken}

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "partner_id",
    "user": {
      "_id": "user_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+91 9876543210",
      "avatar": "",
      "role": "delivery_partner"
    },
    "phone": "+91 9876543210",
    "email": "john@example.com",
    "status": "active",
    "totalOrdersAssigned": 5,
    "totalOrdersDelivered": 4,
    "rating": 4.5,
    "reviewCount": 8,
    "sellers": [
      {
        "seller": "seller_id",
        "status": "active",
        "addedAt": "2026-01-31T10:30:00Z"
      }
    ]
  },
  "message": "Profile retrieved successfully"
}
```

---

### 5. Update Delivery Partner Profile
```
PATCH /delivery-partners/profile
Authorization: Bearer {accessToken}
Content-Type: application/json

Request Body:
{
  "phone": "+91 9876543211"
}

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "partner_id",
    "phone": "+91 9876543211",
    "email": "john@example.com",
    ...
  },
  "message": "Profile updated successfully"
}
```

---

### 6. Get Assigned Orders
```
GET /delivery-partners/orders
Authorization: Bearer {accessToken}

Response (200 OK):
{
  "statusCode": 200,
  "data": [
    {
      "_id": "order_id",
      "customer": {
        "_id": "customer_id",
        "fullName": "Jane Smith",
        "phone": "+91 9123456789",
        "location": {
          "address": "123 Main St"
        }
      },
      "items": [
        {
          "productName": "Fresh Tomatoes",
          "quantity": 2,
          "quantityUnit": "kg",
          "farmer": {
            "_id": "farmer_id",
            "fullName": "Farmer John",
            "email": "farmer@example.com",
            "phone": "+91 9887654321",
            "farmDetails": {
              "farmName": "John's Farm"
            }
          }
        }
      ],
      "totalAmount": 250,
      "deliveryAddress": {
        "address": "123 Main St",
        "city": "Hyderabad",
        "state": "Telangana",
        "pincode": "500001"
      },
      "contactPhone": "+91 9123456789",
      "orderStatus": "out_for_delivery",
      "assignedDeliveryPartner": "partner_id",
      "assignedAt": "2026-01-31T11:00:00Z"
    }
  ],
  "message": "Assigned orders retrieved successfully"
}
```

---

### 7. Send OTP to Customer
```
POST /delivery-partners/send-otp/:orderId
Authorization: Bearer {accessToken}
Content-Type: application/json

Parameters:
- orderId (path): ID of the order

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "otp": "123456"  // Only shown in development/testing
  },
  "message": "OTP sent to customer successfully"
}

Errors:
- 404: Order not found
- 403: This order is not assigned to you
```

---

### 8. Mark Order as Delivered
```
POST /delivery-partners/mark-delivered/:orderId
Authorization: Bearer {accessToken}
Content-Type: application/json

Parameters:
- orderId (path): ID of the order

Request Body:
{
  "otp": "123456"
}

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "order_id",
    "orderStatus": "delivered",
    "deliveredAt": "2026-01-31T11:15:00Z",
    "deliveryOTPVerified": true,
    ...
  },
  "message": "Order marked as delivered successfully"
}

Errors:
- 400: Invalid OTP / OTP expired / No OTP sent for this order
- 401: Invalid OTP
- 403: This order is not assigned to you
- 404: Order not found
```

---

## 🎯 Order Management Endpoints (Seller)

### Assign Delivery Partner to Order
```
POST /orders/:orderId/assign-delivery-partner
Authorization: Bearer {accessToken}
Content-Type: application/json

Parameters:
- orderId (path): ID of the order

Request Body:
{
  "deliveryPartnerId": "partner_id"
}

Response (200 OK):
{
  "statusCode": 200,
  "data": {
    "_id": "order_id",
    "orderStatus": "out_for_delivery",
    "assignedDeliveryPartner": {
      "_id": "partner_id",
      "user": {
        "fullName": "John Doe",
        "email": "john@example.com",
        "phone": "+91 9876543210"
      },
      "phone": "+91 9876543210",
      "email": "john@example.com"
    },
    "assignedAt": "2026-01-31T11:00:00Z",
    ...
  },
  "message": "Delivery partner assigned successfully"
}

Errors:
- 400: Order must be shipped to assign delivery partner
- 403: Not authorized / This delivery partner is not associated with your account
- 404: Order not found / Delivery partner not found
```

---

## 📊 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid parameters or validation error |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - No permission to access resource |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Internal server error |

---

## 🔑 Authentication Headers

All protected endpoints require:
```
Authorization: Bearer {accessToken}
Content-Type: application/json
```

---

## ⏱️ Rate Limiting

Currently no rate limiting is enforced, but recommendations:
- OTP requests: 1 per minute per order
- Search requests: 10 per minute
- API requests: 100 per minute per user

---

## 🔒 Security Notes

1. **Sensitive Data**: Phone numbers and emails are validated
2. **OTP Security**: 6-digit OTP with 10-minute expiration
3. **Role-Based Access**: Endpoints validate user role
4. **Order Association**: Delivery partners can only access assigned orders
5. **Partner Verification**: Partners are verified when added by sellers

---

## 📝 Error Response Format

```json
{
  "statusCode": 400,
  "message": "Error description here"
}
```

---

## 🧪 Testing with cURL

### Register Delivery Partner
```bash
curl -X POST https://manthena-fresh.onrender.com/api/v1/auth/register-delivery-partner \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "phone": "+91 9876543210"
  }'
```

### Search Delivery Partner
```bash
curl -X GET "https://manthena-fresh.onrender.com/api/v1/delivery-partners/search?query=9876543210"
```

### Add Delivery Partner (requires auth)
```bash
curl -X POST https://manthena-fresh.onrender.com/api/v1/delivery-partners/add \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "deliveryPartnerId": "partner_id"
  }'
```

### Get Assigned Orders
```bash
curl -X GET https://manthena-fresh.onrender.com/api/v1/delivery-partners/orders \
  -H "Authorization: Bearer {accessToken}"
```

### Mark Order as Delivered
```bash
curl -X POST https://manthena-fresh.onrender.com/api/v1/delivery-partners/mark-delivered/{orderId} \
  -H "Authorization: Bearer {accessToken}" \
  -H "Content-Type: application/json" \
  -d '{
    "otp": "123456"
  }'
```

---

## 📖 Integration Examples

### JavaScript/Fetch
```javascript
// Search delivery partner
const response = await fetch(
  'https://manthena-fresh.onrender.com/api/v1/delivery-partners/search?query=9876543210'
);
const data = await response.json();
console.log(data.data);

// Add delivery partner (authenticated)
const addResponse = await fetch(
  'https://manthena-fresh.onrender.com/api/v1/delivery-partners/add',
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      deliveryPartnerId: 'partner_id'
    })
  }
);
const addData = await addResponse.json();
```

### Axios
```javascript
// Using the application's deliveryPartnerService
import { deliveryPartnerService } from './services';

// Search
const partner = await deliveryPartnerService.searchDeliveryPartner('9876543210');

// Add
await deliveryPartnerService.addDeliveryPartner(partnerId);

// Get orders
const orders = await deliveryPartnerService.getAssignedOrders();

// Mark as delivered
await deliveryPartnerService.markOrderAsDelivered(orderId, '123456');
```

---

## 🚀 Deployment Notes

1. Ensure OTP service is properly configured for SMS delivery
2. Set environment variables for email/SMS providers
3. Configure CORS for frontend domain
4. Set up database indexes for performance:
   - `deliveryPartner.sellers.seller`
   - `order.assignedDeliveryPartner`
   - `user.email` (unique)

---

## 📞 Support & Debugging

### Common Error Messages

| Error | Solution |
|-------|----------|
| "Search query must be at least 3 characters" | Ensure search term is >= 3 chars |
| "Delivery partner not found" | Check exact phone/email match |
| "This delivery partner is already added to your list" | Partner already in your list |
| "Order must be shipped to assign delivery partner" | Update order to "shipped" first |
| "Invalid OTP" | Verify correct 6-digit OTP |
| "OTP has expired" | Send new OTP (valid for 10 minutes) |

---

**Last Updated:** January 31, 2026
**API Version:** v1
**Status:** ✅ Production Ready
