const DISCORD_TOKEN_URL = "https://discord.com/api/oauth2/token";

module.exports = async function handler(req, res) {
  const { code, state, error } = req.query;
  res.setHeader("Cache-Control", "no-store");

  if (error || !code) {
    res.status(400).setHeader("Content-Type", "text/html");
    return res.send(`<h1>Authorization Failed</h1><p>${error || "No code provided"}</p>`);
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const redirectUri = process.env.DISCORD_REDIRECT_URI;
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

  try {
    const tokenRes = await fetch(DISCORD_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "authorization_code",
        code: Array.isArray(code) ? code[0] : code,
        redirect_uri: redirectUri
      })
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok || !tokenData.access_token) {
      res.status(400).setHeader("Content-Type", "text/html");
      return res.send(`<h1>Token Exchange Failed</h1><p>${JSON.stringify(tokenData)}</p>`);
    }

    // Token ko Discord Webhook par bhejo (bot is channel ko poll karega)
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "OAuth2 Callback",
        content: JSON.stringify({
          state: Array.isArray(state) ? state[0] : state,
          access_token: tokenData.access_token,
          refresh_token: tokenData.refresh_token || null,
          expires_in: tokenData.expires_in || 604800
        })
      })
    });

    res.status(200).setHeader("Content-Type", "text/html");
    return res.send(`<h1 style="color:green;">✅ Authorized Successfully!</h1><p>Return to Discord.</p>`);
  } catch (err) {
    res.status(500).send(`<h1>Server Error</h1><p>${err.message}</p>`);
  }
};
