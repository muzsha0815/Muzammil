# Muzammil Shaikh - Modern Responsive Portfolio

A premium, responsive, professional personal portfolio website for Muzammil Shaikh built using **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## 🌟 Features

*   **Premium Visual Aesthetics**: Ambient animated background glows, soft typography, smooth micro-interactions, and glassmorphism styling.
*   **Dual Light/Dark Theme**: Fluid theme toggling between slate and light-slate variants, with custom icon rotation animations and flash-free loading.
*   **Dynamic Typing Carousel**: Showcases professional tags ("Web Designer", "Software Developer", "Python Developer", "Fitness Trainer") dynamically on the landing page.
*   **Interactive Skills Matrix**: Grouped filters displaying categorized skillsets alongside animated level indicators.
*   **Employment & Education Timelines**: Clean responsive vertical timelines tracing event coordination, fitness coaching, and academic history.
*   **Project Gallery**: Modern visual project cards (FitFlow, NovaDesign, EventSync) showing features, challenges, and source repositories. Includes instant search and tags.
*   **Validated Contact Form**: Full form field validation for name, email (regex), and messages, accompanied by success response banners.
*   **SEO Optimized**: Built-in JSON-LD schema (structured resume graphs), meta tags, robots policies, and sitemap XML configurations.

---

## 🛠️ Local Development Setup

To run the portfolio website locally, follow these steps:

### 1. Prerequisite: Node.js
Ensure you have Node.js (v20+ or LTS) installed. If you are using the local portable version installed in the parent folder, run the path command below first in your PowerShell terminal:
```powershell
$env:PATH = "C:\Users\ms733\.gemini\antigravity-ide\scratch\node;" + $env:PATH
```

### 2. Install Project Dependencies
Run this command from inside the `portfolio-site` directory:
```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🚀 Deployment to Vercel

The easiest way to deploy this Next.js project is via Vercel:

### Method A: Deploy using Vercel Git Integration (Recommended)
1.  Push your code to a GitHub, GitLab, or Bitbucket repository.
2.  Go to [Vercel](https://vercel.com/new).
3.  Import the repository and click **Deploy**. Vercel will auto-detect Next.js and build the site.

### Method B: Deploy using Vercel CLI
If you have Vercel CLI installed, execute:
```bash
npx vercel
```
Follow the interactive prompts to deploy.

---

## 📂 Project Structure

```
portfolio-site/
├── src/
│   ├── app/
│   │   ├── globals.css      # Core theme colors, dark mode tokens & glassmorphism
│   │   ├── layout.tsx       # Inter font loading, global metadata & hydration fix
│   │   ├── page.tsx         # Main portfolio single-page layouts & JSON-LD
│   │   ├── robots.ts        # Search crawler directives
│   │   └── sitemap.ts       # Dynamic sitemap index
│   ├── components/
│   │   ├── Navbar.tsx       # Sticky sticky menu with active tracker & scroll progress
│   │   ├── ThemeToggle.tsx  # Dynamic dark/light rotation toggle
│   │   ├── Hero.tsx         # Pitch layout, typing animation & float badges
│   │   ├── About.tsx        # Career narrative, objective & core values
│   │   ├── Skills.tsx       # Skill matrix with interactive tab selection
│   │   ├── Stats.tsx        # In-view count-up analytics metrics
│   │   ├── Experience.tsx   # Professional employment vertical timeline
│   │   ├── Projects.tsx     # Tech filtered visual project cards
│   │   ├── Education.tsx    # Academic milestones
│   │   ├── Testimonials.tsx # Slide layout for clients & coordinators
│   │   ├── Contact.tsx      # Location icons, map grid placeholder & form
│   │   └── Footer.tsx       # Copyrights, socials & back-to-top buttons
│   └── lib/
│       └── utils.ts         # Tailwind merger helpers (clsx + tailwind-merge)
```
