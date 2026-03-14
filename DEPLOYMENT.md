# Quiz App - Vercel Deployment Guide

## Deployment Steps

### 1. Push Code to GitHub

```bash
git add .
git commit -m "Setup Vercel deployment"
git push origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `./client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3. Set Environment Variables

In Vercel project settings, add these environment variables:

**Required Environment Variables:**

| Name | Value | Description |
|------|-------|-------------|
| `DATABASE_URL` | Your NeonDB connection string | PostgreSQL database |
| `GOOGLE_CLIENT_ID` | Your Google OAuth Client ID | Google login |
| `GOOGLE_CLIENT_SECRET` | Your Google OAuth Client Secret | Google login |
| `GROQ_API_KEY` | Your Groq API key | AI Chatbot |
| `GROQ_MODEL` | `llama-3.1-8b-instant` | AI Model |
| `SESSION_SECRET` | Any random secure string | Session encryption |
| `CLIENT_URL` | Your Vercel app URL | CORS |
| `NODE_ENV` | `production` | Environment |

**Get Groq API Key:**
1. Visit https://console.groq.com/keys
2. Create a new API key
3. Copy and add to Vercel

4. **Deploy**

### 4. Google OAuth Setup

Update your Google OAuth callback URL in Google Cloud Console:
```
https://your-app.vercel.app/auth/google/callback
```

### 5. Database Schema

Make sure your NeonDB has the required tables. Run locally:
```bash
npm run db:init
```

## API Endpoints

All API endpoints are available at:
- `https://your-app.vercel.app/auth/*`
- `https://your-app.vercel.app/api/*`
- `https://your-app.vercel.app/health`

## Local Development

```bash
# Install all dependencies
npm run install:all

# Run both client and server
npm run dev
```

## Troubleshooting

### 500 Internal Server Error
- Check Vercel logs: `vercel logs`
- Ensure all environment variables are set
- Check Groq API key is valid

### Build Fails
- Check that all dependencies are installed
- Verify `vercel.json` configuration

### API Calls Fail
- Ensure environment variables are set correctly
- Check CORS settings in `server/api.js`

### Session Issues
- Verify DATABASE_URL is correct
- Check that the `session` table exists in your database
