# RubyNime

Web Streaming Anime & Donghua Sub Indo powered by OmnifyAnime API.

## Deploy di Panel Pterodactyl

1. **Git Repo Address:** `https://github.com/prvt-val/rubynime.git`
2. **Branch:** `main`
3. **Install / Start Command:** `npm install && npm start` (atau `node server.js`)
4. **Environment / `.env`:**
   - `ANIME_WEB_PORT=3000` (otomatis fallback ke `SERVER_PORT` Pterodactyl)
   - `OMNIFY_API_KEY=` *(opsional, bisa diisi di menu Pengaturan web)*
   - `OMNIFY_BASE_URL=https://anime.omnifylabs.sbs`
