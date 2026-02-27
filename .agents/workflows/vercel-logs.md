---
description: View Vercel deployment logs and debug deployment issues
---

# View Vercel Deployment Logs

This workflow retrieves deployment logs from Vercel for debugging issues.

## Steps

### 1. List recent deployments to find the one you need
// turbo
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel list 2>&1 | head -20
```

### 2. Inspect a specific deployment (replace URL with the deployment URL from step 1)
// turbo
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel inspect <DEPLOYMENT_URL>
```

### 3. View build logs for a deployment (replace URL with the deployment URL)
// turbo
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel logs <DEPLOYMENT_URL> 2>&1 | tail -100
```

### 4. View runtime/serverless function logs (live tail)
```bash
cd /Users/bryan/Documents/Office/Work/Store1/nimu-light && vercel logs <DEPLOYMENT_URL> --follow
```

## Notes
- Replace `<DEPLOYMENT_URL>` with the actual deployment URL from `vercel list`
- Use `--follow` to stream logs in real-time (useful for debugging runtime errors)
- The most recent production deployment is typically what you want to check first
