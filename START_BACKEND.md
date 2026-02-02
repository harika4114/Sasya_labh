# How to Start the Backend Server

## Quick Start

1. **Open a terminal/command prompt**

2. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

3. **Start the server:**
   
   For development (with auto-reload):
   ```bash
   npm run dev
   ```
   
   OR for production:
   ```bash
   npm start
   ```

4. **You should see:**
   ```
   ✅ MongoDB connected! DB Host: ...
   🚀 Server running on port 5000
   📍 API available at http://localhost:5000/api/v1
   ```

## Troubleshooting

### If MongoDB connection fails:
- Check your `.env` file in the `backend` folder
- Ensure `MONGODB_URI` is set correctly
- Verify MongoDB is running (if using local MongoDB) or your Atlas connection is working

### If port 5000 is already in use:
- Change the port in `backend/.env`:
  ```
  PORT=5001
  ```
- Or kill the process using port 5000:
  ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -ti:5000 | xargs kill
   ```

### Check if server is running:
- Open browser and go to: `http://localhost:5000/api/v1/health`
- You should see: `{"status":"OK","timestamp":"..."}`

## Required Environment Variables

Make sure your `backend/.env` file has:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
ACCESS_TOKEN_SECRET=your_secret_key
REFRESH_TOKEN_SECRET=your_refresh_secret_key
```

## Keep Both Servers Running

You need **two terminals**:
1. **Terminal 1**: Backend server (`cd backend && npm run dev`)
2. **Terminal 2**: Frontend server (`cd frontend && npm run dev`)

