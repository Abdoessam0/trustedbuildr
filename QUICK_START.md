# TrustedBuildr.pt - Quick Start Guide

**Get up and running in 10 minutes** ⚡

---

## Prerequisites

Before you begin, ensure you have:
- ✅ Node.js 18+ installed
- ✅ npm 9+ installed
- ✅ Git installed
- ✅ A code editor (VS Code recommended)
- ✅ A Supabase account (free tier works)

---

## 🚀 Installation (5 minutes)

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/trustedbuildr-pt.git
cd trustedbuildr-pt
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (~2-3 minutes).

### Step 3: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LOCALE=pt
```

**Where to find these values:**
1. Go to [supabase.com](https://supabase.com)
2. Create a new project (choose EU region - Ireland)
3. Go to Project Settings → API
4. Copy the URL and keys

### Step 4: Set Up Database

1. Go to your Supabase project
2. Click on "SQL Editor"
3. Open `DATABASE_SCHEMA.md` in this project
4. Copy the SQL code
5. Paste into Supabase SQL Editor
6. Click "Run"

This creates all tables, indexes, and policies.

### Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

🎉 **You're all set!**

---

## 📁 Project Structure (Quick Reference)

```
trustedbuildr-pt/
├── app/
│   └── [locale]/          # All pages (homepage, projects, etc.)
├── components/            # Reusable components
├── lib/                   # Utilities and types
├── messages/              # Translations (en.json, pt.json)
└── Documentation files    # README, DEPLOYMENT, etc.
```

---

## 🎯 Key Pages to Explore

1. **Homepage**: `app/[locale]/page.tsx`
2. **Projects**: `app/[locale]/projects/page.tsx`
3. **Regions**: `app/[locale]/regions/[slug]/page.tsx`
4. **About**: `app/[locale]/about/page.tsx`
5. **Contact**: `app/[locale]/contact/page.tsx`

---

## 🛠️ Common Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Generate sitemap (after build)
npm run postbuild
```

---

## 🌍 Language Switching

The site supports English and Portuguese:

- **Portuguese (default)**: http://localhost:3000/
- **English**: http://localhost:3000/en/

Translations are in:
- `messages/pt.json` (Portuguese)
- `messages/en.json` (English)

---

## 🎨 Customization Quick Wins

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    600: '#YOUR_COLOR',  // Main brand color
  },
}
```

### Update Logo

Replace the logo in `components/Header.tsx` and `components/Footer.tsx`.

### Add Content

Edit the mock data in page files to add real content.

---

## 📊 Database Quick Reference

### Main Tables

- **regions** - Geographic regions (Algarve, Lisbon, etc.)
- **companies** - Developers, architects, contractors
- **projects** - Off-plan projects
- **land_parcels** - Buildable land
- **inquiries** - Contact form submissions

See `DATABASE_SCHEMA.md` for complete schema.

---

## 🔍 Testing Checklist

Quick tests to verify everything works:

- [ ] Homepage loads
- [ ] Can switch between EN/PT
- [ ] Projects page displays
- [ ] Navigation menu works
- [ ] Mobile responsive (test at 375px width)
- [ ] Forms render correctly
- [ ] Images load
- [ ] No console errors

---

## 🐛 Common Issues

### Issue: "Module not found"
**Solution**: Run `npm install` again

### Issue: "Invalid Supabase URL"
**Solution**: Check `.env.local` for correct credentials

### Issue: "Port 3000 already in use"
**Solution**: Run `lsof -ti:3000 | xargs kill` or use a different port

### Issue: Build fails
**Solution**: 
1. Delete `.next` folder
2. Run `npm install`
3. Run `npm run build`

---

## 📚 Next Steps

Once you're comfortable with the basics:

1. **Read README.md** - Complete setup and features
2. **Review DEPLOYMENT.md** - How to deploy to production
3. **Check DATABASE_SCHEMA.md** - Understand data structure
4. **Explore Components** - See all reusable components
5. **Add Real Content** - Replace mock data with real projects

---

## 🎓 Learning Resources

### Next.js 14/15
- [Official Docs](https://nextjs.org/docs)
- [App Router Tutorial](https://nextjs.org/learn)

### Tailwind CSS
- [Official Docs](https://tailwindcss.com/docs)
- [Component Examples](https://tailwindui.com)

### Supabase
- [Official Docs](https://supabase.com/docs)
- [Auth Tutorial](https://supabase.com/docs/guides/auth)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React + TypeScript](https://react-typescript-cheatsheet.netlify.app/)

---

## 💬 Getting Help

### Documentation
- **Setup**: See README.md
- **Deployment**: See DEPLOYMENT.md
- **Database**: See DATABASE_SCHEMA.md
- **Launch**: See LAUNCH_CHECKLIST.md

### Code Examples
Every component is well-documented with comments explaining:
- Props and types
- Usage examples
- Customization options

### Community
- Next.js Discord
- Supabase Discord
- Stack Overflow

---

## 🚢 Ready to Deploy?

Once everything works locally:

1. **Build for production**: `npm run build`
2. **Deploy to Vercel**: `vercel --prod`
3. **Set up domain**: Configure DNS
4. **Add real content**: Projects, companies, land
5. **Launch**: Follow LAUNCH_CHECKLIST.md

See `DEPLOYMENT.md` for detailed instructions.

---

## ✅ Quick Win Checklist

Day 1:
- [x] Install and run locally
- [ ] Explore all pages
- [ ] Test language switching
- [ ] Review code structure
- [ ] Customize colors/branding

Week 1:
- [ ] Set up production Supabase
- [ ] Add 5 real projects
- [ ] Add 3 company profiles
- [ ] Write 2 blog articles
- [ ] Deploy to staging

Month 1:
- [ ] Deploy to production
- [ ] Configure custom domain
- [ ] Launch marketing
- [ ] Get first partners
- [ ] Achieve 1,000 visitors

---

## 🎉 You're Ready!

You now have a fully functional, production-ready marketplace platform running locally.

**Time to build something amazing!** 🚀

---

**Questions?** Check the comprehensive documentation in:
- README.md
- DEPLOYMENT.md  
- DATABASE_SCHEMA.md
- PROJECT_SUMMARY.md

**Last Updated**: January 27, 2025  
**Version**: 1.0
