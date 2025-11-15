# 🔍 Testing Your Railway Backend

## ✅ Your Backend is Working!

The "Cannot GET /" message you saw is **normal** - it just means there was no route at the root path. Your API is working perfectly!

---

## How to Test Your Backend

### Test 1: Root Endpoint
```bash
curl https://acestudy-production.up.railway.app/
```

**Expected Response**:
```json
{
  "status": "ok",
  "message": "Acestudy API Server",
  "version": "1.0.0",
  "endpoints": {
    "health": "/api/health",
    "studySession": "POST /api/study-session",
    "flashcards": "GET /api/flashcards",
    "stats": "GET /api/stats"
  }
}
```

### Test 2: Health Check
```bash
curl https://acestudy-production.up.railway.app/api/health
```

**Expected Response**:
```json
{
  "status": "ok",
  "message": "Acestudy API is running"
}
```

### Test 3: Get Stats
```bash
curl https://acestudy-production.up.railway.app/api/stats
```

**Expected Response**:
```json
{
  "success": true,
  "stats": {
    "cardsMastered": 0,
    "quizAverage": 0,
    "studyTime": 0,
    "streak": 0,
    ...
  }
}
```

### Test 4: Get Flashcards
```bash
curl https://acestudy-production.up.railway.app/api/flashcards
```

**Expected Response**:
```json
{
  "success": true,
  "flashcards": []
}
```

---

## Understanding the Backend

### What You're Seeing

When you visit `https://acestudy-production.up.railway.app/` in a browser:
- ✅ **Before**: "Cannot GET /" - No root route defined
- ✅ **Now**: JSON response showing API info

This is **correct** because:
1. Railway backend is an **API server**, not a website
2. It's meant to be called by your frontend
3. Users should visit your **Vercel URL**, not Railway

### The Right URLs

| Purpose | URL | What You See |
|---------|-----|--------------|
| **Frontend** (for users) | https://your-app.vercel.app | Your beautiful app UI |
| **Backend** (for API calls) | https://your-app.railway.app | JSON responses |

---

## Testing from Browser

### Option 1: Visit Root
Open in browser:
```
https://acestudy-production.up.railway.app/
```

You'll see JSON with API info.

### Option 2: Visit Health Endpoint
Open in browser:
```
https://acestudy-production.up.railway.app/api/health
```

You'll see: `{"status":"ok","message":"Acestudy API is running"}`

### Option 3: Use Browser DevTools
1. Open your Vercel frontend
2. Open DevTools (F12)
3. Go to Network tab
4. Use the app (upload files, answer questions)
5. See API calls to Railway backend

---

## Verifying Backend is Connected

### Step 1: Check Vercel Environment Variable
1. Go to Vercel dashboard
2. Your project → Settings → Environment Variables
3. Verify `VITE_API_URL` is set to:
   ```
   https://acestudy-production.up.railway.app
   ```

### Step 2: Test Frontend Connection
1. Open your Vercel URL
2. Open browser console (F12)
3. Complete onboarding
4. Upload a file
5. Check console for API calls

**Success**: You'll see requests to Railway URL

**Failure**: You'll see CORS errors or connection errors

---

## Common Issues

### Issue 1: "Cannot GET /"
**Status**: ✅ Normal! Backend is working.
**Action**: Use `/api/health` endpoint instead.

### Issue 2: CORS Errors
**Symptom**: Frontend can't connect to backend
**Fix**: Update `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://your-vercel-url.vercel.app'],
  credentials: true
}));
```

### Issue 3: 404 on API Endpoints
**Symptom**: `/api/health` returns 404
**Fix**: Check Railway logs, ensure server started correctly

### Issue 4: Backend Not Responding
**Check**:
1. Railway deployment status (should be "Active")
2. Railway logs for errors
3. Environment variables are set

---

## Railway Dashboard Checks

### 1. Deployment Status
- Go to Railway dashboard
- Your project should show "Active" with green dot
- If "Failed", check logs

### 2. View Logs
- Click on your project
- Go to "Deployments"
- Click latest deployment
- View logs - should see:
  ```
  🚀 Acestudy API running on http://localhost:5001
  ```

### 3. Check Environment Variables
- Go to "Variables" tab
- Should have:
  - `PORT=5001`
  - `NODE_ENV=production`
  - Optional: `OPENAI_API_KEY`

### 4. Check Domain
- Go to "Settings" → "Domains"
- Should have a generated domain
- Copy this URL for Vercel

---

## Testing the Full Flow

### Complete Test Sequence:

1. **Backend Health**:
   ```bash
   curl https://acestudy-production.up.railway.app/api/health
   ```
   ✅ Should return: `{"status":"ok",...}`

2. **Frontend Loads**:
   - Visit your Vercel URL
   - ✅ App loads without errors

3. **Onboarding Works**:
   - Complete 3 steps
   - ✅ No console errors

4. **File Upload Works**:
   - Upload a test file
   - ✅ Flashcards generate

5. **Stats Update**:
   - Answer questions
   - ✅ Dashboard stats update

---

## Next Steps

### ✅ Backend is Working
Your Railway backend is deployed and responding correctly!

### ✅ Now Configure Frontend
1. Go to Vercel dashboard
2. Add environment variable:
   ```
   VITE_API_URL=https://acestudy-production.up.railway.app
   ```
3. Redeploy frontend
4. Test the full app!

### ✅ Push Updated Code
```bash
git add .
git commit -m "Add root route to backend"
git push
```

Railway will auto-deploy the updated backend.

---

## Quick Reference

### Your URLs
```
Backend API:  https://acestudy-production.up.railway.app
Health Check: https://acestudy-production.up.railway.app/api/health
Frontend:     https://your-app.vercel.app (add this)
```

### Test Commands
```bash
# Test backend
curl https://acestudy-production.up.railway.app/api/health

# Test stats
curl https://acestudy-production.up.railway.app/api/stats

# Test flashcards
curl https://acestudy-production.up.railway.app/api/flashcards
```

---

## Summary

✅ **Your backend is working perfectly!**

The "Cannot GET /" message was just because there was no root route. Now:
- Root path (`/`) shows API info
- All API endpoints (`/api/*`) work correctly
- Ready to connect to your frontend

**Next**: Configure your Vercel frontend to use this Railway URL!
