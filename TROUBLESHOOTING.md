# Troubleshooting Guide

Common issues and how to fix them.

## Frontend Issues

### Error: "Failed to fetch" or "Network Error"
**What it means:** Your frontend can't connect to your backend.

**How to fix:**
1. Check if `VITE_API_URL` is set in Vercel
2. Go to Vercel > Your Project > Settings > Environment Variables
3. Make sure `VITE_API_URL` has your Render/Railway backend URL
4. Make sure it starts with `https://` not `http://`
5. Redeploy your frontend (Deployments tab > Redeploy)

### Error: "404 Not Found" on your domain
**What it means:** DNS hasn't propagated yet or is set incorrectly.

**How to fix:**
1. Wait 15-30 minutes (DNS can take up to 48 hours)
2. Check DNS at https://dnschecker.org - enter `printverse3d.co`
3. Verify DNS records in your domain registrar match Vercel's instructions
4. Make sure A record points to Vercel's IP address

### Error: "CORS policy blocked"
**What it means:** Backend isn't allowing requests from your domain.

**How to fix:**
1. Go to Render/Railway backend settings
2. Check environment variable `ALLOWED_ORIGINS`
3. Make sure it includes: `https://printverse3d.co,https://www.printverse3d.co`
4. Redeploy backend if you changed it

---

## Backend Issues

### Error in Render: "Module not found: gunicorn"
**What it means:** Gunicorn isn't installed.

**How to fix:**
1. Check `backend/requirements.txt` has `gunicorn==21.2.0`
2. Push changes to GitHub
3. Render will automatically rebuild

### Error: "502 Bad Gateway"
**What it means:** Backend isn't starting correctly.

**How to fix:**
1. Check Render logs (Logs tab in Render dashboard)
2. Look for error messages
3. Common issues:
   - Wrong root directory (should be `backend`)
   - Wrong start command (should be `gunicorn app:app`)
   - Missing environment variables

### Error: Backend keeps crashing/restarting
**What it means:** Backend has an error in the code.

**How to fix:**
1. Check Render logs for the exact error message
2. Common causes:
   - Syntax error in `app.py`
   - Missing import
   - Port binding issue
3. Test backend locally first before deploying

---

## DNS Issues

### Domain shows "Not Connected" in Vercel
**What it means:** DNS records aren't set up correctly.

**How to fix:**
1. Go to your domain registrar
2. Find DNS settings
3. Add the exact records Vercel shows you:
   - A record for `@`
   - CNAME record for `www`
4. Wait 15-30 minutes
5. Check Vercel dashboard - status should change to "Valid"

### Domain works but shows old site
**What it means:** Browser cache or DNS cache.

**How to fix:**
1. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
2. Try incognito/private browsing mode
3. Wait for DNS cache to clear (can take a few hours)
4. Use https://dnschecker.org to verify DNS globally

---

## Environment Variable Issues

### Frontend can't find backend API
**How to check:**
1. Open your live site (printverse3d.co)
2. Press F12 to open browser console
3. Look for API calls in Network tab
4. See if they're going to the right URL

**How to fix:**
1. In Vercel, go to Settings > Environment Variables
2. Verify `VITE_API_URL` is correct
3. Make sure it's added to **Production** environment
4. Redeploy after changing environment variables

### Backend rejects requests
**How to check:**
1. Check Render logs
2. Look for CORS errors

**How to fix:**
1. In Render, go to Environment Variables
2. Check `ALLOWED_ORIGINS` includes:
   - `https://printverse3d.co`
   - `https://www.printverse3d.co`
   - `http://localhost:5173` (for local testing)

---

## Common Configuration Mistakes

### ❌ Wrong Root Directory
- **Frontend in Vercel:** Should be `frontend` (not root)
- **Backend in Render:** Should be `backend` (not root)

### ❌ Wrong Start Command
- **Backend:** Should be `gunicorn app:app` (not `python app.py`)
- Make sure gunicorn is in requirements.txt

### ❌ Missing Environment Variables
- **Frontend:** Must have `VITE_API_URL`
- **Backend:** Must have `FLASK_ENV=production` and `ALLOWED_ORIGINS`

### ❌ Wrong API URL Format
- ✅ Correct: `https://your-backend.onrender.com`
- ❌ Wrong: `http://your-backend.onrender.com` (missing 's' in https)
- ❌ Wrong: `your-backend.onrender.com` (missing https://)

---

## Testing Your Deployment

### Step 1: Test Backend Directly
1. Visit: `https://your-backend-url.onrender.com/api/hello`
2. Should see: `{"message": "Hello from PrintVerse3D API!"}`
3. If you get an error, backend isn't working

### Step 2: Test Frontend
1. Visit: `https://printverse3d.co`
2. Open browser console (F12)
3. Check for errors (red text)
4. Go to Network tab
5. Try clicking buttons and see if API calls are made

### Step 3: Test Full Flow
1. Go to Pricing page
2. Fill in calculator form
3. Click "Calculate Price"
4. Should see price update (if it doesn't, check console for errors)

---

## Getting Help

### Where to Check Logs
- **Vercel:** Project > Deployments > Click on deployment > View logs
- **Render:** Your service > Logs tab
- **Browser:** Press F12 > Console tab (for frontend errors)

### What Information to Provide if Asking for Help
1. Error message (exact text)
2. Where you see it (browser console, Vercel logs, Render logs)
3. What you were doing when it happened
4. Screenshot if possible

### Useful Tools
- **DNS Checker:** https://dnschecker.org (check DNS propagation)
- **SSL Checker:** https://www.ssllabs.com/ssltest/ (check SSL certificate)
- **Website Speed Test:** https://pagespeed.web.dev/ (test site performance)

---

## Still Stuck?

1. Double-check the [BEGINNER_DEPLOYMENT_GUIDE.md](./BEGINNER_DEPLOYMENT_GUIDE.md)
2. Make sure you followed every step exactly
3. Check that all environment variables are set correctly
4. Verify DNS records are correct
5. Wait a bit longer (DNS can take time)

Good luck! 🚀
