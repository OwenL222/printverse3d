# Deployment Guide for printverse3d.co

This guide will help you deploy your PrintVerse3D application to your custom domain `printverse3d.co`.

## Architecture Options

You have two main deployment options:

### Option 1: Separate Frontend and Backend (Recommended)

- **Frontend**: Deploy to Vercel/Netlify at `https://printverse3d.co`
- **Backend**: Deploy to Railway/Render at `https://api.printverse3d.co`

### Option 2: Same Domain

- **Frontend & Backend**: Deploy both to the same domain with API routes proxied

## Deployment Steps

### Frontend Deployment (Vercel/Netlify)

#### Option A: Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy the frontend**:
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variables in Vercel Dashboard**:
   - Go to your project settings in Vercel
   - Navigate to Environment Variables
   - Add: `VITE_API_URL=https://api.printverse3d.co` (or your backend URL)

4. **Configure Custom Domain**:
   - Go to Project Settings > Domains
   - Add `printverse3d.co` and `www.printverse3d.co`
   - Update your DNS records as instructed by Vercel

#### Option B: Deploy to Netlify

1. **Install Netlify CLI** (if not already installed):
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy the frontend**:
   ```bash
   cd frontend
   netlify deploy --prod
   ```

3. **Set Environment Variables in Netlify Dashboard**:
   - Go to Site settings > Environment variables
   - Add: `VITE_API_URL=https://api.printverse3d.co` (or your backend URL)

4. **Configure Custom Domain**:
   - Go to Domain settings
   - Add custom domain `printverse3d.co`
   - Update your DNS records as instructed by Netlify

### Backend Deployment (Railway/Render)

#### Option A: Deploy to Railway

1. **Sign up/Login to Railway**:
   - Visit https://railway.app
   - Connect your GitHub account

2. **Create a New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository and select the `backend` folder

3. **Configure Environment Variables**:
   - In Railway project settings, add:
     - `FLASK_ENV=production`
     - `PORT=5001` (or let Railway assign it)
     - `ALLOWED_ORIGINS=https://printverse3d.co,https://www.printverse3d.co`

4. **Get Your Backend URL**:
   - Railway will provide a URL like `https://your-app.railway.app`
   - Update your frontend's `VITE_API_URL` to this URL

5. **Set Up Custom Domain** (Optional):
   - In Railway, go to Settings > Networking
   - Add custom domain `api.printverse3d.co`
   - Update DNS records to point to Railway's provided address

#### Option B: Deploy to Render

1. **Sign up/Login to Render**:
   - Visit https://render.com
   - Connect your GitHub account

2. **Create a New Web Service**:
   - Click "New +" > "Web Service"
   - Connect your repository
   - Set:
     - Build Command: `pip install -r requirements.txt`
     - Start Command: `gunicorn app:app`
     - Root Directory: `backend`

3. **Configure Environment Variables**:
   - Add:
     - `FLASK_ENV=production`
     - `ALLOWED_ORIGINS=https://printverse3d.co,https://www.printverse3d.co`

4. **Get Your Backend URL**:
   - Render will provide a URL like `https://your-app.onrender.com`
   - Update your frontend's `VITE_API_URL` to this URL

5. **Set Up Custom Domain**:
   - In Render, go to Settings > Custom Domains
   - Add `api.printverse3d.co`
   - Update DNS records as instructed

## DNS Configuration

You'll need to configure DNS records with your domain registrar:

### For Frontend (printverse3d.co):
- **A Record** or **CNAME**: Point to your frontend hosting provider
  - Vercel: Use their provided DNS values
  - Netlify: Use their provided DNS values

### For Backend (api.printverse3d.co):
- **CNAME Record**: Point `api` subdomain to your backend hosting provider
  - Railway: `your-app.railway.app`
  - Render: `your-app.onrender.com`

### Example DNS Records:

```
Type    Name    Value
----    ----    -----
A       @       [Vercel/Netlify IP]
CNAME   www     cname.vercel-dns.com (or Netlify equivalent)
CNAME   api     your-app.railway.app (or Render URL)
```

## SSL/HTTPS

Both Vercel, Netlify, Railway, and Render provide free SSL certificates automatically. Once your DNS is configured correctly, SSL will be set up automatically.

## Testing Deployment

After deployment:

1. Visit `https://printverse3d.co` to see your frontend
2. Test API endpoints at `https://api.printverse3d.co/api/hello`
3. Check browser console for any CORS or API connection errors
4. Test all buttons and forms to ensure they work correctly

## Troubleshooting

### CORS Errors
- Ensure `ALLOWED_ORIGINS` in backend includes your production domain
- Check that frontend `VITE_API_URL` is correctly set

### API Connection Issues
- Verify backend URL is correct in frontend environment variables
- Check backend logs for errors
- Ensure backend is running and accessible

### Domain Not Loading
- Wait for DNS propagation (can take up to 48 hours, usually much faster)
- Check DNS records are correctly configured
- Verify SSL certificate is issued (check SSL Labs: https://www.ssllabs.com/ssltest/)

## Environment Variables Summary

### Frontend (.env or hosting platform):
```
VITE_API_URL=https://api.printverse3d.co
```

### Backend (.env or hosting platform):
```
FLASK_ENV=production
PORT=5001
ALLOWED_ORIGINS=https://printverse3d.co,https://www.printverse3d.co
```

## Need Help?

- Check hosting provider documentation:
  - Vercel: https://vercel.com/docs
  - Netlify: https://docs.netlify.com
  - Railway: https://docs.railway.app
  - Render: https://render.com/docs
