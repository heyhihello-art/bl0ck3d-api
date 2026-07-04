# bl0ck3d-api

Reference backend implementation for [bl0ck3d](https://github.com/heyhihello-art/bl0ck3d-frontend). This is a **skeleton/reference** — it shows the API structure but stubbs out security-sensitive endpoints (auth, admin, database). Implement your own backend logic.

## What's included

- Express server with compression and JSON parsing
- Rate limiter (420 Enhance Your Calm → 429 Too Many Requests)
- Health check at `GET /api/health`
- Ping/pong at `GET /api/ping`
- Teapot (RFC 2324) at `POST /api/teapot/tea` and `* /api/teapot/*`
- Route stubs for all API endpoints (return 404/501/403)

## What's NOT included

- Auth system (login, registration, session management)
- Database implementation (schema, queries, migrations)
- Project/studio/forum CRUD logic
- Admin endpoints (always return 403)
- CAPTCHA verification
- Backup systems (Supabase, Firebase)
- Any credentials, secrets, or security logic

These are intentionally omitted. This is a reference to help you build your own backend.

## Quick start

```bash
npm install
npm start
```

Server starts on port 8333.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Server health |
| GET | `/api/ping` | Ping/pong |
| POST | `/api/teapot/tea` | Brew tea (201) |
| ALL | `/api/teapot/*` | Teapot (418) |
| POST | `/api/accounts/register` | **501** — stub |
| POST | `/api/accounts/login` | **501** — stub |
| POST | `/api/accounts/logout` | **501** — stub |
| GET | `/api/session` | Empty session |
| GET/POST | `/api/projects` | **501/404** — stubs |
| POST | `/api/errors` | Accepts error reports |
| GET/POST | `/api/admin/*` | **403** — forbidden |

All security-sensitive endpoints are stubbed. Implement them in your own fork.

## License

Copyright (C) 2026 heyhihello-art

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Lesser General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Lesser General Public License for more details.
