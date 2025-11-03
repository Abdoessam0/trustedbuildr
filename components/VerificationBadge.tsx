import { CheckCircle, Shield, Award } from 'lucide-react';

interface VerificationBadgeProps {
  type?: 'verified' | 'impic' | 'certified';
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function VerificationBadge({ 
  type = 'verified', 
  label,
  size = 'md',
  className = '' 
}: VerificationBadgeProps) {
  const icons = {
    verified: CheckCircle,
    impic: Shield,
    certified: Award,
  };

  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  const Icon = icons[type];
  const defaultLabels = {
    verified: 'Verified',
    impic: 'IMPIC Licensed',
    certified: 'Certified',
  };

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full bg-success-100 px-2.5 py-1 text-success-700 font-medium ${textSizes[size]} ${className}`}
      title={label || defaultLabels[type]}
    >
      <Icon className={sizes[size]} />
      <span>{label || defaultLabels[type]}</span>
    </div>
  );
}
