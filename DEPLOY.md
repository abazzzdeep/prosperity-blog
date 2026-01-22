# 🚀 Quick Deploy to Vercel

## Fastest Way (2 minutes):

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy (run from project root)
vercel

# 3. Deploy to production
vercel --prod
```

You'll get a live URL like: `https://prosperity-blog-xyz.vercel.app`

## Or Use the Automated Script:

```bash
./deploy.sh
```

## Or Deploy via GitHub:

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

## ⚙️ Important: Environment Variables

After deployment, add these in Vercel Dashboard → Settings → Environment Variables:

- `DATABASE_URL` - Your PostgreSQL connection string
- `SESSION_SECRET` - Random secret key
- `NODE_ENV` - Set to "production"

## 📚 Full Guide

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 🆘 Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

**That's it!** Your blog will be live in minutes. 🎉
