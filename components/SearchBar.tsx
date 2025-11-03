'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  variant?: 'hero' | 'compact';
  placeholder?: string;
}

export default function SearchBar({ variant = 'compact', placeholder }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'all' | 'land' | 'projects' | 'developers'>('all');
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations('home.hero.searchTypes');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const params = new URLSearchParams({ q: query });
    
    if (searchType === 'all') {
      router.push(`/${locale}/search?${params}`);
    } else {
      router.push(`/${locale}/${searchType}?${params}`);
    }
  };

  if (variant === 'hero') {
    return (
      <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-2">
          <div className="flex flex-col md:flex-row gap-2">
            {/* Search Type Selector */}
            <div className="flex gap-2 p-2 border-b md:border-b-0 md:border-r border-gray-200">
              {(['all', 'land', 'projects', 'developers'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSearchType(type)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    searchType === type
                      ? 'bg-brand text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {t(type)}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 px-4">
              <MapPin className="h-5 w-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder || t('searchPlaceholder')}
                className="flex-1 text-lg border-0 focus:ring-0 p-0 placeholder-gray-400"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="btn-primary btn-lg flex items-center gap-2 whitespace-nowrap"
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSearch} className="w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || 'Search...'}
          className="input pl-10 pr-4"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>
    </form>
  );
}
