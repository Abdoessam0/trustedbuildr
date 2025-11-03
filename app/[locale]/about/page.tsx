import { unstable_setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Shield, Target, Users, Zap, Award, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About TrustedBuildr - Our Mission & Vision',
  description: 'Learn about TrustedBuildr\'s mission to transform construction in Portugal through AI verification and blockchain technology.',
};

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  const isPortuguese = locale === 'pt';

  const breadcrumbItems = [
    { label: isPortuguese ? 'Sobre' : 'About' },
  ];

  const values = [
    {
      icon: Shield,
      title: isPortuguese ? 'Confiança' : 'Trust',
      description: isPortuguese 
        ? 'Verificação rigorosa de todos os parceiros e projetos'
        : 'Rigorous verification of all partners and projects',
    },
    {
      icon: Target,
      title: isPortuguese ? 'Transparência' : 'Transparency',
      description: isPortuguese
        ? 'Informação completa e acessível para todos'
        : 'Complete and accessible information for everyone',
    },
    {
      icon: Zap,
      title: isPortuguese ? 'Inovação' : 'Innovation',
      description: isPortuguese
        ? 'Tecnologia blockchain e IA para segurança máxima'
        : 'Blockchain and AI technology for maximum security',
    },
    {
      icon: Users,
      title: isPortuguese ? 'Comunidade' : 'Community',
      description: isPortuguese
        ? 'Construindo relações duradouras e confiáveis'
        : 'Building lasting and trustworthy relationships',
    },
  ];

  const team = [
    {
      name: 'Pieter Paul Castelein',
      role: isPortuguese ? 'CEO & Estratégia' : 'CEO & Strategy',
      bio: isPortuguese
        ? '15 anos de experiência em fintech e blockchain'
        : '15 years of experience in fintech and blockchain',
    },
    {
      name: 'Kellog Fairbank',
      role: isPortuguese ? 'Parcerias & Inovação' : 'Partnerships & Innovation',
      bio: isPortuguese
        ? 'Especialista em desenvolvimento sustentável'
        : 'Expert in sustainable development',
    },
    {
      name: 'Filipe Dornelias',
      role: isPortuguese ? 'Engenharia & Conformidade' : 'Engineering & Compliance',
      bio: isPortuguese
        ? 'Arquiteto de sistemas com foco em segurança'
        : 'Systems architect focused on security',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="container-custom">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="mt-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {isPortuguese ? 'Sobre o TrustedBuildr' : 'About TrustedBuildr'}
            </h1>
            <p className="text-lg text-gray-600">
              {isPortuguese
                ? 'Do Terreno à Casa — Confie em Cada Construção'
                : 'From Land to Living — Trust Every Build'}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {isPortuguese ? 'A Nossa Missão' : 'Our Mission'}
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              {isPortuguese
                ? 'Acelerar a entrega de habitação em Portugal através de um ecossistema verificado e transparente que conecta terrenos, projetos, promotores e investidores utilizando tecnologia de ponta.'
                : 'Accelerate housing delivery in Portugal through a verified and transparent ecosystem that connects land, projects, developers, and investors using cutting-edge technology.'}
            </p>
            <div className="flex justify-center gap-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-brand-accent text-brand-dark rounded-lg font-medium">
                <Award className="h-5 w-5" />
                <span>{isPortuguese ? 'Verificação AI' : 'AI Verification'}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-success-100 text-success-700 rounded-lg font-medium">
                <Shield className="h-5 w-5" />
                <span>{isPortuguese ? 'Escrow Blockchain' : 'Blockchain Escrow'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {isPortuguese ? 'Os Nossos Valores' : 'Our Values'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 text-center shadow-card">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent text-brand mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            {isPortuguese ? 'A Nossa Equipa' : 'Our Team'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-light to-brand mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-brand font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand text-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">
            {isPortuguese ? 'O Nosso Impacto' : 'Our Impact'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <div className="text-5xl font-bold mb-2">€3.2B</div>
              <div className="text-brand-accent">
                {isPortuguese ? 'Mercado Português' : 'Portuguese Market'}
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15%+</div>
              <div className="text-brand-accent">
                {isPortuguese ? 'Crescimento Anual' : 'Annual Growth'}
              </div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">150+</div>
              <div className="text-brand-accent">
                {isPortuguese ? 'Projetos Verificados' : 'Verified Projects'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container-custom text-center">
          <Heart className="h-12 w-12 text-brand mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isPortuguese ? 'Junte-se a Nós' : 'Join Us'}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {isPortuguese
              ? 'Seja parte da revolução na construção verificada em Portugal'
              : 'Be part of the verified construction revolution in Portugal'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              aria-disabled="true"
              className="btn-primary btn-lg cursor-not-allowed opacity-60"
            >
              {isPortuguese ? 'Candidatar-se como Parceiro' : 'Apply as Partner'}
            </a>
            <a href={`/${locale}/contact`} className="btn-outline btn-lg">
              {isPortuguese ? 'Contactar' : 'Contact Us'}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
