# ReminderBridge Backend (Vercel)

Serverless OAuth backend for ReminderBridge. Deploy to Vercel in one click.

## Deploy to Vercel

### 1. Push this folder to GitHub (or use Vercel CLI)

```bash
cd ReminderBridgeBackend-vercel
git init
git add .
git commit -m "OAuth backend"
# Create a repo on GitHub and push
```

### 2. Import in Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo (or drag & drop this folder)
3. Click **Deploy**

### 3. Add environment variables

In your Vercel project: **Settings → Environment Variables**

| Name | Value |
|------|--------|
| `SLACK_CLIENT_ID` | Your Slack Client ID |
| `SLACK_CLIENT_SECRET` | Your Slack Client Secret |
| `NOTION_CLIENT_ID` | (optional) Notion Client ID |
| `NOTION_CLIENT_SECRET` | (optional) Notion Client Secret |
| `MSTODO_CLIENT_ID` | (optional) Microsoft App ID |
| `MSTODO_CLIENT_SECRET` | (optional) Microsoft Client Secret |

Redeploy after adding secrets.

### 4. Configure the Mac app

Your backend URL will be: **`https://your-project.vercel.app/api`**

In ReminderBridge Mac app, set the backend URL to that (including `/api`).  
You can add a field in Settings → Integrations, or it will use the default until you set it.

### 5. Configure Slack

In [api.slack.com/apps](https://api.slack.com/apps) → your app → **OAuth & Permissions**:

- **Redirect URL:** `https://your-project.vercel.app/api/oauth/slack/callback`

## API routes

| Path | Description |
|------|-------------|
| `/api/health` | Health check |
| `/api/oauth/slack/connect` | Start Slack OAuth |
| `/api/oauth/slack/callback` | Slack callback |
| `/api/oauth/notion/connect` | Start Notion OAuth |
| `/api/oauth/notion/callback` | Notion callback |
| `/api/oauth/mstodo/connect` | Start Microsoft To Do OAuth |
| `/api/oauth/mstodo/callback` | Microsoft To Do callback |

## Local dev

```bash
npm i -g vercel
vercel dev
```

Add a `.env` with your `SLACK_CLIENT_ID`, `SLACK_CLIENT_SECRET`, etc.  
Use `http://localhost:3000/api` as the backend URL in the app when testing locally.
