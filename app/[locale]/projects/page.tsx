import { Suspense } from 'react';
import { unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectCard from '@/components/ProjectCard';
import ProjectFilters from '@/components/ProjectFilters';

export const metadata: Metadata = {
  title: 'Off-Plan & New Construction Projects',
  description: 'Explore verified development projects across Portugal with AI verification and blockchain escrow protection.',
};

export default function ProjectsPage({ 
  params: { locale },
  searchParams 
}: { 
  params: { locale: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('projects');

  // Mock data - in production, fetch from Supabase based on searchParams
  const projects = [
    {
      id: '1',
      slug: 'vista-mar-apartments',
      name: 'Vista Mar Apartments',
      name_pt: 'Apartamentos Vista Mar',
      type: 'apartment',
      status: 'pre-sales' as const,
      price_min: 280000,
      price_max: 450000,
      delivery_quarter: 'Q4 2025',
      description: 'Modern beachfront apartments with stunning ocean views',
      city: 'Lagos',
      escrow_enabled: true,
      energy_rating: 'A',
      units_total: 48,
      units_available: 32,
      images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
      developer: {
        id: '1',
        name: 'Algarve Premium Developments',
        impic_verified: true,
      },
      region: {
        id: 1,
        slug: 'algarve',
        name: 'Algarve',
      },
    },
    {
      id: '2',
      slug: 'green-valley-villas',
      name: 'Green Valley Villas',
      name_pt: 'Moradias Green Valley',
      type: 'villa',
      status: 'under-construction' as const,
      price_min: 680000,
      price_max: 950000,
      delivery_quarter: 'Q2 2026',
      description: 'Eco-friendly luxury villas with private pools',
      city: 'Cascais',
      escrow_enabled: true,
      energy_rating: 'A+',
      units_total: 12,
      units_available: 5,
      images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
      developer: {
        id: '2',
        name: 'Lisbon Coast Properties',
        impic_verified: true,
      },
      region: {
        id: 4,
        slug: 'cascais',
        name: 'Cascais',
      },
    },
    {
      id: '3',
      slug: 'urban-loft-porto',
      name: 'Urban Loft Porto',
      name_pt: 'Loft Urbano Porto',
      type: 'apartment',
      status: 'planning' as const,
      price_min: 195000,
      price_max: 320000,
      delivery_quarter: 'Q1 2027',
      description: 'Contemporary loft apartments in historic district',
      city: 'Porto',
      escrow_enabled: false,
      energy_rating: 'B',
      units_total: 24,
      units_available: 24,
      images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'],
      developer: {
        id: '3',
        name: 'Porto Urban Living',
        impic_verified: true,
      },
      region: {
        id: 3,
        slug: 'porto',
        name: 'Porto',
      },
    },
  ];

  const breadcrumbItems = [
    { label: t('title'), href: `/${locale}/projects` },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="container-custom">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('title')}</h1>
            <p className="text-lg text-gray-600">{t('subtitle')}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-20">
              <Suspense fallback={<div className="card p-6">Loading filters...</div>}>
                <ProjectFilters locale={locale} />
              </Suspense>
            </div>
          </aside>

          {/* Projects Grid */}
          <main className="lg:col-span-9 mt-8 lg:mt-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                {projects.length} {t('filters.all').toLowerCase()} {locale === 'pt' ? 'projetos encontrados' : 'projects found'}
              </p>
              
              <select className="input w-auto text-sm">
                <option>{locale === 'pt' ? 'Mais Recentes' : 'Most Recent'}</option>
                <option>{locale === 'pt' ? 'Preço: Menor para Maior' : 'Price: Low to High'}</option>
                <option>{locale === 'pt' ? 'Preço: Maior para Menor' : 'Price: High to Low'}</option>
                <option>{locale === 'pt' ? 'Entrega Mais Próxima' : 'Soonest Delivery'}</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} locale={locale} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="btn-secondary btn-sm" disabled>
                  {locale === 'pt' ? 'Anterior' : 'Previous'}
                </button>
                <button className="btn-primary btn-sm">1</button>
                <button className="btn-secondary btn-sm">2</button>
                <button className="btn-secondary btn-sm">3</button>
                <button className="btn-secondary btn-sm">
                  {locale === 'pt' ? 'Próximo' : 'Next'}
                </button>
              </nav>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
