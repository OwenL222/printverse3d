# PrintVerse3D - 3D Printing Services Website

A modern web application for a 3D printing service business, built with React and Flask.

> **🚀 Ready to deploy?** Start with **[START_HERE.md](./START_HERE.md)** for a guided path to getting your site live at `printverse3d.co`!

## Features

- 🏠 **Home Page**: Welcome page with service highlights
- 🛠️ **Services Page**: Display of available 3D printing services
- 🖼️ **Gallery Page**: Showcase of completed projects
- 💰 **Pricing Calculator**: Interactive tool to estimate project costs
- 📧 **Contact Form**: Customer inquiry submission system

## Tech Stack

### Frontend
- React 19
- Vite
- Modern CSS with gradients and animations

### Backend
- Flask (Python)
- Flask-CORS for API access
- RESTful API design

## Project Structure

```
3d-printing-app/
├── frontend/          # React application
│   ├── src/
│   │   ├── App.jsx    # Main application component
│   │   ├── App.css    # Styles
│   │   └── config.js  # API configuration
│   └── package.json
├── backend/           # Flask API
│   ├── app.py        # Main Flask application
│   └── requirements.txt
└── DEPLOYMENT.md     # Deployment guide
```

## Local Development

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`

### Backend Setup

```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend will run on `http://localhost:5001`

## Deployment

**👉 New to deployment?** Start with the **[BEGINNER_DEPLOYMENT_GUIDE.md](./BEGINNER_DEPLOYMENT_GUIDE.md)** - it has step-by-step instructions with screenshots descriptions!

**For experienced users:** See [DEPLOYMENT.md](./DEPLOYMENT.md) for a technical overview.

**Quick checklist:** Use [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) to track your progress.

### Quick Summary:
1. Push code to GitHub
2. Deploy frontend to Vercel (free)
3. Deploy backend to Render or Railway (free)
4. Configure DNS records
5. Set environment variables
6. Test your live site!

## Environment Variables

### Frontend
- `VITE_API_URL`: Backend API URL (e.g., `https://api.printverse3d.co`)

### Backend
- `FLASK_ENV`: Environment (`development` or `production`)
- `PORT`: Server port (default: 5001)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed CORS origins

## API Endpoints

- `GET /api/hello` - Health check
- `GET /api/materials` - Get available materials
- `GET /api/projects` - Get project gallery
- `GET /api/services` - Get service listings
- `POST /api/calculate-price` - Calculate project price
- `POST /api/contact` - Submit contact form

## License

© 2024 PrintVerse3D. All rights reserved.
