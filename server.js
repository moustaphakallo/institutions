import express from "express";
import dotenv from "dotenv";
import contactRoutes from "./routes/contact.Routes.js";

dotenv.config({ path: ".env.local" });

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(express.json({ limit: "10kb" }));
app.use("/api", contactRoutes);
app.use("/api/v1", contactRoutes);

app.use((error, request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Le JSON envoyé est invalide" });
  }

  console.error("Erreur du serveur Express :", error);
  return response.status(500).json({ error: "Erreur serveur" });
});

app.listen(port, () => {
  console.log(`Backend Express disponible sur http://localhost:${port}`);
});
