# Deploy & publish — Cricket Auction Arena

This app has **three** pieces in production:

1. **MongoDB** (database) — use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier is fine).
2. **Backend** (Node + Express + Socket.io) — [Render](https://render.com), [Railway](https://railway.app), or similar.
3. **Frontend** (Vite React) — [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or [Cloudflare Pages](https://pages.cloudflare.com).

Deploy **backend first**, then **frontend** with URLs pointing at the API.

---

## 1. MongoDB Atlas

1. Create a cluster → **Database** → **Connect** → Drivers → copy connection string.
2. Replace `<password>` and set a database name, e.g. `cricket-auction-arena`.
3. **Network Access** → allow `0.0.0.0/0` (or your host’s IPs) so Render can connect.

---

## 2. Backend (example: Render)

1. **New** → **Web Service** → connect this Git repo.
2. **Root directory:** `backend`
3. **Build:** `npm install`  
   **Start:** `node server.js`
4. **Environment variables:**

| Variable       | Example |
|----------------|---------|
| `MONGO_URI`    | `mongodb+srv://...` from Atlas |
| `JWT_SECRET`   | Long random string (openssl rand -hex 32) |
| `CLIENT_URL`   | Your **frontend** URL(s), comma-separated if needed: `https://your-app.vercel.app` |
| `PORT`         | Usually set automatically by Render (use `process.env.PORT` — already in code) |

5. After deploy, copy the service URL, e.g. `https://ipl-auction-api.onrender.com`.

**Health check:** open `https://YOUR-API/api/health` → should return `{"ok":true}`.

---

## 3. Frontend (example: Vercel)

1. **Import** this repo → set **Root** to `frontend` (or monorepo: select `frontend` as project root).
2. **Build command:** `npm run build`  
   **Output:** `dist`
3. **Environment variables** (Vite — **build time**):

| Variable          | Value |
|-------------------|--------|
| `VITE_API_URL`    | `https://YOUR-API.onrender.com/api` |
| `VITE_SOCKET_URL` | `https://YOUR-API.onrender.com` (same host, no `/api` for Socket.io) |

4. Redeploy after changing env vars.

`vercel.json` in `frontend/` already adds SPA routing so client-side routes work.

---

## 4. Finish CORS

After the frontend URL is known, set **`CLIENT_URL`** on the backend to **exactly** that origin (e.g. `https://ipl-auction.vercel.app`).  
Multiple URLs are supported: `https://a.vercel.app,https://b.vercel.app`.

---

## 5. Publish the repo (GitHub)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Connect the same repo to Render + Vercel for automatic deploys on push.

---

## Checklist

- [ ] Atlas cluster + `MONGO_URI`
- [ ] Backend live + `/api/health` OK
- [ ] `CLIENT_URL` = frontend origin(s)
- [ ] Frontend `VITE_API_URL` + `VITE_SOCKET_URL` = backend base (no trailing slash on socket URL)
- [ ] Register first admin user on production app (or seed a user)

---

## Notes

- **Socket.io** must use the **same HTTPS origin** as your API for `VITE_SOCKET_URL`; no path suffix.
- **JWT** secret must stay **private** on the server only.
- If the API sleeps on free Render, first request may take ~30s (cold start).
