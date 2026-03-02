/** Microsoft To Do OAuth callback */
export default async function handler(req, res) {
  const { code, error } = req.query;

  if (error) {
    res.redirect(302, `reminderbridge://oauth-callback/mstodo?error=${encodeURIComponent(error)}`);
    return;
  }

  if (!code) {
    res.status(400).send('Missing authorization code');
    return;
  }

  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/mstodo/callback`;

  const clientId = process.env.MSTODO_CLIENT_ID;
  const clientSecret = process.env.MSTODO_CLIENT_SECRET;

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    code,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  });

  const response = await fetch('https://login.microsoftonline.com/common/oauth2/v2.0/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const data = await response.json();

  if (!data.access_token) {
    const err = data.error_description || data.error || 'Failed to get access token';
    res.redirect(302, `reminderbridge://oauth-callback/mstodo?error=${encodeURIComponent(err)}`);
    return;
  }

  let redirectUrl = `reminderbridge://oauth-callback/mstodo?access_token=${encodeURIComponent(data.access_token)}`;
  if (data.refresh_token) {
    redirectUrl += `&refresh_token=${encodeURIComponent(data.refresh_token)}`;
  }
  res.redirect(302, redirectUrl);
}
