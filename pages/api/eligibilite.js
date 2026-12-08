export const config = { api: { bodyParser: { sizeLimit: "4mb" } } };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  const { answers, documents } = req.body || {};
  const fields = ["Nom et prénom", "Email", "Téléphone (WhatsApp)", "Pays de résidence", "Domaine d’études passées", "Dernier diplôme", "Années d’expérience professionnelle"];
  if (!fields.every(key => typeof answers?.[key] === "string" && answers[key].trim() && answers[key].length <= 500)
      || !Array.isArray(documents) || documents.length !== 2) return res.status(400).end();
  const attachments = [];
  for (const [index, content] of documents.entries()) {
    if (typeof content !== "string" || !content.startsWith("JVBERi0") || !/^[A-Za-z0-9+/]+=*$/.test(content)) return res.status(400).end();
    attachments.push({ filename: index === 0 ? "CV.pdf" : "Diplome.pdf", content });
  }
  if (!process.env.RESEND_API_KEY || !process.env.ADMISSIONS_FROM_EMAIL) return res.status(503).end();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ADMISSIONS_FROM_EMAIL, to: ["admission@escen.university"],
        subject: "Demande d’éligibilité – Executive Master Finance Digitale",
        text: fields.map(key => key + " : " + answers[key]).join("\n"), attachments
      })
    });
    return res.status(response.ok ? 200 : 502).json({ sent: response.ok });
  } catch {
    return res.status(502).end();
  }
}
