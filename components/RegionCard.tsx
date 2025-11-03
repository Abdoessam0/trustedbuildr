import Link from 'next/link';
import Image from 'next/image';
import { MapPin, TrendingUp } from 'lucide-react';
import type { Region } from '@/lib/database.types';

interface RegionCardProps {
  region: Region;
  locale: string;
  stats?: {
    projects?: number;
    land?: number;
  };
}

export default function RegionCard({ region, locale, stats }: RegionCardProps) {
  const displayName = locale === 'pt' && region.name_pt ? region.name_pt : region.name;
  const displayDescription = locale === 'pt' && region.description_pt 
    ? region.description_pt 
    : region.description;

  return (
    <Link
      href={`/${locale}/regions/${region.slug}`}
      className="card group overflow-hidden"
    >
      <div className="relative h-48 bg-gray-200">
        {region.image_url ? (
          <Image
            src={region.image_url}
            alt={displayName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-light to-brand" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 text-white mb-1">
            <MapPin className="h-4 w-4" />
            <h3 className="text-xl font-bold">{displayName}</h3>
          </div>
        </div>
      </div>

      <div className="p-4">
        {displayDescription && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {displayDescription}
          </p>
        )}
        
        {stats && (
          <div className="flex items-center gap-4 text-sm">
            {stats.projects !== undefined && (
              <div className="flex items-center gap-1 text-gray-600">
                <TrendingUp className="h-4 w-4" />
                <span>{stats.projects} projects</span>
              </div>
            )}
            {stats.land !== undefined && (
              <div className="flex items-center gap-1 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{stats.land} parcels</span>
              </div>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
