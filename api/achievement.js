module.exports = async function handler(req, res) {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_KEY = process.env.SUPABASE_KEY;

  if (!SUPABASE_URL || !SUPABASE_KEY) {
    return res.status(500).json({ error: "Environment variables Supabase belum diset di Vercel!" });
  }

  const headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json"
  };

  if (req.method === "GET") {
    const { uid } = req.query;
    if (!uid) return res.status(400).json({ badges: [] });

    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/user_badge?uid=eq.${encodeURIComponent(uid)}&select=badge_code`,
      { headers }
    );
    const data = await response.json();

    return res.status(200).json({
      badges: Array.isArray(data) ? data.map(row => row.badge_code) : []
    });
  }

  if (req.method === "POST") {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const { uid, password } = body;

    const DAFTAR_BADGE = {
      "Triple Sushi": "LOST_PAGE_FOUNDER_:_PAGE4!",
      "Kenzie17265A": "MEMORIES_OF_HAPPINESS",
      "Admin123": "BRUH!!!"
    };

    const badgeTerbuka = DAFTAR_BADGE[password];
    if (!badgeTerbuka) {
      return res.status(400).json({ unlocked: false });
    }

    await fetch(`${SUPABASE_URL}/rest/v1/user_badge?on_conflict=uid,badge_code`, {
      method: "POST",
      headers: {
        ...headers,
        "Prefer": "resolution=ignore-duplicates"
      },
      body: JSON.stringify({
        uid: uid,
        badge_code: badgeTerbuka
      })
    });

    return res.status(200).json({ unlocked: true, badge: badgeTerbuka });
  }
};
