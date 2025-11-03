# TrustedBuildr.pt Deployment Guide

Complete guide for deploying TrustedBuildr.pt to production environments.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Vercel Deployment (Recommended)](#vercel-deployment)
3. [AWS Deployment](#aws-deployment)
4. [Netlify Deployment](#netlify-deployment)
5. [Custom Server Deployment](#custom-server-deployment)
6. [Database Setup](#database-setup)
7. [Environment Configuration](#environment-configuration)
8. [Post-Deployment Tasks](#post-deployment-tasks)
9. [Monitoring & Maintenance](#monitoring--maintenance)
10. [Troubleshooting](#troubleshooting)

---

## Pre-Deployment Checklist

Before deploying to production, ensure:

### Code Readiness
- [ ] All TypeScript errors resolved (`npm run type-check`)
- [ ] No ESLint errors (`npm run lint`)
- [ ] Production build succeeds (`npm run build`)
- [ ] All dependencies are up to date
- [ ] `.env.example` is properly documented

### Content Readiness
- [ ] Database schema deployed to Supabase
- [ ] Seed data added (regions, initial companies)
- [ ] Translation files complete (en.json, pt.json)
- [ ] Images optimized and uploaded to Supabase Storage
- [ ] Legal pages drafted (Privacy, Terms, Cookies)

### Configuration
- [ ] Environment variables ready for production
- [ ] Domain name registered
- [ ] SSL certificate ready (or using platform SSL)
- [ ] Analytics tracking configured
- [ ] Error tracking configured (Sentry)

### SEO & Performance
- [ ] Sitemap generation working
- [ ] robots.txt configured correctly
- [ ] Meta tags verified on all pages
- [ ] Open Graph images created
- [ ] Page speed tested (Lighthouse score >90)

---

## Vercel Deployment

**Recommended for Next.js applications**

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Connect Project

```bash
cd trustedbuildr-pt
vercel login
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Scope: Select your account/org
- Link to existing project? **N** (first time)
- Project name: `trustedbuildr-pt`
- Directory: `./`
- Override settings? **N**

### Step 3: Configure Environment Variables

In Vercel Dashboard:
1. Go to Project Settings → Environment Variables
2. Add all variables from `.env.example`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
NEXT_PUBLIC_SITE_URL=https://trustedbuildr.pt
```

### Step 4: Deploy to Production

```bash
vercel --prod
```

### Step 5: Configure Custom Domain

1. Go to Project Settings → Domains
2. Add domain: `trustedbuildr.pt`
3. Add domain: `www.trustedbuildr.pt` (optional)
4. Update DNS records as instructed:
   - Type: `A` Record
   - Name: `@`
   - Value: `76.76.21.21`
   - Type: `CNAME`
   - Name: `www`
   - Value: `cname.vercel-dns.com`

### Vercel Build Configuration

File: `vercel.json` (optional, for advanced config)

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1", "fra1"],
  "crons": [
    {
      "path": "/api/cron/sync-data",
      "schedule": "0 2 * * *"
    }
  ]
}
```

---

## AWS Deployment

### Option 1: AWS Amplify

**Best for**: Simple deployment with Git integration

1. **Create Amplify App**
```bash
aws amplify create-app --name trustedbuildr-pt --region eu-west-1
```

2. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect GitHub/GitLab
   - Select repository: `trustedbuildr-pt`
   - Branch: `main`

3. **Configure Build Settings**

Amplify will detect Next.js, but verify `amplify.yml`:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

4. **Environment Variables**
   - Go to App Settings → Environment variables
   - Add all required variables

5. **Deploy**
   - Amplify auto-deploys on git push
   - Custom domain: App Settings → Domain management

### Option 2: AWS EC2 + Docker

**Best for**: Full control and custom configuration

1. **Launch EC2 Instance**
   - AMI: Ubuntu 22.04 LTS
   - Instance type: t3.medium (minimum)
   - Region: eu-west-1 (Ireland - closest to Portugal)
   - Security group: Allow ports 22 (SSH), 80 (HTTP), 443 (HTTPS)

2. **Connect to Instance**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Dependencies**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Nginx
sudo apt install nginx -y

# Install Certbot for SSL
sudo apt install certbot python3-certbot-nginx -y
```

4. **Deploy Application**
```bash
# Clone repository
git clone https://github.com/your-org/trustedbuildr-pt.git
cd trustedbuildr-pt

# Install dependencies
npm install

# Create .env.local
nano .env.local
# (Paste environment variables)

# Build application
npm run build

# Install PM2 for process management
sudo npm install -g pm2

# Start application
pm2 start npm --name "trustedbuildr" -- start
pm2 save
pm2 startup
```

5. **Configure Nginx**

```bash
sudo nano /etc/nginx/sites-available/trustedbuildr
```

```nginx
server {
    listen 80;
    server_name trustedbuildr.pt www.trustedbuildr.pt;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/trustedbuildr /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Get SSL certificate
sudo certbot --nginx -d trustedbuildr.pt -d www.trustedbuildr.pt
```

---

## Netlify Deployment

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**
```bash
netlify login
```

3. **Initialize Site**
```bash
netlify init
```

4. **Configure Build Settings**

File: `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NEXT_TELEMETRY_DISABLED = "1"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

5. **Deploy**
```bash
netlify deploy --prod
```

---

## Custom Server Deployment

### Using Docker

1. **Create Dockerfile**

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

2. **Create docker-compose.yml**

```yaml
version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SUPABASE_URL=${NEXT_PUBLIC_SUPABASE_URL}
      - NEXT_PUBLIC_SUPABASE_ANON_KEY=${NEXT_PUBLIC_SUPABASE_ANON_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
      - NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
    restart: always
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - web
    restart: always
```

3. **Build and Run**

```bash
docker-compose up -d
```

---

## Database Setup

### Supabase Setup

1. **Create Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Region: **Europe West (Ireland)** - closest to Portugal
   - Plan: Pro ($25/mo) for production

2. **Run Schema**
   - Copy SQL from `DATABASE_SCHEMA.md`
   - Go to SQL Editor in Supabase dashboard
   - Paste and execute

3. **Configure Storage Buckets**
```sql
-- In Supabase SQL Editor
INSERT INTO storage.buckets (id, name, public) VALUES
  ('project-images', 'project-images', true),
  ('land-images', 'land-images', true),
  ('company-logos', 'company-logos', true),
  ('documents', 'documents', false),
  ('blog-images', 'blog-images', true);
```

4. **Set RLS Policies**
   - Policies are included in `DATABASE_SCHEMA.md`
   - Verify they're enabled in Table Editor → Policies

5. **Add Seed Data**
```sql
-- Insert regions
INSERT INTO regions (slug, name, name_pt) VALUES
  ('algarve', 'Algarve', 'Algarve'),
  ('lisbon', 'Lisbon', 'Lisboa'),
  ('porto', 'Porto', 'Porto'),
  ('cascais', 'Cascais', 'Cascais'),
  ('sintra', 'Sintra', 'Sintra');
```

### Database Backups

Enable automatic backups:
1. Go to Database → Backups
2. Enable daily backups
3. Retention: 7 days minimum

---

## Environment Configuration

### Production Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi... # KEEP SECRET!

# Site
NEXT_PUBLIC_SITE_URL=https://trustedbuildr.pt
NEXT_PUBLIC_DEFAULT_LOCALE=pt

# Redis (Upstash) - Optional
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxxx

# Analytics - Optional
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=trustedbuildr.pt

# Error Tracking - Optional
SENTRY_DSN=https://xxxxx@sentry.io/xxxxx
SENTRY_AUTH_TOKEN=xxxxx

# Email (SendGrid, Resend, etc.) - For future use
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=xxxxx
SMTP_FROM=noreply@trustedbuildr.pt
```

### Security Best Practices

1. **Never commit secrets** - Use `.env.local` locally
2. **Use different keys** for dev/staging/production
3. **Rotate keys regularly** (every 90 days)
4. **Use environment-specific URLs**
5. **Enable Supabase RLS** on all tables
6. **Use service role key** only in server-side code

---

## Post-Deployment Tasks

### Immediate (Day 1)

1. **Verify DNS propagation**
```bash
dig trustedbuildr.pt
nslookup trustedbuildr.pt
```

2. **Test all pages**
   - [ ] Homepage loads
   - [ ] Projects directory works
   - [ ] Search functions correctly
   - [ ] Forms submit successfully
   - [ ] Language switching works
   - [ ] Mobile responsive

3. **Check SSL certificate**
```bash
openssl s_client -connect trustedbuildr.pt:443
```

4. **Submit to search engines**
   - Google Search Console
   - Bing Webmaster Tools
   - Submit sitemap: `https://trustedbuildr.pt/sitemap.xml`

5. **Set up monitoring**
   - Uptime monitoring (UptimeRobot, Pingdom)
   - Error tracking (Sentry)
   - Analytics (Plausible/GA)

### Week 1

1. **Content review**
   - Check all text for typos
   - Verify translations
   - Update placeholder images
   - Add real project data

2. **SEO optimization**
   - Verify meta tags
   - Check structured data with Google Rich Results Test
   - Optimize images (compress, add alt text)
   - Internal linking audit

3. **Performance optimization**
   - Run Lighthouse audit
   - Optimize Core Web Vitals
   - Enable caching headers
   - Compress assets

### Month 1

1. **Marketing launch**
   - Social media announcement
   - Email to partners
   - Press release
   - Industry directories

2. **User feedback**
   - Set up feedback mechanism
   - Monitor user behavior
   - Track conversions
   - A/B test CTAs

---

## Monitoring & Maintenance

### Uptime Monitoring

**Recommended**: UptimeRobot (free)

- Monitor: `https://trustedbuildr.pt`
- Check interval: 5 minutes
- Alert contacts: team emails
- Status page: public

### Error Tracking

**Sentry Integration**

1. Install Sentry:
```bash
npm install @sentry/nextjs
```

2. Configure:
```bash
npx @sentry/wizard@latest -i nextjs
```

3. Sentry will create `sentry.client.config.ts` and `sentry.server.config.ts`

### Performance Monitoring

- **Vercel Analytics**: Built-in for Vercel deployments
- **Google Lighthouse**: Run weekly audits
- **Web Vitals**: Monitor LCP, FID, CLS

### Database Maintenance

- **Weekly**: Check slow queries
- **Monthly**: Analyze table sizes
- **Quarterly**: Optimize indexes
- **Yearly**: Archive old data

---

## Troubleshooting

### Common Issues

**Issue: Build fails with TypeScript errors**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Issue: Environment variables not working**
- Verify `.env.local` format
- Restart dev server
- Check for typos in variable names
- Ensure `NEXT_PUBLIC_` prefix for client-side vars

**Issue: Images not loading**
- Check Supabase Storage policies
- Verify image URLs are correct
- Ensure bucket is public (for public images)
- Check CORS configuration

**Issue: Database connection fails**
- Verify Supabase URL and keys
- Check RLS policies
- Ensure service role key for admin operations
- Test connection in Supabase dashboard

**Issue: Slow page loads**
- Enable ISR/SSG where possible
- Optimize images with next/image
- Add caching headers
- Use CDN for static assets
- Check database query performance

### Getting Help

- **Documentation**: See README.md, DATABASE_SCHEMA.md
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Community**: Discord, GitHub Discussions

---

## Rollback Procedures

### Vercel Rollback

1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Git Rollback

```bash
# Find commit to revert to
git log --oneline

# Create revert
git revert <commit-hash>
git push origin main

# Or hard reset (use with caution)
git reset --hard <commit-hash>
git push origin main --force
```

### Database Rollback

1. Go to Supabase → Database → Backups
2. Select backup point
3. Restore (creates new project)
4. Update environment variables
5. Test thoroughly before switching

---

**Deployment Complete!** 🎉

Your TrustedBuildr.pt site is now live and ready to serve users.

For ongoing support, refer to the monitoring dashboard and keep this guide handy for maintenance tasks.
