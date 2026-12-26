# Interview.ai

Interview-practice workspace with a React/Vite frontend and an Express/MongoDB API. The browser handles speech recognition and the API stores authenticated users and interview sessions.

## What is included

- Question-by-question practice, answer timing, transcripts, and a results view.
- Browser speech recognition when supported and microphone access is granted.
- User registration/login and authenticated interview-session CRUD endpoints.

The API stores feedback fields submitted by the client; it does not include a server-side LLM integration or an included model subscription. Browser speech support varies by browser and device.

## Prerequisites

Node.js with npm and a reachable MongoDB instance.

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm start
```

Set `MONGO_URI` to your database and replace `JWT_SECRET` with a random local secret. `PORT` defaults to `5000`; `GET http://localhost:5000/` returns the API status message.

## Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`. `VITE_API_BASE_URL` defaults to `http://localhost:5000/api`.

## API map

- `POST /api/users` — register.
- `POST /api/users/login` — log in.
- `GET /api/users/profile` — authenticated profile.
- `GET/POST /api/interviews` — list or create sessions.
- `GET/PUT/DELETE /api/interviews/:id` — read, update, or remove a session owned by the signed-in user.

## Checks

```bash
cd frontend
npm run build
```

The backend's current `npm test` script is a placeholder and does not run an automated suite.

## License

[MIT](LICENSE).
