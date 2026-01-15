# Quick Deployment Checklist

Use this checklist to track your deployment progress.

## Before You Start
- [ ] GitHub account created
- [ ] Domain `printverse3d.co` purchased and you have access to DNS settings
- [ ] Code is ready to deploy

## Part 1: GitHub Setup
- [ ] Code pushed to GitHub repository
- [ ] Repository is set to **Public** (required for free hosting)

## Part 2: Frontend (Vercel)
- [ ] Vercel account created (github.com integration)
- [ ] Repository imported to Vercel
- [ ] Root directory set to `frontend`
- [ ] Environment variable `VITE_API_URL` added (placeholder for now)
- [ ] Site deployed successfully
- [ ] Custom domain `printverse3d.co` added
- [ ] Custom domain `www.printverse3d.co` added

## Part 3: Backend (Render)
- [ ] Render account created (github.com integration)
- [ ] New Web Service created
- [ ] Root directory set to `backend`
- [ ] Start command set to `gunicorn app:app`
- [ ] Environment variable `FLASK_ENV=production` added
- [ ] Environment variable `ALLOWED_ORIGINS` added with your domains
- [ ] Backend deployed successfully
- [ ] Backend URL copied (you'll need this)

## Part 4: Connect Frontend to Backend
- [ ] Frontend environment variable `VITE_API_URL` updated with backend URL
- [ ] Frontend redeployed after updating environment variable

## Part 5: DNS Configuration
- [ ] Logged into domain registrar (where you bought the domain)
- [ ] Found DNS settings / DNS Management
- [ ] Added A record for `@` pointing to Vercel IP
- [ ] Added CNAME record for `www` pointing to Vercel
- [ ] Added CNAME record for `api` pointing to Render backend URL
- [ ] Saved DNS changes

## Part 6: Custom Domain for Backend (Optional)
- [ ] Custom domain `api.printverse3d.co` added in Render
- [ ] DNS records from Render added to domain registrar

## Part 7: Testing
- [ ] Waited 15-30 minutes for DNS propagation
- [ ] Tested `https://printverse3d.co` (frontend loads)
- [ ] Tested `https://api.printverse3d.co/api/hello` (backend responds)
- [ ] Tested navigation buttons on site
- [ ] Tested pricing calculator
- [ ] Tested contact form
- [ ] Checked browser console for errors (F12)

## Troubleshooting
If something doesn't work:
- [ ] Checked Vercel deployment logs
- [ ] Checked Render deployment logs
- [ ] Verified all environment variables are set correctly
- [ ] Checked DNS records are correct using dnschecker.org
- [ ] Verified backend is running (green status in Render)
- [ ] Cleared browser cache and tried again

## ✅ All Done!
Your site should now be live at https://printverse3d.co!

---

**Need help?** Refer to `BEGINNER_DEPLOYMENT_GUIDE.md` for detailed step-by-step instructions.
