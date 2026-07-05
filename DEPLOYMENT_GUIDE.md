# Deployment Guide

## 1. Frontend (Vercel)

1. Push the project to GitHub.
2. Open Vercel and create a new project.
3. Select this repository.
4. Set the project root to the repository root.
5. Use these settings:
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
6. Add environment variable:
   - VITE_API_BASE_URL=https://your-backend-url.vercel.app/api
7. Deploy.

## 2. Backend (Vercel)

1. Create another Vercel project.
2. Select the same repository.
3. Set the project root to backend.
4. Use these settings:
   - Framework Preset: Other / Python
   - Build Command: (leave empty)
5. Add environment variables:
   - OPENWEATHER_API_KEY=your_key_here
   - FLASK_ENV=production
6. Deploy.

## 3. Update frontend API URL

After backend deployment, replace the placeholder in vercel.json and the frontend environment variable with the real backend URL.
