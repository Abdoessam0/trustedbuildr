import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, Home, TrendingUp, Shield } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import VerificationBadge from './VerificationBadge';

interface ProjectCardProps {
  project: any;
  locale: string;
}

export default function ProjectCard({ project, locale }: ProjectCardProps) {
  const displayName = locale === 'pt' && project.name_pt ? project.name_pt : project.name;
  
  const statusColors = {
    planning: 'bg-gray-100 text-gray-700',
    'pre-sales': 'bg-brand-accent text-brand-dark',
    'under-construction': 'bg-warning-100 text-warning-700',
    delivered: 'bg-success-100 text-success-700',
  };

  const statusLabels = {
    planning: locale === 'pt' ? 'Planeamento' : 'Planning',
    'pre-sales': locale === 'pt' ? 'Pré-Venda' : 'Pre-Sales',
    'under-construction': locale === 'pt' ? 'Em Construção' : 'Under Construction',
    delivered: locale === 'pt' ? 'Entregue' : 'Delivered',
  };

  const status = project.status as keyof typeof statusColors;
  const hasDetailPage = false;
  const projectHref = hasDetailPage ? `/${locale}/projects/${project.slug}` : '#';
  const disabledClasses = hasDetailPage ? '' : 'cursor-not-allowed opacity-60 pointer-events-none';

  return (
    <Link
      href={projectHref}
      aria-disabled={hasDetailPage ? undefined : true}
      prefetch={hasDetailPage}
      className={`card group overflow-hidden transition-all ${hasDetailPage ? 'hover:shadow-card-hover' : disabledClasses}`}
    >
      {/* Image */}
      <div className="relative h-56 bg-gray-200">
        {project.images && project.images[0] ? (
          <Image
            src={project.images[0]}
            alt={displayName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light to-brand" />
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className={`badge ${statusColors[status]}`}>
            {statusLabels[status]}
          </span>
          {project.escrow_enabled && (
            <span className="badge bg-success-100 text-success-700 flex items-center gap-1">
              <Shield className="h-3 w-3" />
              Escrow
            </span>
          )}
        </div>

        {/* Energy Rating */}
        {project.energy_rating && (
          <div className="absolute top-3 right-3">
            <div className="bg-white rounded px-2 py-1 text-xs font-bold text-gray-900">
              {project.energy_rating}
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title and Developer */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-brand transition-colors">
            {displayName}
          </h3>
          {project.developer && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>{project.developer.name}</span>
              {project.developer.impic_verified && (
                <VerificationBadge type="verified" size="sm" label="" />
              )}
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{project.city}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span>{project.delivery_quarter}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Home className="h-4 w-4 flex-shrink-0" />
            <span>{project.units_available}/{project.units_total} {locale === 'pt' ? 'unidades' : 'units'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <TrendingUp className="h-4 w-4 flex-shrink-0" />
            <span className="truncate capitalize">{project.type}</span>
          </div>
        </div>

        {/* Price */}
        <div className="pt-4 border-t border-gray-200">
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">
                {locale === 'pt' ? 'Desde' : 'From'}
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(project.price_min, locale === 'pt' ? 'pt-PT' : 'en-US')}
              </p>
            </div>
            {project.price_max && project.price_max !== project.price_min && (
              <div className="text-right">
                <p className="text-xs text-gray-500 mb-1">
                  {locale === 'pt' ? 'Até' : 'Up to'}
                </p>
                <p className="text-lg font-semibold text-gray-600">
                  {formatPrice(project.price_max, locale === 'pt' ? 'pt-PT' : 'en-US')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
