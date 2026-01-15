# Beginner's Step-by-Step Deployment Guide for printverse3d.co

This guide assumes you have zero experience with deployment. Follow each step carefully.

## 📋 Prerequisites Checklist

Before starting, make sure you have:
- ✅ A GitHub account (free at github.com)
- ✅ Your code is pushed to GitHub (we'll show you how if needed)
- ✅ Access to your domain registrar for printverse3d.co
- ✅ About 1-2 hours of time

---

## PART 1: Get Your Code on GitHub

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign up" in the top right
3. Fill in your email, password, and username
4. Verify your email

### Step 2: Create a New Repository on GitHub
1. After logging in, click the **"+"** icon in the top right corner
2. Select **"New repository"**
3. Name it: `printverse3d` (or any name you like)
4. Choose **"Public"** (free hosting services need public repos)
5. **DO NOT** check "Initialize with README"
6. Click **"Create repository"**

### Step 3: Push Your Code to GitHub

**If you're using Git in Terminal/Command Prompt:**

1. Open Terminal (Mac) or Command Prompt (Windows)
2. Navigate to your project folder:
   ```bash
   cd /Users/owenlevenson/3d-printing-app
   ```
3. Initialize git (if not already done):
   ```bash
   git init
   ```
4. Add all files:
   ```bash
   git add .
   ```
5. Commit:
   ```bash
   git commit -m "Initial commit"
   ```
6. Add your GitHub repository (replace YOUR_USERNAME with your GitHub username):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/printverse3d.git
   ```
7. Push to GitHub:
   ```bash
   git branch -M main
   git push -u origin main
   ```

**If you prefer using GitHub Desktop (Easier for beginners):**
1. Download GitHub Desktop from https://desktop.github.com
2. Install and open it
3. Sign in with your GitHub account
4. Click "File" > "Add Local Repository"
5. Select your project folder: `/Users/owenlevenson/3d-printing-app`
6. Click "Publish repository" button
7. Name it `printverse3d` and click "Publish repository"

---

## PART 2: Deploy Frontend to Vercel (Easiest Option)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Click **"Sign Up"** in the top right
3. Click **"Continue with GitHub"** (easiest option)
4. Authorize Vercel to access your GitHub account

### Step 2: Deploy Your Frontend
1. After logging in, click **"Add New..."** button
2. Select **"Project"**
3. Click **"Import Git Repository"**
4. Find and click on your `printverse3d` repository
5. Click **"Import"**

### Step 3: Configure Frontend Project
1. In the "Root Directory" section, click **"Edit"**
2. Select **"frontend"** folder
3. Leave other settings as default
4. **IMPORTANT**: Click **"Environment Variables"** to add one

### Step 4: Add Environment Variable (We'll come back to this)
1. Click **"Add"** next to Environment Variables
2. Name: `VITE_API_URL`
3. Value: `https://api.printverse3d.co` (you'll update this after deploying backend)
4. Click **"Save"**

**Note:** For now, you can skip this and add it later, or put a placeholder like `https://api.printverse3d.co`

### Step 5: Deploy
1. Scroll down and click **"Deploy"** button
2. Wait 2-3 minutes for deployment to complete
3. You'll see a success message with a URL like: `https://printverse3d-xxxxx.vercel.app`

### Step 6: Add Custom Domain
1. After deployment, click on your project name
2. Go to **"Settings"** tab (top menu)
3. Click **"Domains"** in the left sidebar
4. Type: `printverse3d.co` and click **"Add"**
5. Type: `www.printverse3d.co` and click **"Add"**
6. Vercel will show you DNS records you need to add

### Step 7: Update DNS for Frontend
1. Go to your domain registrar (where you bought printverse3d.co)
2. Find DNS settings (might be called "DNS Management" or "Name Servers")
3. Add these records (Vercel will show you the exact values):
   - **A Record**: 
     - Name: `@` (or leave blank)
     - Value: `76.76.21.21` (Vercel will provide the actual IP)
   - **CNAME Record**:
     - Name: `www`
     - Value: `cname.vercel-dns.com`

**Note:** DNS changes can take 5 minutes to 48 hours (usually 15-30 minutes)

---

## PART 3: Deploy Backend to Render (Free Option)

### Step 1: Create Render Account
1. Go to https://render.com
2. Click **"Get Started for Free"**
3. Click **"Continue with GitHub"**
4. Authorize Render to access your GitHub account

### Step 2: Create New Web Service
1. After logging in, click **"New +"** button (top right)
2. Select **"Web Service"**
3. Click **"Connect account"** next to your GitHub repository `printverse3d`
4. Select your repository: `printverse3d`
5. Click **"Connect"**

### Step 3: Configure Backend Service
Fill in these settings:

- **Name**: `printverse3d-backend` (or any name)
- **Region**: Choose closest to you (e.g., "Oregon (US West)")
- **Branch**: `main` (should be selected automatically)
- **Root Directory**: Type `backend` (important!)
- **Runtime**: `Python 3`
- **Build Command**: Leave blank (or `pip install -r requirements.txt`)
- **Start Command**: Type exactly: `gunicorn app:app`

### Step 4: Add Environment Variables
Scroll down to "Environment Variables" section:

1. Click **"Add Environment Variable"**
   - Key: `FLASK_ENV`
   - Value: `production`
   - Click **"Save"**

2. Click **"Add Environment Variable"** again
   - Key: `ALLOWED_ORIGINS`
   - Value: `https://printverse3d.co,https://www.printverse3d.co`
   - Click **"Save"**

### Step 5: Deploy Backend
1. Scroll down
2. Select **"Free"** plan (if available)
3. Click **"Create Web Service"**
4. Wait 5-10 minutes for deployment (first time takes longer)

### Step 6: Get Your Backend URL
1. After deployment succeeds, you'll see a URL like: `https://printverse3d-backend-xxxxx.onrender.com`
2. **Copy this URL** - you'll need it in the next step

### Step 7: Update Frontend Environment Variable
1. Go back to Vercel (where you deployed frontend)
2. Click on your project
3. Go to **"Settings"** > **"Environment Variables"**
4. Find `VITE_API_URL`
5. Click the three dots (...) and select **"Edit"**
6. Update the value to your Render backend URL: `https://printverse3d-backend-xxxxx.onrender.com`
7. Click **"Save"**
8. Go to **"Deployments"** tab
9. Click the three dots on the latest deployment and select **"Redeploy"**
10. Wait for redeployment to complete

### Step 8: Add Custom Domain for Backend (Optional but Recommended)
1. In Render, go to your service settings
2. Click **"Settings"** tab
3. Scroll to **"Custom Domains"**
4. Click **"Add Custom Domain"**
5. Type: `api.printverse3d.co`
6. Click **"Save"**
7. Render will show DNS records

### Step 9: Update DNS for Backend
Go back to your domain registrar and add:
- **CNAME Record**:
  - Name: `api`
  - Value: `your-backend-url.onrender.com` (the URL Render gave you)

---

## PART 4: Final DNS Configuration Summary

In your domain registrar's DNS settings, you should have:

```
Type    Name    Value
----    ----    -----
A       @       [IP from Vercel]
CNAME   www     cname.vercel-dns.com
CNAME   api     [Your Render URL].onrender.com
```

---

## PART 5: Testing Your Live Site

### Wait for DNS Propagation
1. DNS changes can take 15 minutes to 48 hours
2. Check if it's ready: Go to https://dnschecker.org
3. Type `printverse3d.co` and check if it shows your Vercel IP

### Test Your Site
1. Visit `https://printverse3d.co`
2. Test the navigation buttons
3. Go to Pricing and try the calculator
4. Go to Contact and submit the form
5. Open browser console (F12) and check for errors

### Common Issues and Fixes

**Problem: Site shows "Not Found"**
- Wait longer for DNS (can take up to 48 hours)
- Double-check DNS records are correct

**Problem: API calls not working**
- Check that `VITE_API_URL` is set correctly in Vercel
- Check browser console for CORS errors
- Verify backend is running in Render (green status)

**Problem: Backend shows errors**
- Check Render logs (click "Logs" tab in Render dashboard)
- Verify environment variables are set correctly
- Make sure `Root Directory` is set to `backend` in Render

---

## Alternative: Deploy Backend to Railway (Another Free Option)

If Render doesn't work for you:

### Step 1: Create Railway Account
1. Go to https://railway.app
2. Click **"Login"** > **"Login with GitHub"**

### Step 2: Create New Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your repository: `printverse3d`

### Step 3: Configure Service
1. Railway will auto-detect Python
2. Click on the service
3. Go to **"Settings"** tab
4. Set **"Root Directory"** to `backend`
5. Set **"Start Command"** to `gunicorn app:app`

### Step 4: Add Environment Variables
1. Go to **"Variables"** tab
2. Add:
   - `FLASK_ENV=production`
   - `ALLOWED_ORIGINS=https://printverse3d.co,https://www.printverse3d.co`

### Step 5: Get URL
1. Go to **"Settings"** tab
2. Scroll to **"Generate Domain"**
3. Click the button to get a URL like: `https://printverse3d-production.up.railway.app`
4. Use this URL for your frontend's `VITE_API_URL`

---

## Need Help?

1. **Vercel Documentation**: https://vercel.com/docs
2. **Render Documentation**: https://render.com/docs
3. **Railway Documentation**: https://docs.railway.app

**Common Questions:**

Q: How long does deployment take?
A: Frontend: 2-3 minutes. Backend: 5-10 minutes first time, 2-3 minutes for updates.

Q: Is it free?
A: Yes! Vercel and Render both have generous free tiers that should work for your site.

Q: Do I need to know how to code to deploy?
A: No! Just follow these steps exactly.

Q: Can I update my site after deployment?
A: Yes! Just push changes to GitHub, and both services will automatically redeploy.

---

## Quick Reference Checklist

- [ ] Code pushed to GitHub
- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Render/Railway
- [ ] Environment variables set correctly
- [ ] Custom domains added
- [ ] DNS records updated
- [ ] Site tested and working

Good luck! 🚀
