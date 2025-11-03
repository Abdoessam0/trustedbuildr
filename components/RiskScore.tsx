import { TrendingUp, AlertTriangle, AlertCircle } from 'lucide-react';

type RiskColor = 'success' | 'warning' | 'danger';

const colorClasses: Record<RiskColor, string> = {
  success: 'bg-success-100 text-success-700 border-success-300',
  warning: 'bg-warning-100 text-warning-700 border-warning-300',
  danger: 'bg-danger-100 text-danger-700 border-danger-300',
};

const sizes = {
  sm: { container: 'h-8 w-8', icon: 'h-4 w-4', text: 'text-xs' },
  md: { container: 'h-10 w-10', icon: 'h-5 w-5', text: 'text-sm' },
  lg: { container: 'h-12 w-12', icon: 'h-6 w-6', text: 'text-base' },
} as const;

interface RiskScoreProps {
  score: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function RiskScore({ score, showLabel = true, size = 'md' }: RiskScoreProps) {
  const getRiskLevel = (score: number): { label: string; color: RiskColor; icon: typeof TrendingUp } => {
    if (score >= 80) return { label: 'Low Risk', color: 'success', icon: TrendingUp };
    if (score >= 60) return { label: 'Medium Risk', color: 'warning', icon: AlertTriangle };
    return { label: 'High Risk', color: 'danger', icon: AlertCircle };
  };

  const risk = getRiskLevel(score);
  const Icon = risk.icon;

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex items-center justify-center rounded-full border-2 ${sizes[size].container} ${colorClasses[risk.color]}`}
        title={`Risk Score: ${score}/100`}
      >
        <Icon className={sizes[size].icon} />
      </div>
      {showLabel && (
        <div>
          <div className={`font-semibold ${sizes[size].text}`}>{risk.label}</div>
          <div className="text-xs text-gray-500">Score: {score}/100</div>
        </div>
      )}
    </div>
  );
}
