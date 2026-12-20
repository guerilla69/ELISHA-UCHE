# Elisha Uche Chukwu — Portfolio Landing Page

A dark, editorial portfolio landing page styled with the Syntios periwinkle/lavender obsidian theme and smooth Apple-style curved corners. Built with zero build step so it's fast to share, easy to edit, and deploys to **Vercel** in minutes.

## Included Files

- `index.html` — Page structure and layout
- `styles.css` — Theme colors, typography, curved corners, responsive grids, hover states, and modal player
- `content.js` — **Single file to edit** all text, bio, services, contact info, Instagram/LinkedIn links, images, and videos
- `script.js` — Dynamic rendering, YouTube / Vimeo / Google Drive / MP4 lightbox player, services accordion, mobile menu, and scroll animations
- `vercel.json` — Vercel static hosting configuration (`cleanUrls: true`)
- `assets/` — All portfolio photos and playable `.mp4` videos:
  - `photo-2.jpg` — Hero background
  - `photo-5.jpg` — About portrait
  - `photo-1.jpg`, `photo-3.jpg`, `photo-4.jpg` — Archive thumbnails
  - `video-fan-vault-gaaga.mp4` — Fan Vault x Gaaga (Obi's House)
  - `video-iwd-gaia-africa.mp4` — IWD Campaign Video (`@gaiaafricaclub`)
  - `video-reel-3.mp4` — Production Highlight Reel

---

## How to Deploy & Host on Vercel

### Option 1: GitHub → Vercel (Recommended)
1. Unzip this package into a folder on your computer.
2. Create a new repository on [github.com](https://github.com) and upload/push all the files inside the folder (make sure `index.html` is at the root of the repo).
3. Go to [vercel.com](https://vercel.com) and sign in.
4. Click **Add New → Project** and import your GitHub repository.
5. Leave **Framework Preset** as **Other** and leave **Build Command** and **Output Directory** empty.
6. Click **Deploy** — your live `https://<project-name>.vercel.app` link will be ready in seconds!

*(Any future edit pushed to GitHub automatically redeploys on Vercel.)*

### Option 2: Vercel CLI
1. Install Node.js if you don't have it yet.
2. Open a terminal inside the unzipped portfolio folder and run:
   ```bash
   npm i -g vercel
   vercel
   ```
3. Accept the default prompts (no build command needed).
4. For a production deploy afterward, run:
   ```bash
   vercel --prod
   ```

### Option 3: Local Preview Before Deploying
- Double-click `index.html` directly, **or** run a quick local server inside the folder:
  ```bash
  python -m http.server 8080
  ```
  and open `http://127.0.0.1:8080`.

---

## How to Update Content Later

Open `content.js` in any text editor to update:
- **Name, bio, eyebrow, hero image/video** (`hero`)
- **Playable videos** (`work.categories[0].projects`) — supports local `.mp4` files, Google Drive `/file/d/<ID>/view` links, YouTube/Shorts, and Vimeo
- **Grown / monetized & recovered Instagram accounts** (`work.categories[1]` and `[2]`)
- **Production archive links** (`work.categories[3]`)
- **About bio, portrait, and credentials** (`about`)
- **Services (`01`–`06`)** (`services`)
- **WhatsApp, Email, Instagram, and LinkedIn cards** (`contact.cards`)

---

## Connecting a Custom Domain (Optional)
1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Type your domain name (e.g. `elishauche.com`) and follow the DNS record instructions Vercel shows you.
