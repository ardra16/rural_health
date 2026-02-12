import { PatientCase } from '@/lib/mockData';

interface StatusBadgeProps {
  status: PatientCase['status'];
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    Pending: 'bg-blue-100 text-blue-800 border border-blue-300',
    Reviewed: 'bg-green-100 text-green-800 border border-green-300',
    Emergency: 'bg-red-100 text-red-800 border border-red-300',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${statusConfig[status]}`}>
      {status}
    </span>
  );
}

interface RiskBadgeProps {
  level: 'Low' | 'Medium' | 'High';
}

export function RiskBadge({ level }: RiskBadgeProps) {
  const riskConfig = {
    Low: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
    Medium: 'bg-amber-100 text-amber-800 border border-amber-300',
    High: 'bg-red-100 text-red-800 border border-red-300',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${riskConfig[level]}`}>
      {level} Risk
    </span>
  );
}
