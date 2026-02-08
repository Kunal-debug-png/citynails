# Quick Deploy Checklist

## 1. Push to GitHub (5 minutes)

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## 2. Deploy Backend to Render (10 minutes)

1. Go to https://render.com → Sign up with GitHub
2. New + → Web Service
3. Connect your repo
4. Settings:
   - Root Directory: `backend`
   - Build: `pip install -r requirements.txt`
   - Start: `uvicorn server:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variables:
   ```
   MONGO_URL=mongodb+srv://rennu2711_db_user:FyTbtCFwyjrrlHtc@cluster0.k0udzsn.mongodb.net/nail_business
   DB_NAME=nail_business
   CORS_ORIGINS=*
   ```
6. Create Web Service
7. **Copy your backend URL** (e.g., https://xxx.onrender.com)

## 3. Deploy Frontend to Vercel (5 minutes)

1. Go to https://vercel.com → Sign up with GitHub
2. New Project → Import your repo
3. Settings:
   - Root Directory: `frontend`
   - Framework: Create React App (auto-detected)
4. Add Environment Variable:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-url.onrender.com
   ```
5. Deploy
6. **Copy your frontend URL** (e.g., https://xxx.vercel.app)

## 4. Update CORS (2 minutes)

1. Go back to Render
2. Environment → Edit `CORS_ORIGINS`
3. Change to: `https://your-frontend-url.vercel.app`
4. Save (auto-redeploys)

## 5. Test (2 minutes)

Visit your Vercel URL and test:
- ✅ Homepage loads
- ✅ Contact form works
- ✅ Admin dashboard accessible

## Done! 🎉

Your app is live at:
- Frontend: https://your-project.vercel.app
- Backend: https://your-backend.onrender.com
- Admin: https://your-project.vercel.app/admin/744748208

---

## Troubleshooting

**Backend not responding?**
- Check Render logs
- Verify MongoDB connection string
- Wait 30 seconds (free tier wakes from sleep)

**Frontend can't connect to backend?**
- Check CORS_ORIGINS includes your Vercel URL
- Verify REACT_APP_BACKEND_URL is correct
- Check browser console for errors

**MongoDB connection failed?**
- Go to MongoDB Atlas → Network Access
- Add IP: 0.0.0.0/0 (allow all)

---

## Next Steps

- [ ] Add custom domain
- [ ] Set up Stripe payments
- [ ] Add Cloudinary for images
- [ ] Set up monitoring
- [ ] Add SSL certificate (automatic on both platforms)
