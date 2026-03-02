/** Slack OAuth callback - exchange code for token, redirect to app */
export default async function handler(req, res) {
  const { code, error } = req.query;

  if (error) {
    res.redirect(302, `reminderbridge://oauth-callback/slack?error=${encodeURIComponent(error)}`);
    return;
  }

  if (!code) {
    res.status(400).send('Missing authorization code');
    return;
  }

  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.BASE_URL || 'http://localhost:3000';
  const redirectUri = `${baseUrl}/api/oauth/slack/callback`;

  const clientId = process.env.SLACK_CLIENT_ID;
  const clientSecret = process.env.SLACK_CLIENT_SECRET;

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    code,
    redirect_uri: redirectUri,
  });

  const response = await fetch('https://slack.com/api/oauth.v2.access', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const data = await response.json();

  if (!data.ok || !data.access_token) {
    const err = data.error || 'Failed to get access token';
    res.redirect(302, `reminderbridge://oauth-callback/slack?error=${encodeURIComponent(err)}`);
    return;
  }

  res.redirect(302, `reminderbridge://oauth-callback/slack?access_token=${encodeURIComponent(data.access_token)}`);
}
