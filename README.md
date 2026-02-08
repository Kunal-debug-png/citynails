# Polish Paradise - Nail Business Website

A full-stack nail salon website with admin dashboard, built with React and FastAPI.

## 🚀 Quick Start

**Frontend is running at:** http://localhost:3000

**Backend needs MongoDB!** See setup below.

## ⚠️ Current Issue

**Error:** `Connection refused to localhost:27017`

**Solution:** Set up MongoDB Atlas (free) - see `QUICK_START.md`

## 📁 Project Structure

```
├── frontend/          # React app with Tailwind CSS
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   └── App.js
│   └── package.json
│
├── backend/           # FastAPI server
│   ├── server.py      # Main API
│   ├── requirements.txt
│   └── .env          # Configuration
│
├── QUICK_START.md    # Setup instructions
└── DEPLOYMENT_GUIDE.md  # Free deployment guide
```

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router
- Framer Motion (animations)
- Axios
- Sonner (toasts)

### Backend
- FastAPI
- Motor (async MongoDB)
- Pydantic
- Uvicorn

### Database
- MongoDB (Atlas recommended)

### Image Storage
- Cloudinary (optional, for uploads)

## 📝 Features

- ✨ Beautiful glassmorphism UI
- 🎨 Particle background effects
- 📱 Fully responsive design
- 🔐 Admin dashboard
- 📧 Contact form
- 🛍️ Services & Products management
- 🖼️ Image upload support

## 🌐 Free Deployment

Deploy your app for **$0/month**:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Images:** Cloudinary

See `DEPLOYMENT_GUIDE.md` for step-by-step instructions.

## 📚 Documentation

- `QUICK_START.md` - Setup MongoDB and run locally
- `DEPLOYMENT_GUIDE.md` - Deploy to production for free
- `SETUP_MONGODB.md` - MongoDB Atlas setup guide

## 🎯 Next Steps

1. **Setup MongoDB Atlas** (5 minutes)
2. **Update backend/.env** with connection string
3. **Restart backend server**
4. **Test the app** at http://localhost:3000
5. **Deploy** using the deployment guide

## 💡 Tips

- Use MongoDB Atlas for hassle-free database
- Use Cloudinary for image uploads in production
- Images currently use URLs (Unsplash, etc.)
- Admin dashboard at: `/admin/744748208`

## 🆘 Need Help?

Check the documentation files or the error logs in the terminal.
