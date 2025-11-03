'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('nav');
  const locale = useLocale();

  const availableSegments = new Set(['projects', 'about', 'contact']);

  const navigation = [
    { name: t('projects'), segment: 'projects' },
    { name: t('land'), segment: 'land' },
    {
      name: 'Partners',
      submenu: [
        { name: t('developers'), segment: 'developers' },
        { name: t('architects'), segment: 'architects' },
        { name: t('construction'), segment: 'construction' },
        { name: t('prefab'), segment: 'prefab' },
      ],
    },
    { name: t('innovation'), segment: 'innovation' },
    { name: t('knowledge'), segment: 'knowledge' },
    { name: t('escrow'), segment: 'escrow' },
  ];

  const applySegment = 'apply';
  const isApplyAvailable = availableSegments.has(applySegment);

  const buildHref = (segment: string) => `/${locale}/${segment}`;
  const isActive = (segment?: string) => (segment ? pathname === buildHref(segment) : false);

  const getLocaleHref = (targetLocale: string) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/');

    if (segments.length > 1 && segments[1] === locale) {
      const updatedSegments = [...segments];
      updatedSegments[1] = targetLocale;
      const nextPath = updatedSegments.join('/') || `/${targetLocale}`;
      return nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    }

    const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
    return targetLocale === locale ? normalized : `/${targetLocale}${normalized === '/' ? '' : normalized}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="container-custom" aria-label="Global">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <Link href={`/${locale}`} className="-m-1.5 p-1.5 flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="TrustedBuildr"
                width={160}
                height={48}
                className="h-10 w-auto"
                priority
              />
              <span className="sr-only">TrustedBuildr</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Desktop navigation */}
          <div className="hidden lg:flex lg:gap-x-8">
            {navigation.map((item) => {
              if (item.submenu) {
                return (
                  <div key={item.name} className="relative group">
                    <button className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900 hover:text-brand transition-colors">
                      {item.name}
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="absolute left-0 top-full z-10 mt-3 w-56 rounded-xl bg-white p-2 shadow-lg ring-1 ring-gray-900/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      {item.submenu.map((subItem) => {
                        const subDisabled = !availableSegments.has(subItem.segment);
                        const subHref = subDisabled ? '#' : buildHref(subItem.segment);
                        const subStateClasses = subDisabled
                          ? 'text-gray-400 cursor-not-allowed opacity-60'
                          : isActive(subItem.segment)
                            ? 'text-brand bg-brand-muted'
                            : 'text-gray-900';

                        return (
                          <Link
                            key={subItem.name}
                            href={subHref}
                            aria-disabled={subDisabled || undefined}
                            onClick={subDisabled ? (event) => event.preventDefault() : undefined}
                            className={`block rounded-lg px-3 py-2 text-sm font-semibold leading-6 hover:bg-gray-50 transition-colors ${subStateClasses}`}
                          >
                            {subItem.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (!item.segment) {
                return null;
              }

              const disabled = !availableSegments.has(item.segment);
              const href = disabled ? '#' : buildHref(item.segment);
              const stateClasses = disabled
                ? 'text-gray-400 cursor-not-allowed opacity-60'
                : isActive(item.segment)
                  ? 'text-brand'
                  : 'text-gray-900 hover:text-brand';

              return (
                <Link
                  key={item.name}
                  href={href}
                  aria-disabled={disabled || undefined}
                  onClick={disabled ? (event) => event.preventDefault() : undefined}
                  className={`text-sm font-semibold leading-6 transition-colors ${stateClasses}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* CTA and language switcher */}
          <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4 items-center">
            {/* Language Switcher */}
            <div className="flex gap-2 border-r pr-4">
              <Link
                href={getLocaleHref('en')}
                className={`px-2 py-1 text-sm font-medium rounded transition-colors ${
                  locale === 'en'
                    ? 'bg-brand-accent text-brand-dark'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                EN
              </Link>
              <Link
                href={getLocaleHref('pt')}
                className={`px-2 py-1 text-sm font-medium rounded transition-colors ${
                  locale === 'pt'
                    ? 'bg-brand-accent text-brand-dark'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                PT
              </Link>
            </div>
            
            <Link
              href={isApplyAvailable ? buildHref(applySegment) : '#'}
              aria-disabled={isApplyAvailable ? undefined : true}
              onClick={
                isApplyAvailable ? undefined : (event) => event.preventDefault()
              }
              className={`btn-primary btn-sm ${isApplyAvailable ? '' : 'cursor-not-allowed opacity-60'}`}
            >
              {t('applyPartner')}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-50 bg-gray-900/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 animate-slide-down">
            <div className="flex items-center justify-between">
              <Link href={`/${locale}`} className="-m-1.5 p-1.5 flex items-center gap-2">
                <Image
                  src="/logo.png"
                  alt="TrustedBuildr"
                  width={140}
                  height={42}
                  className="h-10 w-auto"
                />
                <span className="sr-only">TrustedBuildr</span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => {
                    if (item.submenu) {
                      return (
                        <div key={item.name} className="space-y-2">
                          <div className="text-sm font-semibold text-gray-500 px-3">
                            {item.name}
                          </div>
                          {item.submenu.map((subItem) => {
                            const subDisabled = !availableSegments.has(subItem.segment);
                            const subHref = subDisabled ? '#' : buildHref(subItem.segment);
                            const subClasses = subDisabled
                              ? 'text-gray-400 cursor-not-allowed opacity-60'
                              : 'text-gray-900 hover:bg-gray-50';

                            return (
                              <Link
                                key={subItem.name}
                                href={subHref}
                                aria-disabled={subDisabled || undefined}
                                onClick={(event) => {
                                  if (subDisabled) {
                                    event.preventDefault();
                                    return;
                                  }
                                  setMobileMenuOpen(false);
                                }}
                                className={`block rounded-lg px-3 py-2 text-base font-semibold leading-7 ${subClasses}`}
                              >
                                {subItem.name}
                              </Link>
                            );
                          })}
                        </div>
                      );
                    }

                    if (!item.segment) {
                      return null;
                    }

                    const disabled = !availableSegments.has(item.segment);
                    const href = disabled ? '#' : buildHref(item.segment);
                    const classes = disabled
                      ? 'text-gray-400 cursor-not-allowed opacity-60'
                      : 'text-gray-900 hover:bg-gray-50';

                    return (
                      <Link
                        key={item.name}
                        href={href}
                        aria-disabled={disabled || undefined}
                        onClick={(event) => {
                          if (disabled) {
                            event.preventDefault();
                            return;
                          }
                          setMobileMenuOpen(false);
                        }}
                        className={`block rounded-lg px-3 py-2 text-base font-semibold leading-7 ${classes}`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
                <div className="py-6 space-y-4">
                  <div className="flex gap-2">
                    <Link
                      href={getLocaleHref('en')}
                      className={`flex-1 text-center px-3 py-2 text-sm font-medium rounded transition-colors ${
                        locale === 'en'
                          ? 'bg-brand-accent text-brand-dark'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      English
                    </Link>
                    <Link
                      href={getLocaleHref('pt')}
                      className={`flex-1 text-center px-3 py-2 text-sm font-medium rounded transition-colors ${
                        locale === 'pt'
                          ? 'bg-brand-accent text-brand-dark'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      Português
                    </Link>
                  </div>
                  <Link
                    href={isApplyAvailable ? buildHref(applySegment) : '#'}
                    aria-disabled={isApplyAvailable ? undefined : true}
                    onClick={(event) => {
                      if (!isApplyAvailable) {
                        event.preventDefault();
                        return;
                      }
                      setMobileMenuOpen(false);
                    }}
                    className={`btn-primary btn-md w-full ${isApplyAvailable ? '' : 'cursor-not-allowed opacity-60'}`}
                  >
                    {t('applyPartner')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
