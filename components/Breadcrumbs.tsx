'use client';

import Link from 'next/link';
import { useLocale } from 'next-intl';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const locale = useLocale();

  // Generate JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': `https://trustedbuildr.pt/${locale}`
      },
      ...items.map((item, index) => {
        const isDisabled = !item.href || item.href === '#';
        return {
          '@type': 'ListItem',
          'position': index + 2,
          'name': item.label,
          ...(!isDisabled && item.href ? { 'item': `https://trustedbuildr.pt${item.href}` } : {})
        };
      })
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-sm">
        <Link
          href={`/${locale}`}
          className="flex items-center text-gray-500 hover:text-gray-700 transition-colors"
        >
          <Home className="h-4 w-4" />
          <span className="sr-only">Home</span>
        </Link>
        
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isLink = Boolean(item.href && item.href !== '#');

          return (
            <div key={index} className="flex items-center space-x-2">
              <ChevronRight className="h-4 w-4 text-gray-400" />
              {isLink && !isLast ? (
                <Link
                  href={item.href as string}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={
                    isLast
                      ? 'text-gray-900 font-medium'
                      : 'text-gray-500 cursor-not-allowed opacity-60'
                  }
                  aria-disabled={isLink && !isLast ? undefined : !isLast ? true : undefined}
                >
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </nav>
    </>
  );
}
