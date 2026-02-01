# Snowboard Ready - 6 Week Fitness App

A mobile-friendly fitness tracking app to get you ready for the slopes!

## Quick Deploy to Vercel (Recommended - Free)

### Option 1: Deploy via GitHub (Easiest)

1. **Push to GitHub:**
   - Create a new repository on [github.com](https://github.com/new)
   - Push this folder to your repo:
   ```bash
   cd snowboard-fitness-app
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/snowboard-fitness-app.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New Project"
   - Import your `snowboard-fitness-app` repository
   - Click "Deploy" (Vercel auto-detects Vite settings)
   - Your app will be live at `snowboard-fitness-app.vercel.app`!

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `cd snowboard-fitness-app && vercel`
3. Follow the prompts - your app will be deployed!

## Add to Phone Home Screen

Once deployed, open the URL on your phone and:

- **iPhone:** Tap Share → "Add to Home Screen"
- **Android:** Tap menu (3 dots) → "Add to Home Screen"

This gives you an app-like icon for quick access!

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Features

- 6-week progressive training program
- Daily workout schedules
- Exercise tracking with completion status
- Progress visualization with charts
- Mobile-optimized design
- Works offline once loaded
