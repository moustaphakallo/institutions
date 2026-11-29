import { getDatabase } from "../lib/mongodb.js";

async function getHealth(request, response) {
  try {
    const database = await getDatabase();
    await database.command({ ping: 1 });
    return response.status(200).json({ ok: true, database: "connected" });
  } catch (error) {
    console.error("Échec de la vérification MongoDB :", error);
    return response.status(503).json({
      ok: false,
      database: "disconnected",
      error: "Connexion à MongoDB impossible",
    });
  }
}

async function createContact(request, response) {
  const body = request.body;
  const name = String(body?.name || "").trim();
  const email = String(body?.email || "").trim();
  const subject = String(body?.subject || "").trim();
  const message = String(body?.message || "").trim();

  if (!name || !email || !subject || !message) {
    return response.status(400).json({ error: "Tous les champs sont requis" });
  }

  try {
    const database = await getDatabase();
    const result = await database.collection("contacts").insertOne({
      name,
      email,
      phone: String(body.phone || "").trim(),
      subject,
      message,
      createdAt: new Date(),
      status: "new",
    });

    return response.status(201).json({
      ok: true,
      id: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("Échec de l'enregistrement du contact :", error);
    return response.status(500).json({ error: "Erreur lors de l'enregistrement" });
  }
}

export { createContact, getHealth };
