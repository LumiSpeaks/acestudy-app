# Deployment Guide for Acestudy

## 🚀 Quick Deploy (Under 1 Hour)

### Option 1: Vercel (Frontend) + Railway (Backend) - RECOMMENDED

#### Frontend on Vercel (5 minutes)
1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite - just click "Deploy"
6. Done! Your frontend is live

#### Backend on Railway (5 minutes)
1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add these settings:
   - Root Directory: `/`
   - Start Command: `npm run server`
   - Add Environment Variable: `PORT=5001`
5. Deploy!
6. Copy your Railway URL (e.g., `https://your-app.railway.app`)

#### Connect Frontend to Backend
1. In Vercel, go to your project settings
2. Add Environment Variable:
   - Name: `VITE_API_URL`
   - Value: Your Railway URL
3. Redeploy

### Option 2: Render (Full Stack) - EASIEST

1. Push to GitHub
2. Go to https://render.com
3. Create "New Web Service"
4. Connect GitHub repo
5. Settings:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run server`
6. Add Environment Variables:
   - `NODE_ENV=production`
7. Deploy!

### Option 3: Netlify (Frontend) + Render (Backend)

Similar to Vercel + Railway option above.

## 📝 Pre-Deployment Checklist

- [x] Code is working locally
- [x] Dependencies installed
- [x] .env.example created
- [x] .gitignore configured
- [ ] Push to GitHub
- [ ] Choose deployment platform
- [ ] Deploy!

## 🔧 Environment Variables Needed

### Backend
- `PORT` - Server port (default: 5001)
- `NODE_ENV` - Environment (production/development)

### Frontend (Optional)
- `VITE_API_URL` - Backend API URL (for production)

## 🎯 Current Status

✅ Frontend running on: http://localhost:3000
✅ Backend running on: http://localhost:5001
✅ Ready to deploy!

## 💡 Tips

- Railway/Render free tier is perfect for this app
- Vercel/Netlify free tier handles frontend easily
- No database needed yet (using in-memory storage)
- Can add MongoDB later if needed

## 🐛 Troubleshooting

**Port already in use?**
- Change PORT in .env file
- Update vite.config.js proxy target

**Build fails?**
- Run `npm install` again
- Check Node version (need 18+)

**API not connecting?**
- Check CORS settings in server/index.js
- Verify API URL in frontend
