const DISCORD_INVITE = "https://discord.gg/minevault"; // Apna invite link yahan daalo
const GIF_URL = "https://mvs-oauth-callback.vercel.app/banner.gif"; // Ya local /banner.gif

module.exports = function handler(req, res) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MineVault Studios | Custom RPC Bot</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    font-family: 'Inter', system-ui, sans-serif;
    background: radial-gradient(circle at 20% 20%, #2b1b4d 0%, #0f0a1f 60%, #07040f 100%);
    color: #e2e8f0;
    min-height: 100vh;
    overflow-x: hidden;
  }
  .bg-glow {
    position: fixed; inset: 0;
    background: radial-gradient(circle at 80% 10%, rgba(168,85,247,.25), transparent 40%),
                radial-gradient(circle at 10% 90%, rgba(6,182,212,.2), transparent 40%);
    pointer-events: none; z-index: 0;
  }
  .wrap { position: relative; z-index: 1; max-width: 1100px; margin: 0 auto; padding: 60px 24px; }
  header { text-align: center; margin-bottom: 48px; }
  header h1 {
    font-size: clamp(2rem, 5vw, 3.4rem);
    font-weight: 800;
    background: linear-gradient(90deg, #a855f7, #06b6d4, #a855f7);
    background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text;
    color: transparent;
    animation: shine 4s linear infinite;
  }
  header p { color: #94a3b8; margin-top: 12px; font-size: 1.1rem; }
  @keyframes shine { to { background-position: 200% center; } }
  .banner {
    width: 100%; max-width: 900px; display: block;
    margin: 0 auto 48px; border-radius: 16px;
    box-shadow: 0 20px 60px rgba(168,85,247,.25);
    border: 1px solid rgba(168,85,247,.3);
  }
  .grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px; margin-bottom: 48px;
  }
  .card {
    background: rgba(255,255,255,.04);
    border: 1px solid rgba(168,85,247,.2);
    border-radius: 16px; padding: 24px;
    backdrop-filter: blur(10px);
    transition: transform .2s, border-color .2s;
  }
  .card:hover { transform: translateY(-4px); border-color: #a855f7; }
  .card h3 { color: #c084fc; margin-bottom: 8px; font-size: 1.05rem; }
  .card p { color: #94a3b8; font-size: .92rem; line-height: 1.6; }
  .cta { text-align: center; margin: 48px 0; }
  .cta a {
    display: inline-block; padding: 16px 40px;
    background: linear-gradient(90deg, #7c3aed, #06b6d4);
    color: #fff; font-weight: 600; text-decoration: none;
    border-radius: 999px; font-size: 1.05rem;
    box-shadow: 0 10px 30px rgba(124,58,237,.4);
    transition: transform .2s, box-shadow .2s;
  }
  .cta a:hover { transform: translateY(-2px); box-shadow: 0 14px 40px rgba(124,58,237,.6); }
  footer { text-align: center; color: #64748b; font-size: .88rem; margin-top: 48px; }
</style>
</head>
<body>
<div class="bg-glow"></div>
<div class="wrap">
  <header>
    <h1>MineVault Studios</h1>
    <p>Custom OAuth2 Rich Presence Bot — 100% Secure, Multi-Platform, 24/7</p>
  </header>
  <img src="${GIF_URL}" alt="MineVault Banner" class="banner" />
  <div class="grid">
    <div class="card"><h3>🔐 OAuth2 Secure</h3><p>No user tokens. Official Discord OAuth2 authorization with automatic token refresh.</p></div>
    <div class="card"><h3>📱 6 Platform Icons</h3><p>Desktop, Mobile, VR, Web, PS5, Xbox — choose your device icon freely.</p></div>
    <div class="card"><h3>⚡ Custom Status</h3><p>Online, Idle, DND, Invisible — switch anytime with one click.</p></div>
    <div class="card"><h3>👑 Premium Features</h3><p>Unlimited changes, 3rd detail line, multi-buttons, and offline-idle auto-restore.</p></div>
    <div class="card"><h3>🔄 24/7 KeepAlive</h3><p>Background keepalive keeps your RPC active even after hours offline.</p></div>
    <div class="card"><h3>🎨 Custom RPC</h3><p>Activity, Details, State, Image, Buttons — fully customizable presence.</p></div>
  </div>
  <div class="cta">
    <a href="${DISCORD_INVITE}" target="_blank">Join MineVault Studios</a>
  </div>
  <footer>© MineVault Studios | Created by csgamers</footer>
</div>
</body>
</html>`);
};
