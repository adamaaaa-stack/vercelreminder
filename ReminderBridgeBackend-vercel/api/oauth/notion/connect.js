/** Start Notion OAuth */
export default function handler(req, res) {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/notion/callback`;

  const clientId = process.env.NOTION_CLIENT_ID;
  const state = Math.random().toString(36).slice(2) + Date.now().toString(36);

  const authUrl = `https://api.notion.com/v1/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&state=${state}`;

  res.redirect(302, authUrl);
}
