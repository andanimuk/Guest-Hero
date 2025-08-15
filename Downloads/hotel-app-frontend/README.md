# Hotel App — Frontend (React + Vite + Tailwind)

Modern, minimal hotel guest app with:
- Splash, Home, Services (amenities, room service, concierge chat, reservations, laundry), Requests, and Account screens
- Tab bar navigation
- Push notifications (Firebase Cloud Messaging stubs)
- Multi-language (i18next)
- Socket.io client (wired for backend updates)
- **Groq concierge chat** via a secure Vercel Serverless Function proxy

> ⚠️ **Never expose your Groq API key in client-side code.** This project calls Groq through a Vercel API route (`/api/groq-proxy`) so your key stays server-side.

## Tech
- React + Vite + TypeScript + TailwindCSS
- Vercel Serverless Functions for Groq proxy
- i18next for i18n
- Firebase web push (foreground/worker stubs)
- socket.io-client

## Quick Start (Local)

1) Install deps:
```bash
npm i
```

2) Copy envs:
```bash
cp .env.example .env
# (optional) set VITE_BACKEND_URL to your Render backend URL when ready
```

3) Run dev:
```bash
npm run dev
# Open http://localhost:5173
# The concierge chat will show a placeholder unless the Vercel function is available locally.
```

### Local Groq proxy (optional)
To use the Groq proxy locally, run `vercel dev` instead of `vite`:
```bash
# Install Vercel CLI
npm i -g vercel

# Set your Groq key in Vercel (do NOT commit keys)
vercel env add GROQ_API_KEY    # paste your key when prompted

# Start dev with functions
vercel dev
# Open http://localhost:3000 (Vercel) and it will serve /api/groq-proxy for the frontend.
```

## Deploy

### Frontend + Groq proxy on **Vercel**
1) Push this repo to GitHub.
2) Create a new Vercel Project from the repo.
3) In Vercel → Settings → Environment Variables, add:
   - `GROQ_API_KEY` = **your Groq key**
   - (Optional) your `VITE_*` values for WiFi, hotel GPS, Firebase, etc.
4) Deploy. Your app will be accessible at `https://yourproject.vercel.app`.
   - Concierge chat uses the built-in `/api/groq-proxy` serverless function.

### Backend on **Render**
- When your Express + Prisma backend is ready and deployed (e.g. `https://hotel-api.onrender.com`), set:
  - `VITE_BACKEND_URL=https://hotel-api.onrender.com`
- The frontend will then call your backend for auth, services, requests, etc.
- The socket.io client will connect to `VITE_BACKEND_URL` automatically.

## Firebase Push
- Create a Firebase project → Enable Cloud Messaging.
- Create a Web App and grab the config values → put them in `.env` (`VITE_FIREBASE_*`).
- Also set a Web Push certificate (VAPID) key in Firebase and copy it to `VITE_FIREBASE_VAPID_KEY`.
- The service worker is at `public/firebase-messaging-sw.js`.

## Multi-language
- i18n resources live in `src/lib/i18n.ts`. Add languages/strings there.
- Add a language switcher in UI as needed.

## Project Structure
```
api/                # Vercel serverless functions (Groq proxy lives here)
public/             # static assets + firebase-messaging-sw.js
src/
  assets/           # logo etc
  components/       # UI components
  hooks/            # useAuth etc
  lib/              # api wrappers, socket, i18n, push
  screens/          # Splash, Home, Services, Requests, Account, Auth/Login
  styles/           # Tailwind entry
```

## Security Notes
- API keys **must** live in server-side env (Vercel/Render), not in `.env` client vars.
- Do not store real card details; this demo UI is non-PCI.

## Build a production bundle
```bash
npm run build
# Vite outputs to dist/
```
You can serve `dist/` as static files (Vercel will do this automatically).

---

### FAQ
**Why not call Groq directly from the browser with the key you gave me?**  
Because the browser would expose your secret to anyone. Using the Vercel function keeps it safe.

**What happens before the backend exists?**  
All core screens function with demo flows; Requests show mock data. Once backend endpoints exist, point `VITE_BACKEND_URL` to it.

**Sockets & push?**  
Socket client auto-connects when `VITE_BACKEND_URL` is set. Push requires Firebase values and user permission.