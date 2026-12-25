const DISCORD_TOKEN_URL = "https://discord.com/api/oauth2/token";
const GIF_URL = "https://mvs-oauth-callback.vercel.app/banner.gif";

function escapeHtml(v) {
    return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

function successPage(username, userId) {
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Authorized | MineVault Studios</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: radial-gradient(circle at 20% 20%, #2b1b4d 0%, #0f0a1f 60%, #07040f 100%);
    color: #e2e8f0; min-height: 100vh;
    display: flex; align-items: center; justify-content: center; padding: 24px;
  }
  .card {
    background: rgba(255,255,255,.05);
    border: 1px solid rgba(168,85,247,.3);
    border-radius: 24px; padding: 48px 40px; max-width: 520px; width: 100%;
    text-align: center; backdrop-filter: blur(12px);
    box-shadow: 0 20px 60px rgba(168,85,247,.25);
    animation: pop .5s ease-out;
  }
  @keyframes pop { from { transform: scale(.9); opacity:0; } to { transform: scale(1); opacity:1; } }
  .check {
    width: 72px; height: 72px; border-radius: 50%;
    background: linear-gradient(135deg, #57F287, #22c55e);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 24px; font-size: 2.2rem;
    box-shadow: 0 0 40px rgba(87,242,135,.5);
  }
  h1 { font-size: 1.8rem; margin-bottom: 12px; color: #fff; }
  p { color: #94a3b8; line-height: 1.6; margin-bottom: 16px; }
  .user { color: #c084fc; font-weight: 600; }
  .banner { width: 100%; border-radius: 12px; margin-top: 24px; border: 1px solid rgba(168,85,247,.3); }
  .hint { font-size: .9rem; color: #64748b; margin-top: 16px; }
</style>
</head>
<body>
  <div class="card">
    <div class="check">✅</div>
    <h1>Authorized Successfully!</h1>
    <p>Account linked: <span class="user">${escapeHtml(username || 'Discord User')}</span></p>
    <p class="hint">You can close this tab and return to Discord.</p>
    <img src="${GIF_URL}" alt="MineVault Banner" class="banner" />
  </div>
</body>
</html>`;
}

module.exports = async function handler(req, res) {
    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return res.status(405).send("Method Not Allowed");
    }

    const { code, state, error } = req.query;
    res.setHeader("Cache-Control", "no-store");

    if (error) {
        res.status(400).setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(successPage("Error: " + error, null).replace("Authorized Successfully!", "Authorization Failed").replace("#57F287", "#ED4245").replace("✅", "❌"));
    }

    if (!code) {
        res.status(400).setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(`<h1>Invalid callback</h1><p>Missing code.</p>`);
    }

    const clientId = process.env.DISCORD_CLIENT_ID;
    const clientSecret = process.env.DISCORD_CLIENT_SECRET;
    const redirectUri = process.env.DISCORD_REDIRECT_URI;
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!clientId || !clientSecret || !redirectUri || !webhookUrl) {
        res.status(500).setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(`<h1>Server config error</h1>`);
    }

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
            throw new Error(tokenData.error_description || "Token exchange failed");
        }

        // Fetch user info for display
        let username = "Discord User";
        let userId = null;
        try {
            const userRes = await fetch("https://discord.com/api/v10/users/@me", {
                headers: { Authorization: `Bearer ${tokenData.access_token}` }
            });
            if (userRes.ok) {
                const userData = await userRes.json();
                username = userData.username || username;
                userId = userData.id;
            }
        } catch {}

        const normalizedState = Array.isArray(state) ? state[0] : state;

        // Send token to Discord webhook (bot polls)
        await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: "OAuth2 Callback",
                content: JSON.stringify({
                    state: normalizedState,
                    access_token: tokenData.access_token,
                    refresh_token: tokenData.refresh_token || null,
                    expires_in: tokenData.expires_in || 604800,
                    username,
                    userId
                })
            })
        });

        res.status(200).setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(successPage(username, userId));
    } catch (err) {
        res.status(500).setHeader("Content-Type", "text/html; charset=utf-8");
        return res.send(`<h1>Authorization Failed</h1><p>${escapeHtml(err.message)}</p>`);
    }
};
