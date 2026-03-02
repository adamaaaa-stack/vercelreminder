/** Root - show info and redirect to health */
export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/html');
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>ReminderBridge OAuth Backend</title></head>
      <body style="font-family: system-ui; max-width: 600px; margin: 2rem auto; padding: 1rem;">
        <h1>ReminderBridge OAuth Backend</h1>
        <p>Backend is running. Use this URL in the Mac app (Settings → Integrations → Backend URL):</p>
        <p><strong>${req.headers['x-forwarded-proto'] || 'https'}://${req.headers['x-vercel-deployment-url'] || req.headers.host}/api</strong></p>
        <p><a href="/api/health">/api/health</a> — Health check</p>
        <p><a href="/api/oauth/slack/connect">/api/oauth/slack/connect</a> — Start Slack OAuth</p>
      </body>
    </html>
  `);
}
