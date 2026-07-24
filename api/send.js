// api/send.js
// Función serverless (Vercel) que manda UN mensaje de WhatsApp por request,
// usando la Cloud API de Meta. El panel (public/index.html) la llama una vez
// por cada contacto de la lista.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { to, templateName, languageCode, comercio, instagram } = req.body || {};

  if (!to || !templateName) {
    return res.status(400).json({ error: "Faltan datos: 'to' y 'templateName' son obligatorios" });
  }

  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_ID;

  if (!token || !phoneNumberId) {
    return res.status(500).json({
      error: "Faltan variables de entorno WHATSAPP_TOKEN o WHATSAPP_PHONE_ID en Vercel",
    });
  }

  // Normaliza el teléfono: saca espacios, guiones, paréntesis
  const cleanTo = String(to).replace(/[^\d+]/g, "");

  const components = [
    {
      type: "body",
      parameters: [{ type: "text", text: String(comercio || "") }],
    },
  ];

  // Botón dinámico "Ver más" -> completa el {{2}} de la URL de Instagram
  if (instagram) {
    components.push({
      type: "button",
      sub_type: "url",
      index: "0",
      parameters: [{ type: "text", text: String(instagram) }],
    });
  }

  const body = {
    messaging_product: "whatsapp",
    to: cleanTo,
    type: "template",
    template: {
      name: templateName,
      language: { code: languageCode || "es" },
      components,
    },
  };

  try {
    const metaRes = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await metaRes.json();

    if (!metaRes.ok) {
      return res.status(metaRes.status).json({ error: data });
    }

    return res.status(200).json({ success: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
