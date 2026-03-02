/** Notion OAuth callback */
export default async function handler(req, res) {
  const { code, error } = req.query;

  if (error) {
    res.redirect(302, `reminderbridge://oauth-callback/notion?error=${encodeURIComponent(error)}`);
    return;
  }

  if (!code) {
    res.status(400).send('Missing authorization code');
    return;
  }

  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/notion/callback`;

  const clientId = process.env.NOTION_CLIENT_ID;
  const clientSecret = process.env.NOTION_CLIENT_SECRET;
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch('https://api.notion.com/v1/oauth/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${credentials}`,
    },
    body: JSON.stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
    }),
  });

  const data = await response.json();

  if (!data.access_token) {
    const err = data.error || 'Failed to get access token';
    res.redirect(302, `reminderbridge://oauth-callback/notion?error=${encodeURIComponent(err)}`);
    return;
  }

  res.redirect(302, `reminderbridge://oauth-callback/notion?access_token=${encodeURIComponent(data.access_token)}`);
}
