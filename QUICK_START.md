# Quick Start Guide

## Current Issue: MongoDB Not Running

Your app needs MongoDB to store data. You have 2 options:

### Option 1: MongoDB Atlas (Recommended - Free & Easy)

1. **Sign up:** https://www.mongodb.com/cloud/atlas/register
2. **Create free cluster** (M0 tier - 512MB free forever)
3. **Get connection string:**
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Example: `mongodb+srv://username:password@cluster.mongodb.net/`
4. **Update backend/.env:**
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/nail_business
   ```
5. **Restart backend**

### Option 2: Local MongoDB (Requires Command Line Tools Update)

```bash
# Update Command Line Tools first
sudo rm -rf /Library/Developer/CommandLineTools
sudo xcode-select --install

# Then install MongoDB
brew install mongodb-community
brew services start mongodb-community
```

## Running the App

### Frontend (Already Running ✅)
```bash
cd frontend
npm start
```
Access at: http://localhost:3000

### Backend
```bash
cd backend
pip3 install -r requirements.txt
uvicorn server:app --reload --port 8000
```
Access at: http://localhost:8000

## Image Uploads (For Production)

Currently images use URLs. For production with file uploads:

1. **Sign up at Cloudinary:** https://cloudinary.com (free tier)
2. **Get credentials** from Dashboard
3. **Update backend/.env:**
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. **Install cloudinary:**
   ```bash
   cd backend
   pip3 install cloudinary
   ```

## Deploy for Free

See `DEPLOYMENT_GUIDE.md` for detailed instructions on deploying to:
- **Backend:** Render.com (free)
- **Frontend:** Vercel.com (free)
- **Database:** MongoDB Atlas (free)
- **Images:** Cloudinary (free)
