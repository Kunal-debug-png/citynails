# Free Deployment Guide - Step by Step

Deploy your app for **$0/month** using Vercel (frontend) and Render (backend).

## Prerequisites

1. GitHub account (free)
2. Push your code to GitHub
3. MongoDB Atlas connection string (you already have this ✅)

---

## Part 1: Deploy Backend to Render (Free)

### Step 1: Create Render Account
1. Go to https://render.com
2. Click "Get Started for Free"
3. Sign up with GitHub

### Step 2: Create Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Select your repository

### Step 3: Configure Service
Fill in these settings:

**Basic Settings:**
- **Name:** `citynails-backend` (or any name)
- **Region:** Choose closest to you
- **Branch:** `main` (or your default branch)
- **Root Directory:** `backend`
- **Runtime:** `Python 3`

**Build Settings:**
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `uvicorn server:app --host 0.0.0.0 --port $PORT`

**Instance Type:**
- Select **Free** (0.1 CPU, 512 MB RAM)

### Step 4: Add Environment Variables
Click "Advanced" → "Add Environment Variable" and add these:

```
MONGO_URL=mongodb+srv://rennu2711_db_user:FyTbtCFwyjrrlHtc@cluster0.k0udzsn.mongodb.net/nail_business
DB_NAME=nail_business
CORS_ORIGINS=*
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

**Note:** For CORS_ORIGINS, you'll update this with your Vercel URL after frontend deployment.

### Step 5: Deploy
1. Click "Create Web Service"
2. Wait 5-10 minutes for deployment
3. Copy your backend URL (e.g., `https://citynails-backend.onrender.com`)

**Important:** Free tier sleeps after 15 minutes of inactivity. First request after sleep takes ~30 seconds.

---

## Part 2: Deploy Frontend to Vercel (Free)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub

### Step 2: Import Project
1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Vercel will auto-detect it's a React app

### Step 3: Configure Project
**Framework Preset:** Create React App (auto-detected)

**Root Directory:** `frontend`

**Build Settings:**
- **Build Command:** `npm run build`
- **Output Directory:** `build`
- **Install Command:** `npm install`

### Step 4: Add Environment Variables
Click "Environment Variables" and add:

```
REACT_APP_BACKEND_URL=https://citynails-backend.onrender.com
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

Replace `citynails-backend.onrender.com` with your actual Render URL from Part 1.

### Step 5: Deploy
1. Click "Deploy"
2. Wait 2-3 minutes
3. Your site will be live at `https://your-project.vercel.app`

---

## Part 3: Update CORS Settings

### Step 1: Update Backend Environment Variables
1. Go back to Render dashboard
2. Click your web service
3. Go to "Environment" tab
4. Update `CORS_ORIGINS` to:
   ```
   https://your-project.vercel.app,http://localhost:3000
   ```
5. Click "Save Changes"
6. Service will auto-redeploy

---

## Part 4: Test Your Deployment

1. Visit your Vercel URL: `https://your-project.vercel.app`
2. Test the contact form
3. Try adding services/products from admin dashboard
4. Check if data saves to MongoDB

---

## Troubleshooting

### Backend Issues

**Problem:** "Application failed to respond"
- **Solution:** Check Render logs, ensure all environment variables are set

**Problem:** "Module not found"
- **Solution:** Ensure `requirements.txt` is in `backend/` folder

**Problem:** "MongoDB connection failed"
- **Solution:** Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0)

### Frontend Issues

**Problem:** "Failed to fetch"
- **Solution:** Check CORS settings, ensure backend URL is correct

**Problem:** Build fails
- **Solution:** Check build logs, ensure all dependencies in `package.json`

**Problem:** Environment variables not working
- **Solution:** Redeploy after adding env vars (they only apply on new builds)

---

## Free Tier Limits

### Render (Backend)
- ✅ 750 hours/month free (enough for 1 service running 24/7)
- ✅ 512 MB RAM
- ✅ Automatic HTTPS
- ⚠️ Sleeps after 15 min inactivity
- ⚠️ 100 GB bandwidth/month

### Vercel (Frontend)
- ✅ Unlimited personal projects
- ✅ 100 GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Instant deployments
- ✅ No sleep/downtime

### MongoDB Atlas
- ✅ 512 MB storage (enough for thousands of records)
- ✅ Shared cluster
- ✅ No credit card required

---

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Render
1. Go to Settings → Custom Domain
2. Add your domain
3. Update DNS records as instructed

**Free domains:** Get a free `.me` domain from https://nc.me or use Freenom

---

## Automatic Deployments

Both Vercel and Render support automatic deployments:

- **Push to GitHub** → Automatically deploys
- **No manual steps needed**
- **Preview deployments** for pull requests

---

## Alternative Free Hosting Options

### Backend Alternatives:
1. **Railway.app** - 500 hours/month free, no sleep
2. **Fly.io** - 3 VMs free, better performance
3. **Cyclic.sh** - Unlimited free tier for Node.js (need to convert to Node)
4. **Heroku** - Limited free tier (requires credit card)

### Frontend Alternatives:
1. **Netlify** - Similar to Vercel, 100 GB bandwidth
2. **Cloudflare Pages** - Unlimited bandwidth
3. **GitHub Pages** - Free for public repos
4. **Firebase Hosting** - 10 GB storage, 360 MB/day bandwidth

---

## Production Checklist

Before going live:
- [ ] Update MongoDB Atlas to allow only your backend IP
- [ ] Set up Stripe webhook endpoint
- [ ] Add custom domain
- [ ] Test all features
- [ ] Set up error monitoring (Sentry free tier)
- [ ] Add Google Analytics (optional)
- [ ] Test on mobile devices
- [ ] Check page load speed
- [ ] Set up backups for MongoDB

---

## Monitoring & Logs

### Render
- Dashboard → Your Service → Logs
- Real-time logs
- Download logs

### Vercel
- Dashboard → Your Project → Deployments → View Function Logs
- Real-time logs
- Analytics available

### MongoDB Atlas
- Dashboard → Metrics
- Monitor connections, operations, storage

---

## Cost Estimate (If You Outgrow Free Tier)

### Render
- Starter: $7/month (no sleep, better performance)
- Standard: $25/month (1 GB RAM)

### Vercel
- Pro: $20/month (more bandwidth, better support)

### MongoDB Atlas
- M10: $0.08/hour (~$57/month) for production workloads

**Total if you upgrade everything:** ~$84/month

But you can stay on free tier for a long time!

---

## Need Help?

- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com

## Support

- Render Community: https://community.render.com
- Vercel Discord: https://vercel.com/discord
- Stack Overflow: Tag questions with `render`, `vercel`, `mongodb`
