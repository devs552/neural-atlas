# Neural Atlas
Needs Node.js 20.19 or newer, and MongoDB (local or Atlas).

1. Start MongoDB, for example: `docker run -d -p 127.0.0.1:27017:27017 mongo:8`
2. Copy `.env.example` to `.env.local`, then set your own `ADMIN_KEY` (and Atlas URI if used)
3. `npm install`
4. `npm run dev`, then open http://localhost:3000

Starter content is loaded when the database is empty.

## API
- GET /api/topics, GET /api/topics/:slug
- POST /api/topics, PUT and DELETE /api/topics/:slug (header `x-admin-key`)
