export default async function handler(req, res) {
    const { code, state, error } = req.query;

    if (error) {
        return res.status(400).send(`<h1>Authorization Failed</h1><p>${error}</p>`);
    }

    if (!code) {
        return res.status(400).send("<h1>No code provided</h1>");
    }

    const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
    const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
    const REDIRECT_URI = process.env.DISCORD_REDIRECT_URI; // https://your-project.vercel.app/callback

    try {
        const tokenRes = await fetch("https://discord.com/api/v10/oauth2/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                client_id: CLIENT_ID,
                client_secret: CLIENT_SECRET,
                grant_type: "authorization_code",
                code,
                redirect_uri: REDIRECT_URI
            })
        });

        const tokenData = await tokenRes.json();

        if (!tokenRes.ok) {
            return res.status(500).send(`<h1>Token Exchange Failed</h1><pre>${JSON.stringify(tokenData)}</pre>`);
        }

        // Yahan tum tokenData.access_token, refresh_token, aur state (Discord user ID)
        // apne main bot ke database/webhook par bhej sakte ho.

        return res.status(200).send(`
            <html>
                <body style="background:#1e1f22;color:#fff;font-family:sans-serif;text-align:center;padding-top:50px;">
                    <h1 style="color:#57F287;">✅ Authorized Successfully!</h1>
                    <p>You can now close this tab and return to Discord.</p>
                </body>
            </html>
        `);
    } catch (err) {
        return res.status(500).send(`<h1>Server Error</h1><pre>${err.message}</pre>`);
    }
}