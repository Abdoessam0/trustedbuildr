# TrustedBuildr.pt Database Schema

Complete Supabase PostgreSQL schema for the TrustedBuildr.pt marketplace platform.

## Overview

The schema supports:
- Multi-region real estate marketplace
- Developer/architect/contractor verification
- AI-powered land assessment
- Blockchain escrow integration
- Bilingual content (English/Portuguese)
- Full-text search capabilities

## Schema Definition (SQL)

```sql
-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis"; -- For geospatial data

-- REGIONS
CREATE TABLE regions (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_pt TEXT,
  description TEXT,
  description_pt TEXT,
  image_url TEXT,
  meta_title TEXT,
  meta_title_pt TEXT,
  meta_description TEXT,
  meta_description_pt TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- COMPANY KIND ENUM
CREATE TYPE company_kind AS ENUM ('developer', 'architect', 'constructor', 'prefab');

-- COMPANIES (Developers, Architects, Constructors, Prefab)
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  kind company_kind NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  vat TEXT,
  impic_license TEXT,
  impic_verified BOOLEAN DEFAULT FALSE,
  website TEXT,
  email TEXT,
  phone TEXT,
  hq_city TEXT,
  description TEXT,
  description_pt TEXT,
  logo_url TEXT,
  risk_score INT CHECK (risk_score >= 0 AND risk_score <= 100),
  verified_badges TEXT[], -- ['CE', 'ISO9001', 'ESG']
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_companies_kind ON companies(kind);
CREATE INDEX idx_companies_slug ON companies(slug);
CREATE INDEX idx_companies_impic_verified ON companies(impic_verified);

-- PROJECT STATUS ENUM
CREATE TYPE project_status AS ENUM ('planning', 'pre-sales', 'under-construction', 'delivered');

-- PROJECTS (Off-plan & New Construction)
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  developer_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  region_id INT REFERENCES regions(id),
  name TEXT NOT NULL,
  name_pt TEXT,
  type TEXT, -- apartment, villa, mixed-use
  status project_status NOT NULL DEFAULT 'planning',
  price_min NUMERIC,
  price_max NUMERIC,
  delivery_quarter TEXT, -- e.g., 'Q4 2026'
  description TEXT,
  description_pt TEXT,
  features TEXT[],
  features_pt TEXT[],
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  address TEXT,
  city TEXT,
  escrow_enabled BOOLEAN DEFAULT FALSE,
  energy_rating TEXT,
  images TEXT[],
  floor_plans TEXT[],
  units_total INT,
  units_available INT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_slug ON projects(slug);
CREATE INDEX idx_projects_developer ON projects(developer_id);
CREATE INDEX idx_projects_region ON projects(region_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_location ON projects USING GIST (ll_to_earth(lat, lng));

-- LAND PARCELS
CREATE TABLE land_parcels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  region_id INT REFERENCES regions(id),
  title TEXT NOT NULL,
  title_pt TEXT,
  description TEXT,
  description_pt TEXT,
  price NUMERIC,
  area_m2 NUMERIC,
  zoning TEXT, -- residential, commercial, mixed
  permit_status TEXT, -- approved, pending, not-required
  build_potential_score INT CHECK (build_potential_score >= 0 AND build_potential_score <= 100),
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  address TEXT,
  city TEXT,
  images TEXT[],
  documents TEXT[],
  owner_contact JSONB,
  features TEXT[],
  utilities TEXT[], -- water, electricity, sewage, gas
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_land_region ON land_parcels(region_id);
CREATE INDEX idx_land_zoning ON land_parcels(zoning);
CREATE INDEX idx_land_location ON land_parcels USING GIST (ll_to_earth(lat, lng));

-- COMPANY PROJECT HISTORY
CREATE TABLE company_projects_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  year INT,
  city TEXT,
  description TEXT,
  images TEXT[],
  delivered BOOLEAN DEFAULT FALSE,
  value NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_history_company ON company_projects_history(company_id);

-- DOCUMENTS
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_type TEXT CHECK (subject_type IN ('project', 'land', 'company')),
  subject_id UUID NOT NULL,
  kind TEXT NOT NULL, -- license, zoning, floorplan, render, contract
  title TEXT,
  url TEXT NOT NULL, -- Supabase storage path
  file_name TEXT,
  file_size BIGINT,
  mime_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_documents_subject ON documents(subject_type, subject_id);

-- INQUIRIES
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_type TEXT CHECK (subject_type IN ('project', 'land', 'company', 'general')),
  subject_id UUID,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  locale TEXT DEFAULT 'pt',
  status TEXT DEFAULT 'new', -- new, contacted, qualified, closed
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_inquiries_created ON inquiries(created_at DESC);

-- BLOG POSTS
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  title_pt TEXT,
  excerpt TEXT,
  excerpt_pt TEXT,
  content TEXT NOT NULL,
  content_pt TEXT,
  author TEXT,
  category TEXT,
  tags TEXT[],
  featured_image TEXT,
  published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_blog_slug ON blog_posts(slug);
CREATE INDEX idx_blog_published ON blog_posts(published, published_at DESC);

-- ROW LEVEL SECURITY (RLS)

-- Enable RLS
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE land_parcels ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Public read for listings
CREATE POLICY "public_read_companies" ON companies FOR SELECT USING (true);
CREATE POLICY "public_read_projects" ON projects FOR SELECT USING (true);
CREATE POLICY "public_read_land" ON land_parcels FOR SELECT USING (true);
CREATE POLICY "public_read_blog" ON blog_posts FOR SELECT USING (published = true);

-- Authenticated users can create inquiries
CREATE POLICY "create_inquiries" ON inquiries
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Admin policies (requires auth.uid() in admin role)
CREATE POLICY "admin_all_companies" ON companies FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "admin_all_projects" ON projects FOR ALL
  TO authenticated
  USING (auth.jwt() ->> 'role' = 'admin')
  WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- FULL-TEXT SEARCH

-- Add tsvector columns
ALTER TABLE projects ADD COLUMN search_vector tsvector;
ALTER TABLE land_parcels ADD COLUMN search_vector tsvector;
ALTER TABLE companies ADD COLUMN search_vector tsvector;

-- Update functions
CREATE OR REPLACE FUNCTION projects_search_update() RETURNS trigger AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('portuguese', COALESCE(NEW.name, '')), 'A') ||
    setweight(to_tsvector('portuguese', COALESCE(NEW.description, '')), 'B') ||
    setweight(to_tsvector('portuguese', COALESCE(NEW.city, '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER projects_search_update_trigger
  BEFORE INSERT OR UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION projects_search_update();

-- Create GIN indexes for full-text search
CREATE INDEX idx_projects_search ON projects USING GIN(search_vector);
CREATE INDEX idx_land_search ON land_parcels USING GIN(search_vector);
CREATE INDEX idx_companies_search ON companies USING GIN(search_vector);

-- SEED DATA

-- Insert regions
INSERT INTO regions (slug, name, name_pt, description) VALUES
  ('algarve', 'Algarve', 'Algarve', 'Southern coast region with beautiful beaches'),
  ('lisbon', 'Lisbon', 'Lisboa', 'Capital city and metropolitan area'),
  ('porto', 'Porto', 'Porto', 'Second largest city in northern Portugal'),
  ('cascais', 'Cascais', 'Cascais', 'Coastal town near Lisbon'),
  ('sintra', 'Sintra', 'Sintra', 'UNESCO World Heritage mountain town');

```

## Storage Buckets

Configure these Supabase Storage buckets:

```sql
-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES
  ('project-images', 'project-images', true),
  ('land-images', 'land-images', true),
  ('company-logos', 'company-logos', true),
  ('documents', 'documents', false), -- Private documents
  ('blog-images', 'blog-images', true);

-- RLS policies for storage
CREATE POLICY "Public read project images" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Public read land images" ON storage.objects
  FOR SELECT USING (bucket_id = 'land-images');

CREATE POLICY "Public read company logos" ON storage.objects
  FOR SELECT USING (bucket_id = 'company-logos');
```

## Indexes Summary

- **Performance indexes**: On frequently queried columns (slug, status, region_id)
- **Geospatial indexes**: GIST indexes on lat/lng for map queries
- **Full-text search**: GIN indexes on tsvector columns
- **Foreign keys**: Automatic indexes on FK columns

## Relationships

```
regions
  ├── projects (region_id)
  └── land_parcels (region_id)

companies
  ├── projects (developer_id)
  └── company_projects_history (company_id)

projects/land_parcels/companies
  └── documents (subject_id)
  └── inquiries (subject_id)
```

## Best Practices

1. **Use ISR revalidation**: Trigger Next.js revalidation on INSERT/UPDATE via Supabase webhooks
2. **Cache heavily queried data**: Use Redis for region lists, company directories
3. **Optimize images**: Store in Supabase Storage with CDN, use next/image
4. **Monitor query performance**: Use pg_stat_statements for slow query detection
5. **Regular VACUUM**: Schedule maintenance for optimal performance

## Migration Notes

Run migrations in order:
1. Create extensions
2. Create types (enums)
3. Create tables
4. Create indexes
5. Enable RLS and create policies
6. Create functions and triggers
7. Insert seed data

Use Supabase migrations for version control:
```bash
supabase migration new initial_schema
supabase db push
```
