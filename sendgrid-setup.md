# SendGrid Setup for Manthena Fresh

## Step 1: Create SendGrid Account
1. Go to https://sendgrid.com
2. Click "Start for Free"
3. Fill in your details
4. Verify your email

## Step 2: Create API Key
1. Login to SendGrid Dashboard
2. Go to Settings → API Keys
3. Click "Create API Key"
4. Name: "Manthena Fresh Production"
5. Select "Full Access" or "Mail Send" permission
6. Click "Create & View"
7. **Copy the API Key** (starts with SG.xxxx...)

## Step 3: Verify Sender Email
1. In SendGrid Dashboard, go to Settings → Sender Authentication
2. Click "Verify a Single Sender"
3. Fill in:
   - From Email: nakkarajulakshmi8@gmail.com
   - From Name: Sasyalabh
   - Reply To: nakkarajulakshmi8@gmail.com
4. Click "Verify"
5. Check your email and click the verification link

## Step 4: Update Render Environment Variables
In your Render Backend Service → Environment:

```
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=apikey
EMAIL_PASS=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
EMAIL_FROM_NAME=Sasyalabh
```

Replace `SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx` with your actual SendGrid API key.

## Step 5: Test
1. Redeploy backend
2. Test password reset
3. Should see "✅ Password reset email sent successfully!"

## Benefits of SendGrid:
- ✅ Reliable on cloud platforms
- ✅ Fast delivery (seconds)
- ✅ Free tier: 100 emails/day
- ✅ Professional deliverability





