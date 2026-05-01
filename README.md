<<<<<<< HEAD
# 🏙️ Dubai Mall — Cinematic Interactive Sales Deck

A premium, cinematic, browser-based interactive sales platform for **The Dubai Mall** — designed to drive leasing, sponsorship, and event partnership decisions through immersive storytelling.

Built to the visual standard of Apple, Tesla, and Louis Vuitton — not a standard website.

---

## ✨ Features

- **Cinematic Loading Screen** — Gold progress bar with animated logo reveal
- **Fullscreen Hero** — Parallax background with animated typography and floating stat strip
- **Animated Stats** — Real-time counting numbers with glassmorphism cards (105M+ visitors, etc.)
- **Panoramic Video Block** — Scroll-triggered cinematic location reveal
- **Retail Universe** — Dual infinite-scroll brand tickers + zoned retail card grid
- **Fashion Avenue (Luxury)** — Dark-mode editorial layout with brand grid
- **Dining & Lifestyle** — Category cards + full-bleed fountain-view feature
- **Entertainment Hub** — Interactive attraction switcher with cinematic crossfade
- **Events Platform** — Event grid with CTA modal for event enquiries
- **Leasing Packages** — 3-tier interactive selector with partner testimonials
- **Custom Gold Cursor** — Magnetic follower cursor with blend mode
- **Floating Side Nav** — Right-rail pill indicators tracking active section
- **Mode Toggle** — Explore / Leasing / Events mode switcher in navbar
- **Full-screen Menu** — Animated overlay navigation with numbered section list

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Intersection | react-intersection-observer |
| Fonts | Cormorant Garamond + Montserrat + DM Mono |
| Images | Unsplash (production-quality free stock) |
| Deploy | Vercel (zero-config) |

---

## 📁 Project Structure

```
dubai-mall/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
│
└── src/
    ├── main.jsx                    # React entry point
    ├── App.jsx                     # Root + section tracking
    ├── index.css                   # Global styles + Tailwind
    │
    ├── data/
    │   └── content.js              # All hardcoded content & mock data
    │
    ├── hooks/
    │   └── useScrollAnimation.js   # Reusable Framer Motion variants
    │
    ├── components/
    │   ├── Navbar.jsx              # Sticky nav + full-screen menu + mode toggle
    │   ├── Hero.jsx                # Fullscreen cinematic hero section
    │   ├── Stats.jsx               # Animated counters + glassmorphism cards
    │   ├── VideoBlock.jsx          # Panoramic location reveal
    │   ├── SectionWrapper.jsx      # Reusable animated section container
    │   ├── Cursor.jsx              # Custom gold cursor with follower
    │   ├── LoadingScreen.jsx       # Animated intro loading screen
    │   └── Footer.jsx              # Contact details + links
    │
    └── sections/
        ├── Retail.jsx              # Brand tickers + zone cards
        ├── Luxury.jsx              # Fashion Avenue editorial
        ├── Dining.jsx              # F&B grid + fountain feature
        ├── Entertainment.jsx       # Interactive attraction switcher
        ├── Events.jsx              # Events grid + enquiry modal
        └── Leasing.jsx             # Packages + testimonials + CTA
```

---

## 🚀 Setup & Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Install

```bash
# Clone or unzip the project
cd dubai-mall

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🌐 Deployment (Vercel)

### Option 1 — Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# From project root
vercel

# Follow prompts:
# Framework: Vite
# Build Command: npm run build
# Output Directory: dist
# Install Command: npm install
```

### Option 2 — Vercel Dashboard

1. Push project to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **Deploy** ✅

### Build locally

```bash
npm run build
# Output in /dist folder — ready for any static host
```

---

## 🎨 Design System

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `obsidian` | `#0a0a0b` | Primary dark background |
| `sand` | `#f5f0e8` | Primary light text |
| `gold-500` | `#c99a1a` | Brand accent |
| `gold-400` | `#e2ba2a` | Highlights |
| `gold-300` | `#f4e490` | Shimmer peaks |

### Typography
| Role | Font | Weight |
|---|---|---|
| Display / Headlines | Cormorant Garamond | 300 (Light) |
| Body / UI | Montserrat | 300–600 |
| Labels / Metadata | DM Mono | 300–400 |

### Animation Variants (from `useScrollAnimation.js`)
- `fadeUp` — Opacity + Y translate on scroll
- `fadeLeft` / `fadeRight` — Directional reveals
- `scaleIn` — Scale from 85% + fade
- `staggerContainer` — Parent for child stagger
- `clipReveal` — Wipe reveal via clipPath
- `lineReveal` — Horizontal line grow

---

## 📅 5-Day Execution Plan

| Day | Focus | Deliverables |
|---|---|---|
| **Day 1** | Setup + Hero | Vite setup, Tailwind config, fonts, Hero section, loading screen |
| **Day 2** | Core sections | Stats, Retail, Luxury, VideoBlock |
| **Day 3** | Entertainment + Events | Attraction switcher, event grid, modal, dining section |
| **Day 4** | Polish | Cursor, navbar effects, leasing, footer, animation tuning |
| **Day 5** | Deploy + README | Vercel deploy, domain config, final QA, README |

---

## 🤖 AI Tools Used

| Tool | Usage |
|---|---|
| **Claude (Anthropic)** | Full code generation, architecture, component design |
| **Unsplash API** | High-quality photography (Dubai, retail, food, entertainment) |
| **Google Fonts** | Cormorant Garamond, Montserrat, DM Mono |
| **Framer Motion Docs** | Animation pattern reference |
| **Tailwind CSS Docs** | Utility class reference |

---

## 🧩 Customisation Guide

### Replace placeholder images
Images use Unsplash URLs. Replace with actual Dubai Mall photography:
```js
// In src/data/content.js
image: 'https://your-cdn.com/your-real-photo.jpg'
```

### Update contact details
```js
// In src/components/Footer.jsx and src/sections/Events.jsx
href="mailto:your-real@email.com"
```

### Add real video
```jsx
// In src/components/Hero.jsx — replace <img> with:
<video autoPlay muted loop playsInline className="...">
  <source src="/assets/videos/hero-reel.mp4" type="video/mp4" />
</video>
```

---

## 📄 License

This is a bespoke sales tool. All content is mock/representative data. 
Dubai Mall is a trademark of Emaar Malls Management LLC.
=======
# dubai-mall-sales-deck
>>>>>>> fe2b83f3575b0601cf914093106e5179ffbdf9e8
