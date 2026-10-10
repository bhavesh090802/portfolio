# 🚀 Bhavesh Karapu – Developer Portfolio

A cutting-edge, high-performance developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed for **Bhavesh Karapu** (`bhavesh090802`), highlighting enterprise-grade backend systems at **BNP Paribas**, **Rising Star Award (March 2026)**, ISO 20022 payments migration, Agentic AI & MCP workflows, live GitHub projects, and IEEE/STM research publications.

---

## ⚡ Tech Stack & Highlights

* **Framework:** Next.js 14 (App Router, Static Pre-Rendering for 100/100 SEO)
* **Styling:** Tailwind CSS with custom dark/light theme tokens and glassmorphism
* **Theming:** `next-themes` (instant, flicker-free Light/Dark toggle with Sun/Moon animated icon)
* **Animations:** Framer Motion (smooth scroll reveals, typewriter headline, spring physics, hover states)
* **Icons:** Lucide React
* **Typography:** Inter & Outfit via Google Fonts
* **Assets:** Bundled local resume PDF (`Bhavesh_Resume_01Oct2026.pdf`) and real profile headshot

---

## 🛠️ Getting Started Locally

```bash
# 1. Navigate to the project directory
cd C:\Users\bhave\Documents\portfolio

# 2. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view your live portfolio.

### Building for Production

```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel (1-Click)

1. Initialize git (if not already done) and push to your GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of developer portfolio"
   git branch -M main
   git remote add origin https://github.com/bhavesh090802/portfolio.git
   git push -u origin main
   ```
2. Log into [vercel.com](https://vercel.com).
3. Import your `portfolio` repository and click **Deploy**. Next.js will automatically configure itself and publish your site with a custom URL and free SSL!

---

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── Bhavesh_Resume_01Oct2026.pdf
│   ├── resume.pdf
│   ├── bhavesh.jpg
│   └── profile.jpg
├── src/
│   ├── app/
│   │   ├── globals.css        # Design system, glassmorphism, theme variables
│   │   ├── layout.tsx         # Google fonts, ThemeProvider, SEO metadata
│   │   └── page.tsx           # Assembled single-page application
│   ├── components/
│   │   ├── Navbar.tsx         # Frosted glass header, theme toggle, resume CTA
│   │   ├── ThemeToggle.tsx    # Sun/Moon morphing animation
│   │   ├── ThemeProvider.tsx  # next-themes client wrapper
│   │   ├── Hero.tsx           # Typewriter headline, avatar with glow, CTAs
│   │   ├── About.tsx          # Enterprise story & Rising Star Award (March 2026)
│   │   ├── Experience.tsx     # Vertical interactive career timeline
│   │   ├── Skills.tsx         # Categorized matrix with progress indicators
│   │   ├── Projects.tsx       # Filterable cards (GitHub repos & live Vercel demos)
│   │   ├── Publications.tsx   # IEEE & STM peer-reviewed research papers
│   │   ├── Contact.tsx        # Interactive form with clipboard email copy
│   │   └── Footer.tsx         # Minimalist footer with smooth back-to-top
│   ├── data/
│   │   └── portfolioData.ts   # Centralized data model for all content
│   └── lib/
│       └── utils.ts           # Tailwind clsx merge helper
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```
