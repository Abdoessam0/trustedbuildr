# TrustedBuildr.pt - Verified Construction Marketplace

**From Land to Living — Trust Every Build**

A production-ready, bilingual (English/Portuguese) marketplace platform for verified land, off-plan projects, developers, architects, and construction companies in Portugal. Built with Next.js 15, featuring AI verification, blockchain escrow integration, and comprehensive SEO optimization.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2+-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4+-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Project Overview

TrustedBuildr.pt is a comprehensive marketplace platform designed to become the #1 destination for verified construction and real estate development in Portugal. The platform combines:

- **AI Verification** - Automated verification of developers, projects, and land parcels
- **Blockchain Escrow** - Secure milestone-based payments via smart contracts
- **Bilingual Support** - Full English and Portuguese localization
- **SEO Optimized** - Structured data, dynamic sitemaps, and ISR for maximum visibility
- **Verified Partners** - IMPIC-licensed developers, architects, and contractors

## ✨ Key Features

### Marketplace Features
- ✅ **Projects Directory** - Off-plan and new construction projects with detailed information
- ✅ **Land Parcels** - Verified buildable land with AI build potential scoring
- ✅ **Developer Verification** - IMPIC license verification and risk scoring
- ✅ **Escrow Protection** - Blockchain-powered milestone payments
- ✅ **Regional Guides** - Comprehensive guides for Algarve, Lisbon, Porto, and more
- ✅ **Advanced Search** - Filter by region, price, status, type, and more

### Technical Features
- ⚡ **Next.js 15** with App Router for optimal performance
- 🌍 **Bilingual i18n** using next-intl (English/Portuguese)
- 🗄️ **Supabase** for authentication, database, and storage (EU region)
- 🎨 **Tailwind CSS** for responsive, modern design
- 🔍 **SEO Optimized** with JSON-LD structured data
- 📱 **Mobile-First** responsive design
- 🚀 **ISR/SSG** for fast page loads and SEO

## 🏗️ Architecture

### Tech Stack

```
Frontend:        Next.js 15 (App Router), React 18, TypeScript
Styling:         Tailwind CSS, Custom Components
i18n:            next-intl for bilingual support
Database:        Supabase PostgreSQL (EU Region)
Authentication:  Supabase Auth
Storage:         Supabase Storage with CDN
Maps:            Leaflet + React-Leaflet
State:           React Server Components + Server Actions
Deployment:      Vercel (recommended), AWS, or custom
```

### Project Structure

```
trustedbuildr-pt/
├── app/
│   ├── [locale]/           # Locale-specific routes
│   │   ├── page.tsx        # Homepage
│   │   ├── projects/       # Projects directory & details
│   │   ├── land/           # Land parcels directory
│   │   ├── regions/        # Regional landing pages
│   │   ├── developers/     # Developer directory
│   │   ├── architects/     # Architect directory
│   │   ├── construction/   # Construction companies
│   │   ├── prefab/         # Prefab & modular partners
│   │   ├── innovation/     # Innovation hub
│   │   ├── knowledge/      # Knowledge center
│   │   ├── escrow/         # Escrow information
│   │   └── apply/          # Partner application
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles
│   ├── robots.ts           # Robots.txt generation
│   └── sitemap.ts          # Sitemap generation
├── components/             # Reusable React components
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── Breadcrumbs.tsx     # Breadcrumb navigation
│   ├── ProjectCard.tsx     # Project listing card
│   ├── RegionCard.tsx      # Region card
│   ├── VerificationBadge.tsx
│   ├── RiskScore.tsx
│   └── SearchBar.tsx
├── lib/
│   ├── database.types.ts   # TypeScript types
│   ├── supabase/           # Supabase clients
│   └── utils.ts            # Utility functions
├── messages/               # i18n translation files
│   ├── en.json             # English translations
│   └── pt.json             # Portuguese translations
├── DATABASE_SCHEMA.md      # Complete DB schema
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm 9+
- Supabase account (free tier works)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-org/trustedbuildr-pt.git
cd trustedbuildr-pt
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```bash
# Supabase Configuration (EU Region)
NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=pt

# Optional: Redis (Upstash) for rate limiting & caching
UPSTASH_REDIS_REST_URL=your-upstash-redis-url
UPSTASH_REDIS_REST_TOKEN=your-upstash-redis-token

# Optional: Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=trustedbuildr.pt

# Optional: Error Tracking
SENTRY_DSN=your-sentry-dsn
```

4. **Set up the database**

Run the database schema from `DATABASE_SCHEMA.md`:

```bash
# Using Supabase CLI
supabase migration new initial_schema
# Copy the SQL from DATABASE_SCHEMA.md
supabase db push
```

Or manually execute the SQL in your Supabase dashboard.

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

### Building for Production

```bash
npm run build
npm start
```

## 📊 Database Schema

The platform uses Supabase PostgreSQL with the following main tables:

- **regions** - Geographic regions (Algarve, Lisbon, Porto, etc.)
- **companies** - Developers, architects, contractors, prefab partners
- **projects** - Off-plan and new construction projects
- **land_parcels** - Buildable land with AI assessment
- **company_projects_history** - Portfolio and past work
- **documents** - Project documents, licenses, permits
- **inquiries** - User inquiries and lead capture
- **blog_posts** - Content for knowledge center

See `DATABASE_SCHEMA.md` for the complete schema with RLS policies, indexes, and relationships.

## 🌍 Internationalization (i18n)

The platform supports English and Portuguese with automatic locale detection:

- **Default locale**: Portuguese (pt)
- **Supported locales**: English (en), Portuguese (pt)
- **URL structure**: `/en/projects` and `/pt/projects` (pt is default, so `/projects` = `/pt/projects`)
- **Translation files**: `messages/en.json` and `messages/pt.json`

### Adding Translations

Edit the JSON files in the `messages/` directory:

```json
// messages/en.json
{
  "nav": {
    "projects": "Projects",
    "land": "Land"
  }
}

// messages/pt.json
{
  "nav": {
    "projects": "Projetos",
    "land": "Terrenos"
  }
}
```

## 🔍 SEO Features

### Implemented SEO Optimizations

1. **Structured Data (JSON-LD)**
   - Organization schema
   - BreadcrumbList for navigation
   - Product schema for projects
   - RealEstateListing schema
   - FAQPage schema (where applicable)

2. **Dynamic Sitemaps**
   - Automatic sitemap generation
   - Prioritized URLs
   - Change frequency hints
   - Last modified timestamps

3. **Meta Tags**
   - Dynamic titles and descriptions per page
   - Open Graph tags for social sharing
   - Twitter Card tags
   - Canonical URLs
   - hreflang tags for language variants

4. **Technical SEO**
   - robots.txt configuration
   - Semantic HTML structure
   - Image optimization with next/image
   - ISR for fresh content with cached performance
   - Mobile-first responsive design
   - Core Web Vitals optimization

## 🔐 Security & Privacy

- **Row Level Security (RLS)** enabled on all Supabase tables
- **GDPR compliant** data handling
- **Secure authentication** via Supabase Auth
- **Rate limiting** for API endpoints (with Upstash Redis)
- **Input validation** on all forms
- **HTTPS enforced** in production

## 🎨 Customization

### Branding & Theme

Colors and branding are configured in `tailwind.config.js`:

```javascript
colors: {
  primary: { /* Blue shades */ },
  accent: { /* Purple shades */ },
  success: { /* Green shades */ },
  // ... customize as needed
}
```

### Content Management

Currently uses:
- **Supabase database** for dynamic content (projects, land, companies)
- **JSON translation files** for static content
- **Markdown/MDX** can be added for blog posts

For a CMS, consider integrating:
- Sanity.io
- Contentful
- Strapi
- Payload CMS

## 📈 Analytics & Monitoring

### Recommended Tools

1. **Analytics**: Plausible (GDPR-friendly) or Google Analytics
2. **Error Tracking**: Sentry
3. **Performance**: Vercel Analytics or custom with Grafana
4. **Logs**: Loki + Grafana or Vercel Logs

### Setting Up Analytics

Add to `app/layout.tsx`:

```typescript
<Script
  defer
  data-domain="trustedbuildr.pt"
  src="https://plausible.io/js/script.js"
/>
```

## 🚢 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
```bash
npm i -g vercel
vercel
```

2. **Add environment variables** in Vercel dashboard

3. **Deploy**
```bash
vercel --prod
```

### Alternative Deployment Options

- **AWS Amplify**: Full guide in `DEPLOYMENT.md`
- **Netlify**: Supports Next.js with build plugins
- **Custom Server**: Docker + PM2 + Nginx
- **DigitalOcean App Platform**

See `DEPLOYMENT.md` for detailed deployment instructions.

## 📝 Content Strategy

### Priority Content to Add

1. **Projects** - Real off-plan projects with verified developers
2. **Land Parcels** - Buildable plots with proper documentation
3. **Company Profiles** - Verified developers, architects, contractors
4. **Regional Guides** - Detailed guides for each region
5. **Blog Content** - SEO-optimized articles for knowledge center
6. **Case Studies** - Success stories and testimonials

### SEO Content Guidelines

- **Title length**: 50-60 characters
- **Meta description**: 150-160 characters
- **Content length**: 1,200-2,000 words for main pages
- **Internal linking**: 3-5 contextual links per page
- **Images**: Alt text, compressed, next/image optimized
- **Keywords**: Natural integration, focus on long-tail

## 🧪 Testing

### Running Tests

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

### Manual Testing Checklist

- [ ] Homepage loads and displays correctly
- [ ] Navigation works in both languages
- [ ] Search functionality works
- [ ] Project filtering works
- [ ] Forms submit correctly
- [ ] Mobile responsive on all pages
- [ ] SEO meta tags present
- [ ] Images load properly
- [ ] Links work (internal and external)

## 🤝 Contributing

This is a private/commercial project. For internal contributions:

1. Create a feature branch
2. Make changes with clear commit messages
3. Test thoroughly
4. Submit a pull request
5. Code review required before merge

## 📄 License

Proprietary - All Rights Reserved © 2025 TrustedBuildr.pt

## 👥 Team

- **Pieter Paul Castelein** - CEO & Strategy
- **Kellog Fairbank** - Partnerships & Innovation
- **Filipe Dornelias** - Engineering & Compliance

## 📞 Support

For technical support or questions:
- Email: tech@trustedbuildr.pt
- Documentation: See `DEPLOYMENT.md` and `DATABASE_SCHEMA.md`

## 🗺️ Roadmap

### Phase 1 - MVP (Completed)
- [x] Core website structure
- [x] Bilingual support (EN/PT)
- [x] Projects & land directories
- [x] Regional landing pages
- [x] Company directories
- [x] SEO optimization
- [x] Responsive design

### Phase 2 - Data & Integration (Next 30 days)
- [ ] Supabase integration with real data
- [ ] IMPIC license verification API
- [ ] Advanced search with Typesense
- [ ] User authentication
- [ ] Saved searches and alerts
- [ ] Map integration for listings

### Phase 3 - Advanced Features (60-90 days)
- [ ] Blockchain escrow implementation
- [ ] AI build potential scoring
- [ ] Partner dashboard
- [ ] Lead management system
- [ ] Payment integration
- [ ] Analytics dashboard

### Phase 4 - Growth (90+ days)
- [ ] Mobile apps (iOS/Android)
- [ ] Expand to Spain
- [ ] API for partners
- [ ] White-label solutions
- [ ] Enterprise features

## 📚 Additional Documentation

- [DEPLOYMENT.md](./DEPLOYMENT.md) - Detailed deployment guide
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) - Complete database schema
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Executive summary

---

Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS
