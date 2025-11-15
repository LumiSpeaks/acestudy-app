# ✅ Deployment Checklist - Vercel + Railway

## Pre-Deployment Setup ✅

- [x] Code is complete and tested locally
- [x] Frontend runs on http://localhost:3000
- [x] Backend runs on http://localhost:5001
- [x] File uploads work locally
- [x] Flashcards generate correctly
- [x] Stats update in real-time
- [x] All features tested

## Files Ready for Deployment ✅

- [x] `package.json` - Has all scripts
- [x] `vite.config.js` - Configured for production
- [x] `vercel.json` - Vercel configuration
- [x] `railway.json` - Railway configuration
- [x] `Procfile` - Alternative Railway config
- [x] `.gitignore` - Excludes node_modules, .env
- [x] `.env.example` - Template for environment variables
- [x] `README.md` - Complete documentation

---

## Step-by-Step Deployment

### ☐ Step 1: GitHub Setup (3 min)

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Ready for deployment - Acestudy app"

# Create repo on GitHub: https://github.com/new
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/acestudy-app.git
git branch -M main
git push -u origin main
```

**Verify**: Code visible on GitHub ✓

---

### ☐ Step 2: Railway Backend (5 min)

#### 2.1 Create Project
- [ ] Go to https://railway.app
- [ ] Login with GitHub
- [ ] Click "New Project"
- [ ] Select "Deploy from GitHub repo"
- [ ] Choose `acestudy-app`
- [ ] Click "Deploy Now"

#### 2.2 Configure Settings
- [ ] Go to "Settings" tab
- [ ] Set "Start Command": `npm run server`
- [ ] Or leave empty (uses package.json "start" script)

#### 2.3 Add Environment Variables
Go to "Variables" tab and add:

```bash
PORT=5001
NODE_ENV=production
```

**Optional** (for AI flashcards):
```bash
OPENAI_API_KEY=sk-your-key-here
```

#### 2.4 Generate Domain
- [ ] Go to "Settings" → "Domains"
- [ ] Click "Generate Domain"
- [ ] Copy URL (e.g., `acestudy-production.up.railway.app`)
- [ ] Save this URL - you'll need it for Vercel!

#### 2.5 Test Backend
```bash
# Replace with your Railway URL
curl https://your-app.railway.app/api/health
```

**Expected**: `{"status":"ok","message":"Acestudy API is running"}`

**Verify**: Backend is live ✓

---

### ☐ Step 3: Vercel Frontend (3 min)

#### 3.1 Import Project
- [ ] Go to https://vercel.com
- [ ] Login with GitHub
- [ ] Click "Add New..." → "Project"
- [ ] Import `acestudy-app`

#### 3.2 Configure Build
Vercel auto-detects Vite. Verify:
- [ ] Framework: Vite
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] Install Command: `npm install`

#### 3.3 Add Environment Variable
**CRITICAL**: Add this before deploying!

```bash
Name: VITE_API_URL
Value: https://your-railway-url.railway.app
```

(Use your Railway URL from Step 2.4)

#### 3.4 Deploy
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes
- [ ] Get your URL (e.g., `acestudy-app.vercel.app`)

**Verify**: Frontend is live ✓

---

### ☐ Step 4: Test Everything (5 min)

#### 4.1 Open Your App
- [ ] Visit your Vercel URL
- [ ] App loads correctly
- [ ] No console errors

#### 4.2 Test Onboarding
- [ ] Complete Step 1 (study hours)
- [ ] Complete Step 2 (subjects)
- [ ] Complete Step 3 (upload file or type topics)

#### 4.3 Test File Upload
- [ ] Upload `test-content.txt`
- [ ] Or create a simple .txt file
- [ ] Click "Start Learning"
- [ ] Wait for processing

#### 4.4 Test Flashcards
- [ ] Flashcards appear
- [ ] Can select answers
- [ ] Correct/incorrect feedback works
- [ ] Can navigate between cards

#### 4.5 Test Stats
- [ ] Dashboard shows stats
- [ ] Stats update when answering
- [ ] Timer works
- [ ] Streak displays

**Verify**: Everything works ✓

---

## Troubleshooting

### ❌ Backend Not Responding

**Check**:
1. Railway deployment status (should be "Active")
2. Railway logs for errors
3. Environment variables are set
4. Start command is correct

**Fix**:
```bash
# In Railway Settings
Start Command: npm run server

# Or
Start Command: node server/index.js
```

### ❌ Frontend Can't Connect to Backend

**Check**:
1. VITE_API_URL is set in Vercel
2. Railway URL is correct (with https://)
3. No trailing slash in URL

**Fix**:
1. Go to Vercel → Settings → Environment Variables
2. Update VITE_API_URL
3. Redeploy (Deployments → ... → Redeploy)

### ❌ CORS Errors

**Fix**: Update `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-vercel-url.vercel.app'],
  credentials: true
}));
```

Then push to GitHub (auto-redeploys).

### ❌ File Uploads Not Working

**Note**: Railway uses ephemeral storage. Files are temporary.

**For Production**:
- Use cloud storage (S3, Cloudinary)
- Or Railway volumes
- Current setup works but files don't persist

### ❌ Build Fails on Vercel

**Check**:
```bash
# Test locally first
npm run build

# If successful, check Vercel logs
# Usually: missing dependencies or Node version
```

**Fix**:
1. Check package.json has all dependencies
2. Ensure no dev-only imports in production code
3. Check Vercel logs for specific error

---

## Post-Deployment

### ☐ Update Documentation
- [ ] Add your URLs to README.md
- [ ] Update FILL_IN_INFO.md with actual URLs
- [ ] Share with users!

### ☐ Monitor
- [ ] Check Railway usage (free tier limits)
- [ ] Check Vercel analytics
- [ ] Monitor error logs

### ☐ Optional Enhancements
- [ ] Add custom domain
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Add database for persistence
- [ ] Enable Vercel Analytics

---

## Your Live URLs

Fill these in after deployment:

```
Frontend (Vercel): https://__________________.vercel.app
Backend (Railway):  https://__________________.railway.app
GitHub Repo:        https://github.com/________/acestudy-app
```

---

## Quick Commands

### Update Deployment
```bash
# Make changes
git add .
git commit -m "Update: description"
git push

# Both Vercel and Railway auto-deploy!
```

### View Logs
```bash
# Railway: Dashboard → Deployments → View Logs
# Vercel: Dashboard → Deployments → Function Logs
```

### Rollback
```bash
# Vercel: Deployments → Previous → Promote to Production
# Railway: Deployments → Previous → Redeploy
```

---

## Success Criteria

Your deployment is successful when:

- ✅ Frontend loads at Vercel URL
- ✅ Backend responds at Railway URL
- ✅ Can complete onboarding
- ✅ Can upload files
- ✅ Flashcards generate
- ✅ Stats update
- ✅ No console errors
- ✅ Mobile responsive

---

## Cost Tracking

### Free Tier Limits

**Vercel**:
- 100GB bandwidth/month
- Unlimited deployments
- 100 GB-hours compute

**Railway**:
- $5 credit/month
- ~500 hours runtime
- Resets monthly

**OpenAI** (optional):
- $5 free credit (new accounts)
- ~$0.01-0.05 per session

**Total**: $0-5/month (mostly free!)

---

## Next Steps

1. ☐ Complete deployment
2. ☐ Test thoroughly
3. ☐ Share your URL!
4. ☐ Get feedback
5. ☐ Iterate and improve

---

**Ready? Start with Step 1!** 🚀

**Need help?** Check `DEPLOY_NOW.md` for detailed instructions.
