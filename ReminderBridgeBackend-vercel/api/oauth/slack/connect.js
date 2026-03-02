/** Start Slack OAuth - redirects user to Slack */
export default function handler(req, res) {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/slack/callback`;

  const clientId = process.env.SLACK_CLIENT_ID;
  const scope = 'channels:history,channels:read,groups:history,groups:read,reactions:write,users:read';
  const state = Math.random().toString(36).slice(2) + Date.now().toString(36);

  const authUrl = `https://slack.com/oauth/v2/authorize?client_id=${clientId}&scope=${encodeURIComponent(scope)}&redirect_uri=${encodeURIComponent(redirectUri)}&state=${state}`;

  res.redirect(302, authUrl);
}
