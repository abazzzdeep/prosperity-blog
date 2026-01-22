#!/bin/bash

echo "🚀 Prosperity Blog - Quick Vercel Deployment Script"
echo "=================================================="
echo ""

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null
then
    echo "📦 Vercel CLI not found. Installing..."
    npm install -g vercel
else
    echo "✅ Vercel CLI is already installed"
fi

echo ""
echo "🔐 Logging in to Vercel..."
vercel login

echo ""
echo "📋 Checking if .env file exists for environment variables..."
if [ -f .env ]; then
    echo "✅ Found .env file"
    echo "⚠️  Remember to add these environment variables to Vercel Dashboard!"
    echo "   Go to: Settings → Environment Variables"
else
    echo "⚠️  No .env file found. Make sure to set environment variables in Vercel Dashboard"
fi

echo ""
echo "🏗️  Starting deployment..."
echo "   This will create a preview deployment first"
vercel

echo ""
echo "✅ Preview deployment complete!"
echo ""
read -p "Deploy to production? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]
then
    echo "🚀 Deploying to production..."
    vercel --prod
    echo ""
    echo "🎉 Production deployment complete!"
else
    echo "👍 Preview deployment ready. Deploy to production anytime with: vercel --prod"
fi

echo ""
echo "=================================================="
echo "✨ Deployment process finished!"
echo "Check your Vercel dashboard for the live URL"
echo "=================================================="
