# Luxe Haven — Premium Hotel Booking Website

A modern, mobile-first, luxury hotel booking website built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**. Production-ready, SEO-optimized, and designed for easy deployment on Vercel.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

---

## 🏨 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, featured rooms, amenities, testimonial, CTA |
| Rooms | `/rooms` | All rooms with details, specs, features |
| Pricing | `/pricing` | Responsive pricing tables (weekday/weekend/peak) |
| Gallery | `/gallery` | Filterable image grid with lightbox |
| About | `/about` | Story, values, team section |
| Contact | `/contact` | Contact info, embedded Google Maps, message form |
| Booking | `/booking` | Full booking form with client-side validation |

---

## ✨ Features

- **Mobile-first responsive design** across all breakpoints
- **Sticky navbar** with animated mobile hamburger menu
- **Smooth scroll-triggered animations** (IntersectionObserver)
- **Floating WhatsApp button** with tooltip
- **Client-side form validation** (booking & contact)
- **Image lightbox** in gallery with keyboard-friendly navigation
- **SEO optimized** (metadata, sitemap, robots, semantic HTML)
- **Accessible** (ARIA labels, focus states, proper heading hierarchy)
- **Performance optimized** (Next.js Image, font optimization, lazy loading)
- **Luxury design system** (gold accents, Playfair Display + Lora fonts, soft shadows)
- **Custom 404 page**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone or download the project
cd luxe-haven-hotel

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
luxe-haven-hotel/
├── public/                    # Static assets
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (fonts, navbar, footer)
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Global styles + Tailwind
│   │   ├── not-found.tsx      # Custom 404
│   │   ├── sitemap.ts         # Dynamic sitemap
│   │   ├── robots.ts          # Robots.txt
│   │   ├── rooms/page.tsx     # Rooms page
│   │   ├── pricing/page.tsx   # Pricing page
│   │   ├── gallery/
│   │   │   ├── layout.tsx     # Gallery metadata
│   │   │   └── page.tsx       # Gallery page (client)
│   │   ├── about/page.tsx     # About page
│   │   ├── contact/page.tsx   # Contact page
│   │   └── booking/
│   │       ├── layout.tsx     # Booking metadata
│   │       └── page.tsx       # Booking form (client)
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky nav + mobile menu
│   │   ├── Footer.tsx         # Site footer
│   │   ├── WhatsAppButton.tsx # Floating WhatsApp
│   │   ├── PageHeader.tsx     # Reusable page header
│   │   └── ScrollReveal.tsx   # Scroll animation wrapper
│   └── data/
│       └── site-data.ts       # All site content & configuration
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## ⚙️ Customization

### Site Content
All text, rooms, pricing, and images are centralized in `src/data/site-data.ts`. Edit this single file to customize:
- Hotel name, tagline, contact details
- Room names, descriptions, prices, images
- Pricing tables
- Gallery images
- Navigation links

### Design Tokens
Colors and fonts are in `tailwind.config.js`:
- `cream` — background tones
- `gold` — accent/luxury color
- `charcoal` — text/dark elements
- Fonts: Playfair Display (headings), Lora (body), DM Sans (UI)

### Google Maps
Update the `mapEmbedUrl` in `src/data/site-data.ts` with your own Google Maps embed URL.

### WhatsApp Number
Update the `whatsapp` field in `SITE_CONFIG` with your WhatsApp number (include country code, no + sign).

---

## 🚢 Deployment on Vercel (Free Tier)

### Option 1: Via GitHub (Recommended)

1. Push code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → Sign up / Log in
3. Click **"New Project"** → Import your GitHub repo
4. Framework will auto-detect as **Next.js**
5. Click **Deploy** — done!

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts (select defaults)
# Production deploy:
vercel --prod
```

### Custom Domain (Optional)

1. In Vercel dashboard → Your Project → **Settings** → **Domains**
2. Add your domain (e.g., `luxehaven.com`)
3. Update DNS at your registrar:
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com` (for www)
4. SSL is automatic
5. Update `sitemap.ts` and `robots.ts` with your actual domain

---

## 🔌 Future Backend Integration

The booking form is structured for easy backend connection:

### Supabase (Free Tier)
```typescript
// In booking/page.tsx, replace the simulate API call with:
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const { error } = await supabase
  .from('bookings')
  .insert([formData])
```

### Firebase (Free Tier)
```typescript
import { getFirestore, collection, addDoc } from 'firebase/firestore'
import { app } from '@/lib/firebase'

const db = getFirestore(app)
await addDoc(collection(db, 'bookings'), formData)
```

### Email Notifications
Use [Resend](https://resend.com) (free tier: 3000 emails/month) or create a Next.js API route at `app/api/bookings/route.ts`.

---

## 💰 Cost Summary

| Service | Cost | Notes |
|---------|------|-------|
| Vercel Hosting | **Free** | Generous free tier for personal/small sites |
| Supabase DB | **Free** | 500MB database, 50K auth users |
| Resend (email) | **Free** | 3,000 emails/month |
| Domain | ~$10-15/yr | Optional (Namecheap, Cloudflare) |
| Images | **Free** | Using Unsplash (replace with your own) |
| **Total** | **~$0-15/yr** | |

---

## 📝 Notes

- Replace Unsplash images with your own hotel photography for production
- Add real Google Maps embed URL for your location
- The contact form currently has no backend — integrate with your preferred email service
- Consider adding Google Analytics via `next/script` for tracking
- For production, add proper error boundaries and loading states

---

## License

MIT — Use freely for personal or commercial projects.
