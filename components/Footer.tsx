'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const currentYear = new Date().getFullYear();
  const availableSegments = new Set(['projects', 'about', 'contact']);
  const buildHref = (segment: string) => `/${locale}/${segment}`;

  const marketplaceLinks = [
    { name: tNav('projects'), segment: 'projects' },
    { name: tNav('land'), segment: 'land' },
    { name: tNav('developers'), segment: 'developers' },
    { name: tNav('architects'), segment: 'architects' },
  ];

  const resourceLinks = [
    { name: tNav('innovation'), segment: 'innovation' },
    { name: tNav('knowledge'), segment: 'knowledge' },
    { name: tNav('escrow'), segment: 'escrow' },
    { name: tNav('about'), segment: 'about' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', segment: 'legal/privacy' },
    { name: 'Terms of Service', segment: 'legal/terms' },
    { name: 'Cookie Policy', segment: 'legal/cookies' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href={`/${locale}`} className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="TrustedBuildr"
                width={160}
                height={48}
                className="h-10 w-auto"
              />
              <span className="sr-only">TrustedBuildr</span>
            </Link>
            <p className="text-sm text-gray-400 mb-6 max-w-md">
              {t('description')}
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                <a href="mailto:info@trustedbuildr.pt" className="hover:text-white transition-colors">
                  info@trustedbuildr.pt
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                <a href="tel:+351912345678" className="hover:text-white transition-colors">
                  +351 912 345 678
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                <span>Lisbon, Portugal</span>
              </div>
            </div>
          </div>

          {/* Marketplace Links */}
          <div>
          <h3 className="text-sm font-semibold text-white mb-4">{t('marketplace')}</h3>
          <ul className="space-y-3">
            {marketplaceLinks.map((link) => {
              const disabled = !availableSegments.has(link.segment);
              const href = disabled ? '#' : buildHref(link.segment);
              const classes = disabled
                ? 'text-sm text-gray-500 cursor-not-allowed opacity-60'
                : 'text-sm hover:text-white transition-colors';

              return (
                <li key={link.name}>
                  <Link
                    href={href}
                    aria-disabled={disabled || undefined}
                    onClick={disabled ? (event) => event.preventDefault() : undefined}
                    className={classes}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">{t('resources')}</h3>
          <ul className="space-y-3">
            {resourceLinks.map((link) => {
              const disabled = !availableSegments.has(link.segment);
              const href = disabled ? '#' : buildHref(link.segment);
              const classes = disabled
                ? 'text-sm text-gray-500 cursor-not-allowed opacity-60'
                : 'text-sm hover:text-white transition-colors';

              return (
                <li key={link.name}>
                  <Link
                    href={href}
                    aria-disabled={disabled || undefined}
                    onClick={disabled ? (event) => event.preventDefault() : undefined}
                    className={classes}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-sm font-semibold text-white mb-4">{t('legal')}</h3>
          <ul className="space-y-3">
            {legalLinks.map((link) => {
              const disabled = !availableSegments.has(link.segment);
              const href = disabled ? '#' : buildHref(link.segment);
              const classes = disabled
                ? 'text-sm text-gray-500 cursor-not-allowed opacity-60'
                : 'text-sm hover:text-white transition-colors';

              return (
                <li key={link.name}>
                  <Link
                    href={href}
                    aria-disabled={disabled || undefined}
                    onClick={disabled ? (event) => event.preventDefault() : undefined}
                    className={classes}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} TrustedBuildr.pt. {t('rights')}.
            </p>
            
            {/* Social links */}
            <div className="flex gap-4">
              <span className="text-sm text-gray-400">{t('followUs')}:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
