import { Menu, Plus } from 'lucide-react';
import { NavSection } from '../types/expense';

interface TopBarProps {
  activeSection: NavSection;
  onOpenMobileMenu: () => void;
  onOpenAddModal: () => void;
}

const SECTION_TITLES: Record<NavSection, string> = {
  overview: 'Overview',
  transactions: 'Transactions',
  analytics: 'Category Analytics',
  about: 'About Project',
};

export function TopBar({
  activeSection,
  onOpenMobileMenu,
  onOpenAddModal,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-[#0B1020]/90 backdrop-blur-md border-b border-[#1F2944]">
      <div className="flex h-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left zone: Mobile drawer toggle + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2944] bg-[#12182B] text-[#CBD5E1] hover:bg-[#19223C] hover:text-white transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="hidden sm:inline text-[#64748B] whitespace-nowrap">
              Workspace
            </span>
            <span className="hidden sm:inline text-[#475569]" aria-hidden="true">
              /
            </span>
            <h1 className="font-display text-base sm:text-lg font-semibold text-[#F8FAFC] truncate">
              {SECTION_TITLES[activeSection]}
            </h1>
          </div>
        </div>

        {/* Right zone: Single primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white hover:bg-[#6D28D9] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1020] cursor-pointer"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>
    </header>
  );
}
