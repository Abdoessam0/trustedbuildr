import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import SearchBar from '@/components/SearchBar';
import RegionCard from '@/components/RegionCard';
import VerificationBadge from '@/components/VerificationBadge';
import { Building, Shield, Home, TrendingUp, CheckCircle, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'TrustedBuildr.pt - From Land to Living, Trust Every Build',
  description: 'Verified marketplace for land, off-plan projects, and construction partners in Portugal. AI verification, blockchain escrow, transparent building.',
};

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('home');

  // Mock data - in production, fetch from Supabase
  const featuredRegions = [
    {
      id: 1,
      slug: 'algarve',
      name: 'Algarve',
      name_pt: 'Algarve',
      description: 'Southern coast region with beautiful beaches and year-round sunshine',
      description_pt: 'Região costeira do sul com praias lindas e sol durante todo o ano',
      image_url: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800',
    },
    {
      id: 2,
      slug: 'lisbon',
      name: 'Lisbon',
      name_pt: 'Lisboa',
      description: 'Capital city with rich culture and growing tech scene',
      description_pt: 'Cidade capital com cultura rica e cena tecnológica em crescimento',
      image_url: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800',
    },
    {
      id: 3,
      slug: 'porto',
      name: 'Porto',
      name_pt: 'Porto',
      description: 'Historic city known for port wine and stunning architecture',
      description_pt: 'Cidade histórica conhecida pelo vinho do Porto e arquitetura deslumbrante',
      image_url: 'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800',
    },
  ];

  const featuredPartners = [
    {
      id: '1',
      name: 'Vila Nova Developments',
      kind: 'developer',
      impic_verified: true,
      logo_url: null,
      projects_count: 12,
    },
    {
      id: '2',
      name: 'Arquitetura Moderna',
      kind: 'architect',
      impic_verified: true,
      logo_url: null,
      projects_count: 25,
    },
    {
      id: '3',
      name: 'BuildTech Construction',
      kind: 'constructor',
      impic_verified: true,
      logo_url: null,
      projects_count: 18,
    },
  ];

  const stats = [
    { label: t('stats.verifiedProjects'), value: '150+', icon: Building },
    { label: t('stats.landParcels'), value: '200+', icon: Home },
    { label: t('stats.trustedPartners'), value: '50+', icon: CheckCircle },
    { label: t('stats.totalValue'), value: '€120M+', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-muted via-white to-brand-accent py-20 md:py-32">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              {t('hero.title')}
              <br />
              <span className="text-brand">{t('hero.subtitle')}</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t('hero.description')}
            </p>
            
            {/* Hero Search */}
            <SearchBar 
              variant="hero" 
              placeholder={t('hero.searchPlaceholder')}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-accent text-brand mb-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="section-title">{t('howItWorks.title')}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 text-center shadow-card">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent text-brand mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('howItWorks.step1.title')}
              </h3>
              <p className="text-gray-600">
                {t('howItWorks.step1.description')}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-card">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-100 text-success-600 mb-6">
                <Lock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('howItWorks.step2.title')}
              </h3>
              <p className="text-gray-600">
                {t('howItWorks.step2.description')}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-card">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent text-brand-dark mb-6">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('howItWorks.step3.title')}
              </h3>
              <p className="text-gray-600">
                {t('howItWorks.step3.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Regions Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="section-title">{t('regions.title')}</h2>
              <p className="section-subtitle">{t('regions.subtitle')}</p>
            </div>
              <a
                href="#"
                aria-disabled="true"
                className="hidden md:inline-flex btn-outline btn-md cursor-not-allowed opacity-60"
              >
              {t('regions.viewAll')}
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredRegions.map((region) => (
              <RegionCard
                key={region.id}
                region={region}
                locale={locale}
                stats={{ projects: Math.floor(Math.random() * 30) + 10, land: Math.floor(Math.random() * 50) + 20 }}
              />
            ))}
          </div>

          <div className="text-center md:hidden">
            <a
              href="#"
              aria-disabled="true"
              className="btn-outline btn-md cursor-not-allowed opacity-60"
            >
              {t('regions.viewAll')}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Partners Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">{t('featuredPartners.title')}</h2>
            <p className="section-subtitle mx-auto">{t('featuredPartners.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {featuredPartners.map((partner) => (
                <a
                  key={partner.id}
                  href="#"
                  aria-disabled="true"
                  className="card p-6 hover:shadow-card-hover transition-shadow cursor-not-allowed opacity-60"
                >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-brand-light to-brand flex items-center justify-center text-white text-2xl font-bold">
                    {partner.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 mb-1 truncate">{partner.name}</h3>
                    {partner.impic_verified && (
                      <VerificationBadge type="impic" size="sm" />
                    )}
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {partner.projects_count} completed projects
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand to-brand-dark text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {locale === 'pt' ? 'Pronto para começar?' : 'Ready to Get Started?'}
          </h2>
          <p className="text-xl text-brand-accent mb-8 max-w-2xl mx-auto">
            {locale === 'pt' 
              ? 'Junte-se ao TrustedBuildr e faça parte do futuro da construção verificada'
              : 'Join TrustedBuildr and be part of the verified construction future'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`/${locale}/projects`}
            className="btn bg-white text-brand hover:bg-gray-100 btn-lg"
          >
              {locale === 'pt' ? 'Explorar Projetos' : 'Explore Projects'}
            </a>
            <a
            href="#"
            aria-disabled="true"
            className="btn border-2 border-white text-white hover:bg-white/10 btn-lg cursor-not-allowed opacity-60"
          >
              {locale === 'pt' ? 'Candidatar como Parceiro' : 'Apply as Partner'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
