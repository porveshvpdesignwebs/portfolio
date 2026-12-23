# Porvesh — Personal Portfolio Website

A responsive, full-stack personal portfolio built with **React + Vite + Tailwind CSS + Framer Motion + lucide-react** on the frontend, and **Vercel Node.js Serverless Functions + MongoDB Atlas + Resend** on the backend.

## Theme & Typography
- **Palette** (matching your uploaded swatch card):
  - **Bordo** `#6C151E`
  - **Green** `#0F3D3A`
  - **Cream** `#F5DABF`
- **Typography** (matching your editorial display reference):
  - Display: **Playfair Display** (high-contrast serif with tight tracking and directional gradient sweep)
  - Body: **Plus Jakarta Sans**
  - Mono: **JetBrains Mono**
- Includes a **Dark / Light mode toggle**, **original 3D CSS floating voxel cubes**, **glassmorphism tilt cards**, and full `prefers-reduced-motion` support.

---

## Folder Structure

```text
porvesh/
├── api/
│   ├── _lib/
│   │   ├── mongodb.js          # Cached serverless MongoDB connection
│   │   ├── escapeHtml.js       # HTML escaping + header sanitization
│   │   └── rateLimit.js        # MongoDB IP rate limiter (TTL auto-expire)
│   └── contact.js              # POST /api/contact serverless function
├── public/
│   └── favicon.svg             # Original Bordo/Green/Cream isometric cube favicon
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── AmbientBackground.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── GlassCard.jsx
│   │   ├── Goal.jsx
│   │   ├── Hero.jsx
│   │   ├── Interests.jsx
│   │   ├── Navbar.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Toast.jsx
│   │   └── VoxelCube.jsx
│   ├── data/
│   │   └── achievements.js     # Edit your achievements in this one file!
│   ├── hooks/
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

---

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up MongoDB Atlas (Free Tier)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a new **M0 Free** cluster.
3. Under **Security → Database Access**, add a database user (choose a strong password and save it).
4. Under **Security → Network Access**, click **Add IP Address** and select **Allow Access from Anywhere (`0.0.0.0/0`)** so Vercel's serverless functions can connect.
5. Go to **Database → Connect → Drivers**, copy your connection string, and replace `<password>` with your database user's password:
   ```
   mongodb+srv://yourUser:yourPassword@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```

> Messages are stored in the `contact_messages` collection inside `porvesh_portfolio`. Rate-limit records auto-expire in the `rate_limits` collection.

## 3. Set Up Resend (Email API)

1. Go to [resend.com](https://resend.com) and sign up (free tier available).
2. Under **API Keys**, click **Create API Key**, copy the key starting with `re_`.
3. **Important while testing**: If you do not have your own domain yet, keep:
   ```env
   RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
   ```
   With `onboarding@resend.dev`, Resend only delivers emails to the email address tied to your Resend account — so sign up on Resend with `porveshvp@gmail.com` to test right away!
4. Later, if you buy a custom domain, verify it inside Resend **Domains** and update `RESEND_FROM_EMAIL` to e.g. `Porvesh <contact@yourdomain.com>`.

## 4. Configure Environment Variables Locally

Copy `.env.example` to `.env.local` and fill in your real keys:

```bash
cp .env.example .env.local
```

(On Windows PowerShell: `Copy-Item .env.example .env.local`)

Never commit `.env.local` to Git — it is already listed in `.gitignore`.

## 5. Run Locally (Frontend + `/api` Serverless Functions)

- **Frontend only:**
  ```bash
  npm run dev
  ```
- **Full stack (recommended — runs `/api/contact` too):**
  ```bash
  npm install -g vercel
  vercel login
  vercel dev
  ```
  Open the local URL printed in your terminal (usually `http://localhost:3000`).

## 6. Deploy to Vercel (One Project)

1. Push your folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that repository.
3. Vercel automatically detects **Vite** and the `/api` folder.
4. Expand **Environment Variables** and add:
   - `MONGODB_URI`
   - `MONGODB_DB_NAME` (`porvesh_portfolio`)
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL` (`porveshvp@gmail.com`)
   - `RESEND_FROM_EMAIL` (`Portfolio Contact <onboarding@resend.dev>`)
5. Click **Deploy**.

## 7. Edit Your Achievements

Open `src/data/achievements.js`, replace the clearly labelled sample entries with your real milestones, and set `isSample: false`. You can add images by placing them in `public/` (e.g., `public/build.png`) and setting `image: '/build.png'`.

## 8. How to Test the Contact Form

1. Start the app with `vercel dev` (or visit your deployed Vercel URL).
2. Fill out Name, Email, optional Discord username, and Message (10+ characters), then click **Send Message**.
3. Confirm:
   - You see the green success banner on the form.
   - A new document appears in MongoDB Atlas under `porvesh_portfolio.contact_messages` with `emailSent: true`.
   - An email arrives at `porveshvp@gmail.com` with the sender's email set as **Reply-To**.
4. Test via PowerShell (`Invoke-RestMethod`):
   ```powershell
   Invoke-RestMethod -Uri "http://localhost:3000/api/contact" `
     -Method Post `
     -ContentType "application/json" `
     -Body '{"name":"Test User","email":"test@example.com","discord":"tester","message":"Hello Porvesh, testing the contact API!"}'
   ```

## Common Errors & Fixes

| Error | Likely Cause & Fix |
|---|---|
| `404` or network error when submitting form locally | You ran `npm run dev` instead of `vercel dev`. Vite alone does not run `/api/contact`. |
| `500` — `Missing MONGODB_URI` | `.env.local` is missing or env vars weren't added in Vercel Project Settings (redeploy after adding). |
| MongoDB timeout / `ServerSelectionError` | Password contains special characters (URL-encode them, e.g., `@` → `%40`) or `0.0.0.0/0` isn't allowed in Atlas Network Access. |
| `502` — Email could not be sent (message saved!) | Check `RESEND_API_KEY` and remember `onboarding@resend.dev` can only send to your Resend account email until a custom domain is verified. |
| `429` — Too many messages | MongoDB rate limiter triggered (5 messages per 15 min per IP). Wait or clear the `rate_limits` collection while testing. |
| `400` — Check highlighted fields | Name must be 2–80 chars, email valid, message 10–2000 chars. |
