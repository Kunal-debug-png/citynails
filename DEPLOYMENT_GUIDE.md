# Free Deployment Guide

## Backend Deployment (Render - Free)

1. **Sign up at https://render.com**

2. **Create New Web Service**
   - Connect your GitHub repo
   - Select `backend` folder
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
   - Environment Variables:
     - `MONGO_URL`: Your MongoDB Atlas connection string
     - `DB_NAME`: nail_business
     - `CORS_ORIGINS`: https://your-frontend-url.vercel.app
     - `CLOUDINARY_CLOUD_NAME`: (from Cloudinary)
     - `CLOUDINARY_API_KEY`: (from Cloudinary)
     - `CLOUDINARY_API_SECRET`: (from Cloudinary)

3. **Copy your backend URL** (e.g., https://your-app.onrender.com)

## Frontend Deployment (Vercel - Free)

1. **Sign up at https://vercel.com**

2. **Import your GitHub repo**
   - Root Directory: `frontend`
   - Framework Preset: Create React App
   - Build Command: `npm run build`
   - Output Directory: `build`

3. **Environment Variables:**
   - `REACT_APP_BACKEND_URL`: Your Render backend URL

4. **Deploy!**

## Image Hosting (Cloudinary - Free)

1. **Sign up at https://cloudinary.com** (free tier: 25GB storage, 25GB bandwidth/month)

2. **Get your credentials:**
   - Dashboard → Account Details
   - Copy: Cloud Name, API Key, API Secret

3. **Add to backend/.env**

## Alternative Free Options

### Backend:
- **Railway.app** - 500 hours/month free
- **Fly.io** - Free tier available
- **Heroku** - Limited free tier

### Frontend:
- **Netlify** - Unlimited free sites
- **GitHub Pages** - Free for public repos
- **Cloudflare Pages** - Unlimited free

### Database:
- **MongoDB Atlas** - 512MB free forever
- **Supabase** - PostgreSQL alternative (1GB free)

### Image Storage:
- **Cloudinary** - 25GB free
- **ImageKit** - 20GB free
- **Uploadcare** - 3GB free
