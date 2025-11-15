# 🚀 Deploy to Vercel + Railway - Step by Step

## Prerequisites (2 minutes)

1. **GitHub Account** - https://github.com/signup (if you don't have one)
2. **Vercel Account** - https://vercel.com (sign up with GitHub)
3. **Railway Account** - https://railway.app (sign up with GitHub)

All are **FREE** - no credit card required!

---

## Step 1: Push to GitHub (3 minutes)

### 1.1 Initialize Git (if not done)
```bash
git init
git add .
git commit -m "Initial commit - Acestudy app ready for deployment"
```

### 1.2 Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `acestudy-app` (or your choice)
3. Keep it **Public** (or Private if you prefer)
4. **Don't** initialize with README (we already have one)
5. Click "Create repository"

### 1.3 Push Your Code
```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/acestudy-app.git
git branch -M main
git push -u origin main
```

✅ **Checkpoint**: Your code is now on GitHub!

---

## Step 2: Deploy Backend to Railway (5 minutes)

### 2.1 Sign Up for Railway
1. Go to https://railway.app
2. Click "Login" → "Login with GitHub"
3. Authorize Railway to access your GitHub

### 2.2 Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `acestudy-app` repository
4. Click "Deploy Now"

### 2.3 Configure Backend
1. Railway will detect your Node.js app
2. Click on your deployment
3. Go to "Settings" tab
4. Find "Start Command" and set it to:
   ```
   npm run server
   ```

### 2.4 Add Environment Variables
1. Go to "Variables" tab
2. Click "New Variable"
3. Add these variables:

   ```
   PORT=5001
   NODE_ENV=production
   ```

4. **Optional**: If you have OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

### 2.5 Get Your Backend URL
1. Go to "Settings" tab
2. Scroll to "Domains"
3. Click "Generate Domain"
4. Copy your URL (e.g., `https://acestudy-production.up.railway.app`)

✅ **Checkpoint**: Backend is live! Test it:
```bash
curl https://your-railway-url.railway.app/api/health
```

---

## Step 3: Deploy Frontend to Vercel (3 minutes)

### 3.1 Sign Up for Vercel
1. Go to https://vercel.com
2. Click "Sign Up" → "Continue with GitHub"
3. Authorize Vercel to access your GitHub

### 3.2 Import Project
1. Click "Add New..." → "Project"
2. Find your `acestudy-app` repository
3. Click "Import"

### 3.3 Configure Build Settings
Vercel auto-detects Vite! Just verify:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 3.4 Add Environment Variable
1. Expand "Environment Variables"
2. Add this variable:
   ```
   Name: VITE_API_URL
   Value: https://your-railway-url.railway.app
   ```
   (Use your Railway URL from Step 2.5)

### 3.5 Deploy!
1. Click "Deploy"
2. Wait 2-3 minutes for build
3. Get your live URL (e.g., `https://acestudy-app.vercel.app`)

✅ **Checkpoint**: Frontend is live!

---

## Step 4: Connect Frontend to Backend (2 minutes)

### 4.1 Update Frontend API URL
We need to update the frontend to use the Railway backend URL.

**Option A: Using Environment Variable (Recommended)**

Your frontend already uses `/api` which is proxied in development. For production, we need to update the API_URL:

1. In Vercel dashboard, go to your project
2. Settings → Environment Variables
3. Add:
   ```
   VITE_API_URL=https://your-railway-url.railway.app
   ```
4. Redeploy (Vercel will auto-redeploy)

**Option B: Update Code Directly**

If environment variable doesn't work, update `src/App.jsx`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || '/api';
```

### 4.2 Update CORS on Backend
Railway deployment should work, but if you get CORS errors:

1. Go to Railway dashboard
2. Add environment variable:
   ```
   FRONTEND_URL=https://your-vercel-url.vercel.app
   ```

---

## Step 5: Test Your Deployment (2 minutes)

### 5.1 Test Backend
```bash
curl https://your-railway-url.railway.app/api/health
```
Should return: `{"status":"ok","message":"Acestudy API is running"}`

### 5.2 Test Frontend
1. Open your Vercel URL
2. Complete onboarding
3. Upload a test file
4. Check if flashcards are generated

### 5.3 Check Logs
**Railway Logs**:
1. Go to Railway dashboard
2. Click on your project
3. View "Deployments" → "View Logs"

**Vercel Logs**:
1. Go to Vercel dashboard
2. Click on your project
3. View "Deployments" → Click latest → "View Function Logs"

---

## 🎉 You're Live!

Your app is now deployed:
- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-app.railway.app

Share your frontend URL with anyone!

---

## Common Issues & Solutions

### Issue 1: "API not responding"
**Solution**:
- Check Railway backend is running
- Verify VITE_API_URL in Vercel settings
- Check CORS settings in backend

### Issue 2: "Build failed on Vercel"
**Solution**:
```bash
# Test build locally first
npm run build

# If it works locally, check Vercel logs
# Usually missing dependencies or wrong Node version
```

### Issue 3: "Railway deployment failed"
**Solution**:
- Check "Start Command" is set to `npm run server`
- Verify package.json has "server" script
- Check Railway logs for errors

### Issue 4: "File uploads not working"
**Solution**:
Railway uses ephemeral storage. For production, you'll need:
- Cloud storage (AWS S3, Cloudinary)
- Or use Railway volumes
- For now, uploads work but files are temporary

### Issue 5: "Environment variables not working"
**Solution**:
- Redeploy after adding variables
- Check variable names (case-sensitive)
- For Vite, must start with `VITE_`

---

## Updating Your Deployment

### Update Frontend
```bash
git add .
git commit -m "Update frontend"
git push
```
Vercel auto-deploys on push!

### Update Backend
```bash
git add .
git commit -m "Update backend"
git push
```
Railway auto-deploys on push!

---

## Cost Breakdown

### Vercel (Frontend)
- **Free Tier**: 100GB bandwidth/month
- **Cost**: $0 for personal projects
- **Limits**: Plenty for this app

### Railway (Backend)
- **Free Tier**: $5 credit/month
- **Cost**: ~$0-5/month depending on usage
- **Limits**: 500 hours/month (more than enough)

### OpenAI (Optional)
- **Free Tier**: $5 credit for new accounts
- **Cost**: ~$0.01-0.05 per study session
- **Monthly**: ~$2-10 depending on usage

**Total**: $0-15/month (mostly free!)

---

## Production Checklist

- [ ] Code pushed to GitHub
- [ ] Railway backend deployed
- [ ] Railway environment variables set
- [ ] Railway domain generated
- [ ] Vercel frontend deployed
- [ ] Vercel environment variable set (VITE_API_URL)
- [ ] Backend health check works
- [ ] Frontend loads correctly
- [ ] File upload works
- [ ] Flashcards generate
- [ ] Stats update
- [ ] Share your URL!

---

## Next Steps (Optional)

### Custom Domain
1. Buy domain (e.g., acestudy.com)
2. Add to Vercel: Settings → Domains
3. Update DNS records
4. SSL auto-configured!

### Database (For Persistence)
1. Add MongoDB Atlas (free tier)
2. Update Railway environment variables
3. Modify backend to use database

### Analytics
1. Add Vercel Analytics (free)
2. Track user behavior
3. Optimize performance

---

## Support

**Vercel Issues**: https://vercel.com/support
**Railway Issues**: https://railway.app/help
**This App**: Check logs in both dashboards

---

## Quick Reference

### Your URLs
```
Frontend: https://__________.vercel.app
Backend:  https://__________.railway.app
GitHub:   https://github.com/________/acestudy-app
```

### Important Commands
```bash
# Local development
npm run dev          # Frontend
npm run server:dev   # Backend

# Build for production
npm run build

# Deploy
git push  # Auto-deploys to both!
```

---

**Ready to deploy? Start with Step 1!** 🚀
