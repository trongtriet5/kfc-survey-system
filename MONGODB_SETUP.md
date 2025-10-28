# MongoDB Setup Guide

## Option 1: Local MongoDB (Recommended for Development)

### Windows

1. **Install MongoDB Community Server**:
   - Download from: https://www.mongodb.com/try/download/community
   - Choose Windows version
   - Run the installer

2. **Start MongoDB**:
   
   Option A - As a Service (Recommended):
   ```bash
   net start MongoDB
   ```

   Option B - Manual Start:
   ```bash
   mongod
   ```

   Option C - Custom Data Directory:
   ```bash
   mongod --dbpath=C:\data\db
   ```

3. **Verify MongoDB is Running**:
   ```bash
   mongo
   # or
   mongosh
   ```

### Alternative: Use MongoDB Atlas (Cloud)

If you prefer not to install MongoDB locally, use MongoDB Atlas:

1. **Create Free Account**:
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**:
   - Click "Build a Database"
   - Choose free tier (M0 Sandbox)
   - Choose provider/region
   - Create cluster

3. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Replace `myFirstDatabase` with `survey-system`

4. **Update `.env` file**:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/survey-system?retryWrites=true&w=majority
   ```

## Option 2: Docker (Alternative)

If you have Docker installed:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Troubleshooting

### Port 27017 Already in Use
```bash
# Windows: Find process using port 27017
netstat -ano | findstr :27017

# Kill the process
taskkill /PID <PID> /F
```

### Create Data Directory
```bash
mkdir C:\data\db
```

### MongoDB Won't Start
```bash
# Check MongoDB logs
C:\Program Files\MongoDB\Server\<version>\log\mongod.log

# Start with verbose logging
mongod --dbpath=C:\data\db --verbose
```

## Quick Test

Once MongoDB is running, test the connection:
```bash
mongosh
```

If you see the MongoDB shell prompt, you're connected!

## Next Steps

After MongoDB is running:
1. Start backend: `npm run server:dev`
2. You should see: "MongoDB connected"
3. Start frontend: `npm run dev`
4. Visit: http://localhost:3000/admin/register

