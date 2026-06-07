import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, BarChart3, Wallet, Lock, Globe } from 'lucide-react';
import type { ReactNode } from 'react';
import CurrencyPicker from './CurrencyPicker';
import { useBudgetStore } from '../../db/store';

const navItems = [
  { to: '/dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: Receipt         },
  { to: '/reports',      label: 'Reports',      icon: BarChart3       },
];

interface Props {
  children: ReactNode;
  onLock: () => void;
}

export default function Layout({ children, onLock }: Props) {
  const [showPicker, setShowPicker] = useState(false);
  const currencyConfig = useBudgetStore((s) => s.currencyConfig);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white border-r border-gray-200 flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-gray-200 gap-2">
          <Wallet className="w-6 h-6 text-indigo-600" />
          <span className="font-semibold text-gray-900">BudgetTracker</span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-5 space-y-0.5">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-gray-100 space-y-1">
          {/* Currency selector button */}
          <button
            onClick={() => setShowPicker(true)}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
          >
            <Globe className="w-[18px] h-[18px]" />
            <span className="flex-1 text-left">Currency</span>
            <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-mono">
              {currencyConfig.flag} {currencyConfig.code}
            </span>
          </button>

          {/* Lock button */}
          <button
            onClick={onLock}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <Lock className="w-[18px] h-[18px]" />
            Lock App
          </button>

          <p className="text-xs text-gray-400 px-3 pt-1">Data saved locally in browser</p>
        </div>
      </aside>

      {/* Page content */}
      <main className="flex-1 overflow-auto">{children}</main>

      {/* Currency picker modal */}
      {showPicker && <CurrencyPicker onClose={() => setShowPicker(false)} />}
    </div>
  );
}
