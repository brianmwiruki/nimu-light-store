---
description: Deploy the application to Vercel (production or preview)
---

# Deploy to Vercel

This workflow deploys the Nimu Apparels store to Vercel using the CLI.

## Prerequisites
- Vercel CLI installed globally (`npm install -g vercel`)
- Project already linked (`.vercel/project.json` exists)
- Vercel token available in `.env.local` or the config

## Steps

### 1. Build the project locally to check for errors
// turbo
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && npm run build
```

### 2a. Deploy to PRODUCTION
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel --prod --yes
```

### 2b. Deploy a PREVIEW (use this for testing before production)
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel --yes
```

### 3. Verify the deployment
After deploying, the CLI will output the deployment URL. Open it in the browser to verify everything works.
