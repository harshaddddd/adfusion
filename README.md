# AdFusion India — Setup & Run Guide

A premium advertising agency website built with Next.js, Tailwind CSS v4, and Framer Motion.

---

## 1. LOCAL DEVELOPMENT

### Prerequisites
- Node.js 18+ (check: `node -v`)
- npm (check: `npm -v`)

### Steps

```bash
# 1. Unzip the project
unzip adfusion.zip
cd adfusion

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open **http://localhost:3000** in your browser.

### What to expect
- Navbar is transparent at top → turns dark + blurred on scroll
- Hero canvas loads 7 frames, then scroll-drives them (cat climbing floors)
- At ~35% scroll: Social Media floor info appears
- At ~60% scroll: Advertising floor info appears  
- At ~85% scroll: Founders floor info appears
- Services grid, Teams section, Footer all below the hero

---

## 2. SWAP IN REAL FRAMES

Replace the 7 placeholder images in `/public/frames/` with your real AI-generated frames:

```
public/frames/frame_01.png  ← Cat at base (ground)
public/frames/frame_02.png  ← Cat mid-climb
public/frames/frame_03.png  ← Floor 1 lit (social media team)
public/frames/frame_04.png  ← Cat between floors
public/frames/frame_05.png  ← Floor 2 lit (ad team)
public/frames/frame_06.png  ← Cat near top
public/frames/frame_07.png  ← Floor 3 lit (founders)
```

No code changes needed. The canvas system auto-adapts to any image dimensions.

---

## 3. DEPLOY TO VERCEL (Recommended — Free)

### One-time setup

1. Push your project to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/adfusion.git
git push -u origin main
```

2. Go to **https://vercel.com** → Sign up / Log in with GitHub

3. Click **"Add New Project"** → Import your `adfusion` repo

4. Vercel auto-detects Next.js. Leave all settings as default.

5. Click **Deploy** → Your site is live in ~60 seconds!

Every time you push to `main`, Vercel auto-redeploys.

---

## 4. DEPLOY TO GITHUB PAGES (Alternative)

GitHub Pages works best with a static export. Add this to `next.config.ts`:

```ts
const nextConfig = {
  output: 'export',
};
export default nextConfig;
```

Then:
```bash
npm run build
# Upload the /out folder to GitHub Pages
```

Note: Vercel is strongly recommended — it's simpler and supports all Next.js features.

---

## 5. PRODUCTION BUILD (local test)

```bash
npm run build
npm start
```

Opens on **http://localhost:3000** in production mode.

---

## Project Structure

```
src/
  app/
    globals.css       ← Inter font + Tailwind + CSS variables
    layout.tsx        ← Metadata + font preloads
    page.tsx          ← Root page, composes all components
  components/
    Navbar.tsx        ← Fixed nav, scroll-aware blur + bg
    HeroCanvas.tsx    ← 700vh scroll canvas + floor overlays
    ServicesSection.tsx ← 6 service cards with hover effects
    TeamsSection.tsx  ← 3 team rows, alternating slide-in
    Footer.tsx        ← 3-col layout + CTA
public/
  frames/             ← Drop your 7 PNG frames here
```

---

## Tech Stack
- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Framer Motion** (scroll animations, entrance effects)
- **HTML5 Canvas API** (frame playback, no libraries)
- **Google Fonts — Inter**
