import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProjectCard from '@/components/ProjectCard';
import { MapPin, TrendingUp, Building, Home } from 'lucide-react';

// Generate static params for ISR
export async function generateStaticParams() {
  const regions = ['algarve', 'lisbon', 'porto', 'cascais', 'sintra'];
  const locales = ['en', 'pt'];
  
  return regions.flatMap(slug =>
    locales.map(locale => ({ slug, locale }))
  );
}

export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string; locale: string } 
}): Promise<Metadata> {
  const regionNames: Record<string, { en: string; pt: string }> = {
    algarve: { en: 'Algarve', pt: 'Algarve' },
    lisbon: { en: 'Lisbon', pt: 'Lisboa' },
    porto: { en: 'Porto', pt: 'Porto' },
    cascais: { en: 'Cascais', pt: 'Cascais' },
    sintra: { en: 'Sintra', pt: 'Sintra' },
  };

  const regionName = regionNames[params.slug]?.[params.locale as 'en' | 'pt'] || params.slug;

  return {
    title: `${regionName} - Verified Projects & Land`,
    description: `Explore verified development projects, land parcels, and construction partners in ${regionName}, Portugal.`,
  };
}

export const revalidate = 3600; // Revalidate every hour

export default function RegionPage({ 
  params: { slug, locale } 
}: { 
  params: { slug: string; locale: string } 
}) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('home');

  // Mock region data - in production, fetch from Supabase
  const regionData: Record<string, any> = {
    algarve: {
      name: 'Algarve',
      name_pt: 'Algarve',
      description: 'The Algarve is Portugal\'s southernmost region, famous for its Atlantic beaches, golf courses, and year-round sunshine.',
      description_pt: 'O Algarve é a região mais meridional de Portugal, famosa pelas suas praias atlânticas, campos de golfe e sol durante todo o ano.',
      image_url: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200',
      stats: {
        projects: 45,
        land: 78,
        developers: 23,
        avgPrice: 350000,
      },
    },
    lisbon: {
      name: 'Lisbon',
      name_pt: 'Lisboa',
      description: 'Portugal\'s capital and largest city, combining historic charm with a thriving tech scene and modern infrastructure.',
      description_pt: 'A capital e maior cidade de Portugal, combinando charme histórico com uma cena tecnológica próspera e infraestrutura moderna.',
      image_url: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=1200',
      stats: {
        projects: 82,
        land: 34,
        developers: 41,
        avgPrice: 520000,
      },
    },
    porto: {
      name: 'Porto',
      name_pt: 'Porto',
      description: 'Portugal\'s second city, known for port wine, stunning architecture, and a vibrant cultural scene.',
      description_pt: 'A segunda cidade de Portugal, conhecida pelo vinho do Porto, arquitetura deslumbrante e cena cultural vibrante.',
      image_url: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=1200',
      stats: {
        projects: 38,
        land: 29,
        developers: 19,
        avgPrice: 280000,
      },
    },
  };

  const region = regionData[slug];
  if (!region) notFound();

  const displayName = locale === 'pt' && region.name_pt ? region.name_pt : region.name;
  const displayDescription = locale === 'pt' && region.description_pt 
    ? region.description_pt 
    : region.description;

  // Mock projects for this region
  const regionProjects = [
    {
      id: '1',
      slug: 'vista-mar-apartments',
      name: 'Vista Mar Apartments',
      type: 'apartment',
      status: 'pre-sales' as const,
      price_min: 280000,
      price_max: 450000,
      delivery_quarter: 'Q4 2025',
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
    },
  ];

  const breadcrumbItems = [
    { label: locale === 'pt' ? 'Regioes' : 'Regions', href: '#' },
    { label: displayName },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section 
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${region.image_url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="relative container-custom h-full flex flex-col justify-end pb-12">
          <Breadcrumbs items={breadcrumbItems} />
          <h1 className="text-5xl font-bold text-white mt-4 mb-3">{displayName}</h1>
          <p className="text-xl text-white/90 max-w-3xl">{displayDescription}</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-accent text-brand mb-2">
                <Building className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{region.stats.projects}</div>
              <div className="text-sm text-gray-600">
                {locale === 'pt' ? 'Projetos' : 'Projects'}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success-100 text-success-600 mb-2">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{region.stats.land}</div>
              <div className="text-sm text-gray-600">
                {locale === 'pt' ? 'Terrenos' : 'Land Parcels'}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-accent text-brand-dark mb-2">
                <Home className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900">{region.stats.developers}</div>
              <div className="text-sm text-gray-600">
                {locale === 'pt' ? 'Promotores' : 'Developers'}
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-warning-100 text-warning-600 mb-2">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900">
                €{(region.stats.avgPrice / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600">
                {locale === 'pt' ? 'Preço Médio' : 'Avg Price'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {locale === 'pt' ? 'Projetos Destacados' : 'Featured Projects'}
            </h2>
            <a
              href={`/${locale}/projects?region=${slug}`}
              className="btn-outline btn-md"
            >
              {locale === 'pt' ? 'Ver Todos' : 'View All'}
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionProjects.map((project) => (
              <ProjectCard key={project.id} project={project} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">
            {locale === 'pt' 
              ? `Interessado em investir em ${displayName}?` 
              : `Interested in Investing in ${displayName}?`}
          </h2>
          <p className="text-xl text-brand-accent mb-8 max-w-2xl mx-auto">
            {locale === 'pt'
              ? 'Entre em contacto connosco para saber mais sobre oportunidades verificadas'
              : 'Contact us to learn more about verified opportunities'}
          </p>
          <a
            href={`/${locale}/contact`}
            className="btn bg-white text-brand hover:bg-gray-100 btn-lg"
          >
            {locale === 'pt' ? 'Contactar' : 'Get in Touch'}
          </a>
        </div>
      </section>
    </div>
  );
}

