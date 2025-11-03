// TypeScript types matching the Supabase database schema

export type CompanyKind = 'developer' | 'architect' | 'constructor' | 'prefab';
export type ProjectStatus = 'planning' | 'pre-sales' | 'under-construction' | 'delivered';

export interface Region {
  id: number;
  slug: string;
  name: string;
  name_pt?: string;
  description?: string;
  description_pt?: string;
  image_url?: string;
  meta_title?: string;
  meta_title_pt?: string;
  meta_description?: string;
  meta_description_pt?: string;
  created_at?: string;
}

export interface Company {
  id: string;
  kind: CompanyKind;
  name: string;
  slug: string;
  vat?: string;
  impic_license?: string;
  impic_verified: boolean;
  website?: string;
  email?: string;
  phone?: string;
  hq_city?: string;
  description?: string;
  description_pt?: string;
  logo_url?: string;
  risk_score?: number; // 0-100
  verified_badges?: string[]; // ['CE', 'ISO9001', 'ESG']
  created_at: string;
  updated_at?: string;
}

export interface Project {
  id: string;
  slug: string;
  developer_id?: string;
  developer?: Company;
  region_id?: number;
  region?: Region;
  name: string;
  name_pt?: string;
  type?: string; // apartment, villa, mixed-use
  status: ProjectStatus;
  price_min?: number;
  price_max?: number;
  delivery_quarter?: string; // e.g., 'Q4 2026'
  description?: string;
  description_pt?: string;
  features?: string[];
  features_pt?: string[];
  lat?: number;
  lng?: number;
  address?: string;
  city?: string;
  escrow_enabled: boolean;
  energy_rating?: string; // A+, A, B, etc.
  images?: string[];
  floor_plans?: string[];
  units_total?: number;
  units_available?: number;
  created_at: string;
  updated_at?: string;
}

export interface LandParcel {
  id: string;
  region_id?: number;
  region?: Region;
  title: string;
  title_pt?: string;
  description?: string;
  description_pt?: string;
  price?: number;
  area_m2?: number;
  zoning?: string; // residential, commercial, mixed
  permit_status?: string; // approved, pending, not-required
  build_potential_score?: number; // 0-100 AI score
  lat?: number;
  lng?: number;
  address?: string;
  city?: string;
  images?: string[];
  documents?: string[];
  owner_contact?: {
    name?: string;
    email?: string;
    phone?: string;
  };
  features?: string[];
  utilities?: string[]; // water, electricity, sewage, gas
  created_at: string;
  updated_at?: string;
}

export interface CompanyProjectHistory {
  id: string;
  company_id: string;
  company?: Company;
  title: string;
  year?: number;
  city?: string;
  description?: string;
  images?: string[];
  delivered: boolean;
  value?: number;
  created_at: string;
}

export interface Document {
  id: string;
  subject_type: 'project' | 'land' | 'company';
  subject_id: string;
  kind: string; // license, zoning, floorplan, render, contract
  title?: string;
  url: string; // Supabase storage path
  file_name?: string;
  file_size?: number;
  mime_type?: string;
  created_at: string;
}

export interface Inquiry {
  id: string;
  subject_type: 'project' | 'land' | 'company' | 'general';
  subject_id?: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  locale?: string;
  status?: 'new' | 'contacted' | 'qualified' | 'closed';
  created_at: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  title_pt?: string;
  excerpt?: string;
  excerpt_pt?: string;
  content: string;
  content_pt?: string;
  author?: string;
  category?: string;
  tags?: string[];
  featured_image?: string;
  published: boolean;
  published_at?: string;
  created_at: string;
  updated_at?: string;
}

// Search and filter types
export interface ProjectFilters {
  region?: string;
  status?: ProjectStatus;
  priceMin?: number;
  priceMax?: number;
  type?: string;
  escrowEnabled?: boolean;
}

export interface LandFilters {
  region?: string;
  priceMin?: number;
  priceMax?: number;
  areaMin?: number;
  areaMax?: number;
  zoning?: string;
  permitStatus?: string;
}

export interface CompanyFilters {
  kind?: CompanyKind;
  verified?: boolean;
  city?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
