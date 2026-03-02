/** Start Microsoft To Do OAuth */
export default function handler(req, res) {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/mstodo/callback`;

  const clientId = process.env.MSTODO_CLIENT_ID;
  const scope = 'Tasks.ReadWrite offline_access';
  const state = Math.random().toString(36).slice(2) + Date.now().toString(36);

  const authUrl = `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${clientId}&scope=${encodeURIComponent(scope)}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&state=${state}`;

  res.redirect(302, authUrl);
}
