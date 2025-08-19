# PulseFit Academy — Backend (Node + Express + MongoDB)

Production-ready API for your PulseFit site: authentication (JWT), videos CRUD (admin), and progress tracking.

## Quick Start

```bash
git clone <this-repo> && cd pulsefit-backend
cp .env.example .env
# Fill MONGO_URI and JWT_SECRET in .env
npm install
npm run dev   # or: npm start
```

**Environment** (`.env`)
```ini
PORT=5000
MONGO_URI=<your MongoDB Atlas URI>
JWT_SECRET=<your secret>
CORS_ORIGIN=*  # Or: https://your-netlify-site.netlify.app
ADMIN_EMAIL=admin@pulsefit.test
ADMIN_PASSWORD=admin1234
```

## API

- `GET /api/health` — Health check
- `POST /api/auth/register` — name, email, password
- `POST /api/auth/login` — email, password
- `GET /api/videos` — public list of published videos
- `GET /api/videos/all` — **admin only** list of all
- `POST /api/videos` — **admin only** create { title, youtubeId, description?, duration?, tags?, published? }
- `PUT /api/videos/:id` — **admin only** update
- `DELETE /api/videos/:id` — **admin only** delete
- `GET /api/progress` — **auth** get my progress
- `POST /api/progress/update` — **auth** { videoId, completed?, lastPositionSec? }

## Seed Data
```bash
npm run seed
```

## Deploy (Render free plan)
1. Push this folder to a GitHub repo.
2. Create a new **Render > Web Service**.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add env vars: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

## Frontend Integration (your current static site)
Replace the hard-coded playlist with a fetch:
```html
<script>
fetch('https://<your-backend-domain>/api/videos')
  .then(r => r.json())
  .then(videos => {
    // Populate #homework-video-list and hook into #homework-player like before
  });
</script>
```

## Notes
- Passwords are hashed (bcrypt).
- JWT expires in 7 days.
- Default admin (from `.env`) is auto-created on first start.
- CORS is enabled; restrict `CORS_ORIGIN` to your Netlify domain in production.
```
