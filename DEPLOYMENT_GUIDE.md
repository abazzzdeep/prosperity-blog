# Prosperity Blog - Vercel Deployment Guide

## Quick Deployment Steps

### Method 1: Vercel CLI (Recommended - Fastest)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to your project directory:**
   ```bash
   cd Prosperity-Blog
   ```

3. **Login to Vercel:**
   ```bash
   vercel login
   ```

4. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Press Enter to accept defaults
   - Your site will be deployed and you'll get a live URL!

5. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub + Vercel Dashboard (Most Popular)

1. **Push your code to GitHub:**
   - Create a new repository on GitHub
   - Initialize git (if not already done):
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/prosperity-blog.git
     git push -u origin main
     ```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Other
     - Build Command: `npm run build`
     - Output Directory: `dist/public`
     - Install Command: `npm install`
   - Click "Deploy"

3. **Get your live URL:**
   - Once deployment completes, you'll see your live URL
   - Example: `https://prosperity-blog-xyz.vercel.app`

### Method 3: Vercel Dashboard (Direct Upload)

1. **Build your project locally:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload to Vercel:**
   - Go to https://vercel.com
   - Drag and drop your `dist` folder
   - Or click "Add New" → "Project" → "Import From"

## Important Configuration

### Database Setup (If using PostgreSQL)

Your app uses PostgreSQL. You'll need to set up a database:

1. **Recommended Database Providers:**
   - Vercel Postgres (easiest integration)
   - Neon (serverless Postgres)
   - Supabase
   - Railway

2. **Add Database URL to Vercel:**
   - Go to your project on Vercel
   - Settings → Environment Variables
   - Add: `DATABASE_URL` with your database connection string

### Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

```
DATABASE_URL=your_database_connection_string
NODE_ENV=production
SESSION_SECRET=your_random_secret_key
```

## Project Structure

```
Prosperity-Blog/
├── client/          # Frontend React app
├── server/          # Backend Express server
├── api/             # Vercel serverless functions
├── dist/            # Build output
└── vercel.json      # Vercel configuration
```

## Troubleshooting

### Issue: "Build failed"
- Check that all dependencies are in `package.json`
- Ensure Node.js version compatibility (add to package.json):
  ```json
  "engines": {
    "node": ">=18.x"
  }
  ```

### Issue: "API routes not working"
- Make sure `vercel.json` is configured correctly
- Check that API routes are in the `api/` directory

### Issue: "Database connection failed"
- Verify DATABASE_URL environment variable is set
- Ensure database accepts connections from Vercel's IP ranges
- For development, use connection pooling

## Post-Deployment

1. **Custom Domain:**
   - Go to Project Settings → Domains
   - Add your custom domain

2. **Monitor Performance:**
   - Check Analytics in Vercel Dashboard
   - Set up error tracking (Sentry, etc.)

3. **Continuous Deployment:**
   - Every git push to main branch will auto-deploy
   - Pull requests get preview deployments

## Alternative: Deploy as Static Site + External API

If you want to separate frontend and backend:

1. Deploy frontend to Vercel (just the `client` folder)
2. Deploy backend to:
   - Railway.app
   - Render.com
   - Heroku
   - DigitalOcean App Platform

## Quick Commands Reference

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Development deployment
vercel

# Production deployment
vercel --prod

# Check deployment status
vercel ls

# View logs
vercel logs [deployment-url]

# Remove a deployment
vercel rm [deployment-name]
```

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- Check deployment logs in Vercel Dashboard

## Expected Result

After successful deployment, you'll get:
- Live URL: `https://your-project-name.vercel.app`
- Automatic HTTPS
- Global CDN
- Automatic previews for PRs

Good luck with your deployment! 🚀
