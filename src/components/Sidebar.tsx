import {
  BarChart3,
  Info,
  LayoutDashboard,
  ReceiptText,
  Wallet,
  X,
} from 'lucide-react';
import { DEVELOPER_INFO, NavSection } from '../types/expense';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  transactionCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'about', label: 'About', icon: Info },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  transactionCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0E1426] border-r border-[#1F2944]">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-[#1F2944]">
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-md"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED] text-white">
            <Wallet className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap">
            Student Expense Tracker
          </span>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#17203A] hover:text-white transition-colors"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Primary navigation */}
      <nav aria-label="Main navigation" className="flex-1 px-4 py-6 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                isActive
                  ? 'bg-[#7C3AED]/18 text-[#F8FAFC] border border-[#7C3AED]/40'
                  : 'text-[#94A3B8] hover:bg-[#161F38] hover:text-[#E2E8F0] border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#A78BFA]' : 'text-[#64748B]'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </span>
              {item.id === 'transactions' && (
                <span className="tabular-nums-mono text-xs text-[#94A3B8]">
                  {transactionCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Developer attribution block */}
      <div className="px-6 py-5 border-t border-[#1F2944]">
        <p className="text-xs font-medium text-[#E2E8F0]">
          {DEVELOPER_INFO.developer}
        </p>
        <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
          {DEVELOPER_INFO.university}
        </p>
        <p className="mt-0.5 text-[11px] text-[#64748B] leading-relaxed">
          {DEVELOPER_INFO.course}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#050814]/75 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
