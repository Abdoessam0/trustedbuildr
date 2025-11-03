'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { SlidersHorizontal, X } from 'lucide-react';

interface ProjectFiltersProps {
  locale: string;
}

export default function ProjectFilters({ locale }: ProjectFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations('projects.filters');
  const tStatus = useTranslations('projects.status');
  const tTypes = useTranslations('projects.types');

  const [filters, setFilters] = useState({
    region: searchParams.get('region') || '',
    status: searchParams.get('status') || '',
    type: searchParams.get('type') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    escrow: searchParams.get('escrow') === 'true',
  });

  const regions = [
    { value: 'algarve', label: 'Algarve' },
    { value: 'lisbon', label: 'Lisboa' },
    { value: 'porto', label: 'Porto' },
    { value: 'cascais', label: 'Cascais' },
    { value: 'sintra', label: 'Sintra' },
  ];

  const statuses = [
    { value: 'planning', label: tStatus('planning') },
    { value: 'pre-sales', label: tStatus('preSales') },
    { value: 'under-construction', label: tStatus('underConstruction') },
    { value: 'delivered', label: tStatus('delivered') },
  ];

  const types = [
    { value: 'apartment', label: tTypes('apartment') },
    { value: 'villa', label: tTypes('villa') },
    { value: 'mixed-use', label: tTypes('mixedUse') },
  ];

  const handleFilterChange = (key: string, value: string | boolean) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    // Build query params
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && v !== '') {
        params.set(k, String(v));
      }
    });
    
    router.push(`/${locale}/projects?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({
      region: '',
      status: '',
      type: '',
      priceMin: '',
      priceMax: '',
      escrow: false,
    });
    router.push(`/${locale}/projects`);
  };

  const hasActiveFilters = Object.values(filters).some(v => v && v !== '');

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">{t('region')}</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-brand hover:text-brand-dark flex items-center gap-1"
          >
            <X className="h-4 w-4" />
            {locale === 'pt' ? 'Limpar' : 'Clear'}
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Region */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('region')}
          </label>
          <select
            value={filters.region}
            onChange={(e) => handleFilterChange('region', e.target.value)}
            className="input text-sm"
          >
            <option value="">{t('all')}</option>
            {regions.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('status')}
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="input text-sm"
          >
            <option value="">{t('all')}</option>
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('type')}
          </label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="input text-sm"
          >
            <option value="">{t('all')}</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('priceRange')}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder={locale === 'pt' ? 'Mín' : 'Min'}
              value={filters.priceMin}
              onChange={(e) => handleFilterChange('priceMin', e.target.value)}
              className="input text-sm"
            />
            <input
              type="number"
              placeholder={locale === 'pt' ? 'Máx' : 'Max'}
              value={filters.priceMax}
              onChange={(e) => handleFilterChange('priceMax', e.target.value)}
              className="input text-sm"
            />
          </div>
        </div>

        {/* Escrow */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.escrow}
              onChange={(e) => handleFilterChange('escrow', e.target.checked)}
              className="rounded border-gray-300 text-brand focus:ring-brand"
            />
            <span className="text-sm font-medium text-gray-700">{t('escrow')}</span>
          </label>
        </div>
      </div>
    </div>
  );
}
