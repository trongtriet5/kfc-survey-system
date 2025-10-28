# Quick Start Guide - Get MongoDB Running

## Your MongoDB Connection Error

You're seeing: `MongoDB connection error: connect ECONNREFUSED 127.0.0.1:27017`

This means MongoDB is not running on your computer.

## Choose Your Option:

### 🚀 Option 1: MongoDB Atlas (Fastest - 2 minutes)

**Best for quick testing - no installation required!**

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for free
3. Create a free cluster (M0 Sandbox)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update your `.env` file with the connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/survey-system?retryWrites=true&w=majority
```

Replace `<password>` with your actual password!

**That's it!** Now restart your server.

---

### 💻 Option 2: Install Local MongoDB (10-15 minutes)

**Best for development - full control**

1. **Download MongoDB**:
   - Visit: https://www.mongodb.com/try/download/community
   - Choose: Windows x64 MSI
   - Download and install

2. **Create Data Directory**:
   ```bash
   mkdir C:\data\db
   ```

3. **Start MongoDB**:
   ```bash
   net start MongoDB
   ```

4. **Verify it's running**:
   ```bash
   mongosh
   ```
   If you see MongoDB shell, you're good!

---

### 🐳 Option 3: Docker (If you have Docker)

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## After MongoDB is Running

1. **Start Backend** (Terminal 1):
   ```bash
   npm run server:dev
   ```
   Should see: "MongoDB connected" ✅

2. **Start Frontend** (Terminal 2):
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   - http://localhost:3000/admin/register
   - Create your admin account
   - Start building surveys!

---

## Quick Test

Run this to test MongoDB connection:
```bash
mongosh
```

If you see the MongoDB prompt, you're connected!

---

## Need Help?

- See [MONGODB_SETUP.md](./MONGODB_SETUP.md) for detailed setup
- See [SETUP.md](./SETUP.md) for full application setup
- MongoDB Atlas is recommended for beginners (no installation needed!)

