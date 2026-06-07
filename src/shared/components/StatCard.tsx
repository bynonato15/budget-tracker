import type { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  variant: 'default' | 'income' | 'expense' | 'balance';
}

const styles = {
  default:  { card: 'bg-white',        text: 'text-gray-900',   icon: 'bg-gray-100 text-gray-600'    },
  income:   { card: 'bg-green-50',     text: 'text-green-800',  icon: 'bg-green-100 text-green-600'  },
  expense:  { card: 'bg-red-50',       text: 'text-red-800',    icon: 'bg-red-100 text-red-600'      },
  balance:  { card: 'bg-indigo-50',    text: 'text-indigo-800', icon: 'bg-indigo-100 text-indigo-600'},
};

export default function StatCard({ title, value, subtitle, icon: Icon, variant }: Props) {
  const s = styles[variant];
  return (
    <div className={`${s.card} ${s.text} rounded-xl p-5 border border-gray-100`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium opacity-70">{title}</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{value}</p>
          {subtitle && <p className="text-xs opacity-60 mt-0.5">{subtitle}</p>}
        </div>
        <div className={`${s.icon} p-2.5 rounded-lg flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
