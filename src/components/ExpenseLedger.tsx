import { useMemo } from 'react';
import {
  Download,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  ExpenseFilters,
} from '../types/expense';
import {
  exportExpensesToCSV,
  formatDateDisplay,
  formatINR,
  formatMonthLabel,
} from '../utils/formatters';

interface ExpenseLedgerProps {
  expenses: Expense[];
  allExpenses: Expense[];
  filters: ExpenseFilters;
  onChangeFilters: (next: Partial<ExpenseFilters>) => void;
  onResetFilters: () => void;
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
  onAddExpense: () => void;
  title?: string;
  subtitle?: string;
  showFullControls?: boolean;
  maxRows?: number;
  onViewAll?: () => void;
}

export function ExpenseLedger({
  expenses,
  allExpenses,
  filters,
  onChangeFilters,
  onResetFilters,
  onEdit,
  onDelete,
  onAddExpense,
  title = 'Expense Ledger',
  subtitle = 'Filter, search, edit, or delete recorded expenses.',
  showFullControls = true,
  maxRows,
  onViewAll,
}: ExpenseLedgerProps) {
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const exp of allExpenses) {
      if (exp.date.length >= 7) {
        months.add(exp.date.slice(0, 7));
      }
    }
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [allExpenses]);

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'All' ||
    filters.month !== 'All' ||
    filters.startDate !== '' ||
    filters.endDate !== '';

  const displayedExpenses = maxRows ? expenses.slice(0, maxRows) : expenses;
  const filteredTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <section className="rounded-xl border border-[#1F2944] bg-[#12182B] overflow-hidden">
      {/* Header row */}
      <div className="px-5 sm:px-6 py-4 border-b border-[#1F2944] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[#94A3B8]">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {showFullControls && expenses.length > 0 && (
            <button
              type="button"
              onClick={() => exportExpensesToCSV(expenses)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#263252] bg-[#161E35] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-[#1E2947] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Export CSV</span>
            </button>
          )}
          {onViewAll && allExpenses.length > (maxRows ?? 0) && (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center rounded-lg border border-[#263252] bg-[#161E35] px-3.5 py-2 text-xs font-medium text-[#A78BFA] hover:bg-[#1E2947] hover:text-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All ({allExpenses.length})
            </button>
          )}
        </div>
      </div>

      {/* Filter toolbar */}
      {showFullControls && (
        <div className="px-5 sm:px-6 py-4 border-b border-[#1F2944] bg-[#0F1527] space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
            {/* Search */}
            <div className="xl:col-span-3 relative">
              <label htmlFor="expense-search" className="sr-only">
                Search expenses
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="expense-search"
                type="text"
                value={filters.search}
                onChange={(e) => onChangeFilters({ search: e.target.value })}
                placeholder="Search title or category..."
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] pl-9 pr-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              />
            </div>

            {/* Category filter */}
            <div className="xl:col-span-2">
              <label htmlFor="category-filter" className="sr-only">
                Filter by category
              </label>
              <select
                id="category-filter"
                value={filters.category}
                onChange={(e) =>
                  onChangeFilters({
                    category: e.target.value as ExpenseCategory | 'All',
                  })
                }
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] px-3 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              >
                <option value="All">All Categories</option>
                {EXPENSE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Month filter */}
            <div className="xl:col-span-2">
              <label htmlFor="month-filter" className="sr-only">
                Filter by month
              </label>
              <select
                id="month-filter"
                value={filters.month}
                onChange={(e) =>
                  onChangeFilters({
                    month: e.target.value,
                    startDate: '',
                    endDate: '',
                  })
                }
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] px-3 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              >
                <option value="All">All Months</option>
                {availableMonths.map((month) => (
                  <option key={month} value={month}>
                    {formatMonthLabel(month)}
                  </option>
                ))}
              </select>
            </div>

            {/* Date from */}
            <div className="xl:col-span-2">
              <label htmlFor="start-date-filter" className="sr-only">
                From date
              </label>
              <input
                id="start-date-filter"
                type="date"
                value={filters.startDate}
                onChange={(e) =>
                  onChangeFilters({ startDate: e.target.value, month: 'All' })
                }
                aria-label="Filter from date"
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] px-3 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              />
            </div>

            {/* Date to */}
            <div className="xl:col-span-2">
              <label htmlFor="end-date-filter" className="sr-only">
                To date
              </label>
              <input
                id="end-date-filter"
                type="date"
                value={filters.endDate}
                onChange={(e) =>
                  onChangeFilters({ endDate: e.target.value, month: 'All' })
                }
                aria-label="Filter to date"
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] px-3 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              />
            </div>

            {/* Sort */}
            <div className="xl:col-span-1">
              <label htmlFor="sort-expenses" className="sr-only">
                Sort expenses
              </label>
              <select
                id="sort-expenses"
                value={filters.sortBy}
                onChange={(e) =>
                  onChangeFilters({
                    sortBy: e.target.value as ExpenseFilters['sortBy'],
                  })
                }
                className="w-full h-10 rounded-lg border border-[#232F4F] bg-[#12182B] px-2.5 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              >
                <option value="date-desc">Newest</option>
                <option value="date-asc">Oldest</option>
                <option value="amount-desc">High ₹</option>
                <option value="amount-asc">Low ₹</option>
              </select>
            </div>
          </div>

          {/* Filter status strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-2 flex-wrap">
              <span>
                Showing{' '}
                <strong className="tabular-nums-mono font-medium text-[#F8FAFC]">
                  {expenses.length}
                </strong>{' '}
                of{' '}
                <strong className="tabular-nums-mono font-medium text-[#CBD5E1]">
                  {allExpenses.length}
                </strong>{' '}
                {allExpenses.length === 1 ? 'record' : 'records'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Filtered Total:{' '}
                <strong className="tabular-nums-mono font-medium text-[#A78BFA]">
                  {formatINR(filteredTotal)}
                </strong>
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:text-[#C4B5FD] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Empty States */}
      {allExpenses.length === 0 ? (
        <div className="px-6 py-14 text-center">
          <p className="font-display text-base font-semibold text-[#F8FAFC]">
            No expenses recorded yet
          </p>
          <p className="mt-1.5 text-sm text-[#94A3B8] max-w-sm mx-auto">
            Start tracking your daily student spending in Indian Rupees. Your
            entries are saved automatically in this browser.
          </p>
          <button
            type="button"
            onClick={onAddExpense}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
          >
            Add First Expense
          </button>
        </div>
      ) : displayedExpenses.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-[#F8FAFC]">
            No matching expenses found
          </p>
          <p className="mt-1.5 text-sm text-[#94A3B8]">
            Try adjusting your category, date range, or search keyword.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#263252] bg-[#161E35] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-[#1E2947] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1F2944] bg-[#0E1426] text-xs font-medium text-[#94A3B8]">
                  <th className="py-3 pl-6 pr-4 whitespace-nowrap">Date</th>
                  <th className="py-3 px-4">Expense Title</th>
                  <th className="py-3 px-4 whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">
                    Amount
                  </th>
                  <th className="py-3 pl-4 pr-6 text-right whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A233B] text-sm">
                {displayedExpenses.map((expense) => (
                  <tr
                    key={expense.id}
                    className="hover:bg-[#172038] transition-colors duration-150"
                  >
                    <td className="py-3.5 pl-6 pr-4 tabular-nums-mono text-xs text-[#94A3B8] whitespace-nowrap">
                      {formatDateDisplay(expense.date)}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-[#F8FAFC] max-w-xs truncate">
                      {expense.title}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#CBD5E1] whitespace-nowrap">
                      {expense.category}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums-mono font-medium text-[#F8FAFC] whitespace-nowrap">
                      {formatINR(expense.amount)}
                    </td>
                    <td className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#232F4F] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                          aria-label={`Edit ${expense.title}`}
                          title="Edit expense"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(expense)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#3B1828] hover:text-[#FDA4AF] transition-colors cursor-pointer"
                          aria-label={`Delete ${expense.title}`}
                          title="Delete expense"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Responsive List */}
          <div className="md:hidden divide-y divide-[#1A233B]">
            {displayedExpenses.map((expense) => (
              <div
                key={expense.id}
                className="px-4 py-4 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#F8FAFC] truncate">
                    {expense.title}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#94A3B8] flex-wrap">
                    <span>{expense.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums-mono">
                      {formatDateDisplay(expense.date)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="tabular-nums-mono text-sm font-semibold text-[#F8FAFC]">
                    {formatINR(expense.amount)}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(expense)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1F2944] bg-[#0F1527] text-[#CBD5E1] hover:bg-[#1E2947] transition-colors"
                      aria-label={`Edit ${expense.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(expense)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#1F2944] bg-[#0F1527] text-[#FDA4AF] hover:bg-[#3B1828] transition-colors"
                      aria-label={`Delete ${expense.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
