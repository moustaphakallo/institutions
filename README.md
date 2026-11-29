# DTK Corporation SARL

Site institutionnel Next.js avec un backend Express et une API de contact MongoDB.

## Développement

1. Copiez `.env.example` vers `.env.local` et renseignez `MONGODB_URI`.
2. Ouvrez deux terminaux à la racine du projet.
3. Dans le premier terminal, démarrez le backend :

```bash
npm run backend
```

Le serveur Express écoute sur `http://localhost:5000`.

Dans le second terminal, démarrez le site :

```bash
npm run dev
```

Le site écoute sur `http://localhost:5173` et transmet les appels `/api/*` au backend Express.

## API

- `GET http://localhost:5000/api/health` vérifie la connexion à MongoDB.
- `POST http://localhost:5000/api/contact` enregistre une demande dans la collection `contacts`.

Pour tester le POST avec Postman, sélectionnez **Body → raw → JSON** et envoyez :

```json
{
  "name": "Test MongoDB",
  "email": "test@example.com",
  "phone": "+224 123456789",
  "subject": "Test",
  "message": "Vérification de l'enregistrement"
}
```

Une réponse `201` avec `{ "ok": true, "id": "..." }` indique que le document a été enregistré.

## Déploiement Vercel

Déployez le backend Express sur un service Node.js séparé et configurez `MONGODB_URI` ainsi que `API_SERVER_URL` (URL du backend, sans slash final) dans l'environnement de déploiement Next.js. Le backend doit être démarré avec `npm run backend`.
# institutions
