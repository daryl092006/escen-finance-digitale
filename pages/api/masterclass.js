const tenant = "0dd2dd58-99dd-4f49-97c9-1ab6b9433a96";
const webinar = "b9d35f1f-56ee-4167-a76d-285c02e004cc@" + tenant;

export default async function register(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  const { firstName, lastName, email, phone } = req.body || {};
  if (![firstName, lastName, email, phone].every(v => typeof v === "string" && v.trim() && v.length <= 254)
      || !/^\S+@\S+\.\S+$/.test(email) || !/^\+[1-9]\d{5,14}$/.test(phone)) {
    return res.status(400).end();
  }
  const secret = process.env.TEAMS_CLIENT_SECRET;
  const questionId = process.env.TEAMS_PHONE_QUESTION_ID;
  if (!secret || !questionId) return res.status(503).end();
  try {
    const auth = await fetch("https://login.microsoftonline.com/" + tenant + "/oauth2/v2.0/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: "e20b2d66-a06c-4bab-8d0c-962cee35490f",
        client_secret: secret,
        grant_type: "client_credentials",
        scope: "https://graph.microsoft.com/.default"
      })
    });
    if (!auth.ok) return res.status(502).end();
    const { access_token } = await auth.json();
    const result = await fetch("https://graph.microsoft.com/v1.0/solutions/virtualEvents/webinars/" + webinar + "/registrations", {
      method: "POST",
      headers: { Authorization: "Bearer " + access_token, "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName, lastName, email, preferredLanguage: "fr-FR", preferredTimezone: "Greenwich Standard Time",
        registrationQuestionAnswers: [{ questionId, value: phone }]
      })
    });
    return result.ok ? res.status(200).json({ registered: true }) : res.status(502).end();
  } catch {
    return res.status(502).end();
  }
}
