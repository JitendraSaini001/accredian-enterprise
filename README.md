# Accredian Enterprise — Next.js Landing Page

A fully responsive clone of [enterprise.accredian.com](https://enterprise.accredian.com/) built with **Next.js 14 (App Router)**, **Tailwind CSS**, and a built-in lead capture API.

---

## 🚀 Live Demo

> Deploy to Vercel in one click (see deployment section below)

---

## 📁 Project Structure

```
accredian-enterprise/
├── app/
│   ├── globals.css              # Global styles, fonts, animations
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Main landing page
│   └── api/
│       └── leads/
│           └── route.ts         # POST /api/leads — lead capture API
├── components/
│   └── sections/
│       ├── Navbar.tsx           # Sticky responsive navbar with dropdowns
│       ├── Hero.tsx             # Hero with animated dashboard mockup
│       ├── Stats.tsx            # Animated count-up statistics
│       ├── Capabilities.tsx     # Platform features grid (8 cards)
│       ├── Process.tsx          # Interactive 4-step process
│       ├── Testimonials.tsx     # Auto-rotating testimonial carousel
│       ├── Partners.tsx         # Dual scrolling marquee of partners
│       ├── Contact.tsx          # Lead capture form with validation
│       └── Footer.tsx           # Full footer with navigation links
├── public/                      # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 🌐 Deployment on Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Click **Deploy** — zero configuration needed

Vercel auto-detects Next.js and deploys instantly.

---

## 🔌 API Endpoint

### `POST /api/leads`

Captures enterprise demo requests.

**Request Body:**
```json
{
  "fullName": "Priya Sharma",
  "workEmail": "priya@razorpay.com",
  "companyName": "Razorpay",
  "teamSize": "201 – 500 employees",
  "message": "We want to upskill our data team"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Demo request received! We'll reach out within 24 hours.",
  "leadId": "lead_1714000000_abc12"
}
```

**Error Response (400):**
```json
{
  "error": "Missing required fields: fullName, workEmail, companyName, teamSize"
}
```

### `GET /api/leads`
Returns all captured leads (for admin use).

> **Note:** The current implementation stores leads in memory. For production, replace with a MongoDB/PostgreSQL connection using the `leadId` and `createdAt` fields already built into the schema.

---

## ✅ Features Implemented

| Feature | Status |
|---|---|
| Fully responsive (mobile + desktop) | ✅ |
| Navigation with smooth scroll | ✅ |
| Hero section with dashboard mockup | ✅ |
| Animated count-up stats | ✅ |
| Platform capabilities grid (8 features) | ✅ |
| Interactive 4-step process | ✅ |
| Auto-rotating testimonials carousel | ✅ |
| Dual scrolling partner marquee | ✅ |
| Lead capture form with validation | ✅ |
| API route (POST /api/leads) | ✅ |
| Footer with links | ✅ |
| SEO metadata | ✅ |
| Reusable components | ✅ |
| Smooth scroll animations (IntersectionObserver) | ✅ |
| Custom fonts (Syne + DM Sans) | ✅ |
| Glass morphism design system | ✅ |

---

## 🤖 AI Usage

This project was built with assistance from **Claude (Anthropic)**. Here's exactly where AI helped and what was manually refined:

### Where AI helped:
- **Component scaffolding** — Initial structure of all 9 section components
- **Tailwind class selection** — Utility class combinations for glass effects, gradients, animations
- **API route boilerplate** — Basic Next.js route handler structure
- **CSS animations** — Keyframe definitions for marquee, fade-up, and count-up effects
- **Data content** — Testimonials, partner lists, and capabilities copy based on the reference site

### What was manually reviewed/improved:
- **Design decisions** — Dark theme with `#0a0a0f` base, Syne display font, indigo brand colors — chosen for enterprise feel
- **Animation timing** — IntersectionObserver delays tuned for natural stagger effect
- **Form validation logic** — Email regex, required field checks, loading/error/success states
- **Component interaction** — Process section step-click behavior, testimonial auto-rotate + manual nav
- **Responsive breakpoints** — Grid collapse behavior at `sm`, `lg` breakpoints manually verified
- **API schema design** — Lead object shape with `id`, `status`, `createdAt` fields

---

## 🔧 Improvements With More Time

1. **MongoDB integration** — Replace in-memory leads store with a proper MongoDB collection using Mongoose
2. **Email notifications** — Send confirmation email to user + notification to sales team via Resend/Nodemailer
3. **Admin dashboard** — Protected `/admin` page to view and manage all leads
4. **Animations with Framer Motion** — More fluid transitions using `framer-motion` instead of CSS-only
5. **Dark/light mode toggle** — System preference detection + manual toggle
6. **CMS integration** — Pull testimonials, partners, and capabilities from a headless CMS (Contentful/Sanity)
7. **Analytics** — Add Plausible or PostHog for tracking demo request conversion
8. **A/B testing** — Test different hero CTAs for conversion rate optimization
9. **Accessibility audit** — Full WCAG 2.1 AA compliance pass

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.2.5 | Framework (App Router) |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| Axios | 1.7 | HTTP client (available for external API calls) |
| Lucide React | 0.400 | Icon library |

---

## 📄 License

MIT — free to use and modify.
