import { unstable_setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact TrustedBuildr - Get in Touch',
  description: 'Contact TrustedBuildr for inquiries about verified projects, developers, and construction partners in Portugal.',
};

export default function ContactPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  const isPortuguese = locale === 'pt';

  const breadcrumbItems = [
    { label: isPortuguese ? 'Contacto' : 'Contact' },
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@trustedbuildr.pt',
      href: 'mailto:info@trustedbuildr.pt',
    },
    {
      icon: Phone,
      title: isPortuguese ? 'Telefone' : 'Phone',
      value: '+351 912 345 678',
      href: 'tel:+351912345678',
    },
    {
      icon: MapPin,
      title: isPortuguese ? 'Morada' : 'Address',
      value: 'Lisbon, Portugal',
      href: null,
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
              {isPortuguese ? 'Entre em Contacto' : 'Get in Touch'}
            </h1>
            <p className="text-lg text-gray-600">
              {isPortuguese
                ? 'Tem questões? Estamos aqui para ajudar'
                : 'Have questions? We\'re here to help'}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isPortuguese ? 'Informações de Contacto' : 'Contact Information'}
              </h2>
              <p className="text-gray-600 mb-8">
                {isPortuguese
                  ? 'Entre em contacto connosco para saber mais sobre projetos verificados, terrenos ou parcerias.'
                  : 'Get in touch with us to learn more about verified projects, land, or partnerships.'}
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent text-brand flex items-center justify-center">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-gray-600">{item.value}</p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={index}
                      href={item.href}
                      className="block hover:bg-gray-50 -mx-4 px-4 py-3 rounded-lg transition-colors"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={index} className="-mx-4 px-4 py-3">
                      {content}
                    </div>
                  );
                })}
              </div>

              {/* Business Hours */}
              <div className="mt-8 p-6 bg-brand-muted rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">
                  {isPortuguese ? 'Horário de Atendimento' : 'Business Hours'}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>{isPortuguese ? 'Segunda - Sexta' : 'Monday - Friday'}</span>
                    <span>9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isPortuguese ? 'Sábado' : 'Saturday'}</span>
                    <span>10:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isPortuguese ? 'Domingo' : 'Sunday'}</span>
                    <span>{isPortuguese ? 'Fechado' : 'Closed'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-card p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isPortuguese ? 'Envie uma Mensagem' : 'Send us a Message'}
              </h2>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {isPortuguese ? 'Nome' : 'Name'} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="input"
                    placeholder={isPortuguese ? 'O seu nome' : 'Your name'}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="input"
                    placeholder={isPortuguese ? 'o-seu-email@exemplo.com' : 'your-email@example.com'}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    {isPortuguese ? 'Telefone' : 'Phone'}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="input"
                    placeholder="+351 912 345 678"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    {isPortuguese ? 'Assunto' : 'Subject'} *
                  </label>
                  <select id="subject" name="subject" required className="input">
                    <option value="">
                      {isPortuguese ? 'Selecione um assunto' : 'Select a subject'}
                    </option>
                    <option value="project">
                      {isPortuguese ? 'Informações sobre Projeto' : 'Project Inquiry'}
                    </option>
                    <option value="land">
                      {isPortuguese ? 'Informações sobre Terreno' : 'Land Inquiry'}
                    </option>
                    <option value="partnership">
                      {isPortuguese ? 'Parceria' : 'Partnership'}
                    </option>
                    <option value="other">
                      {isPortuguese ? 'Outro' : 'Other'}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {isPortuguese ? 'Mensagem' : 'Message'} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="input"
                    placeholder={isPortuguese ? 'A sua mensagem...' : 'Your message...'}
                  />
                </div>

                <button type="submit" className="btn-primary btn-lg w-full flex items-center justify-center gap-2">
                  <Send className="h-5 w-5" />
                  <span>{isPortuguese ? 'Enviar Mensagem' : 'Send Message'}</span>
                </button>

                <p className="text-xs text-gray-500 text-center">
                  {isPortuguese
                    ? 'Responderemos dentro de 24 horas úteis'
                    : 'We\'ll respond within 24 business hours'}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
