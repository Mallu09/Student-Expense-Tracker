/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { AboutView } from './components/AboutView';
import { AnalyticsView } from './components/AnalyticsView';
import { CategoryCharts } from './components/CategoryCharts';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ExpenseFormModal } from './components/ExpenseFormModal';
import { ExpenseLedger } from './components/ExpenseLedger';
import { Sidebar } from './components/Sidebar';
import { SummaryCards } from './components/SummaryCards';
import { TopBar } from './components/TopBar';
import {
  createSampleExpenses,
  generateExpenseId,
  loadExpensesFromStorage,
  saveExpensesToStorage,
} from './data/storage';
import {
  DEVELOPER_INFO,
  Expense,
  ExpenseCategory,
  ExpenseFilters,
  ExpenseFormInput,
  NavSection,
} from './types/expense';

const INITIAL_FILTERS: ExpenseFilters = {
  search: '',
  category: 'All',
  startDate: '',
  endDate: '',
  month: 'All',
  sortBy: 'date-desc',
};

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() =>
    loadExpensesFromStorage()
  );
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [filters, setFilters] = useState<ExpenseFilters>(INITIAL_FILTERS);
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Persist to browser localStorage whenever expenses change
  useEffect(() => {
    saveExpensesToStorage(expenses);
  }, [expenses]);

  // Auto-dismiss transient feedback toast
  useEffect(() => {
    if (!feedbackMessage) return;
    const timeout = window.setTimeout(() => setFeedbackMessage(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [feedbackMessage]);

  const showFeedback = useCallback((message: string) => {
    setFeedbackMessage(message);
  }, []);

  // Filtered and sorted expense records
  const filteredExpenses = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const matched = expenses.filter((expense) => {
      if (query) {
        const matchesTitle = expense.title.toLowerCase().includes(query);
        const matchesCategory = expense.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesCategory) return false;
      }

      if (filters.category !== 'All' && expense.category !== filters.category) {
        return false;
      }

      if (filters.month !== 'All' && !expense.date.startsWith(filters.month)) {
        return false;
      }

      if (filters.startDate && expense.date < filters.startDate) {
        return false;
      }

      if (filters.endDate && expense.date > filters.endDate) {
        return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return a.date.localeCompare(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default: {
          const dateDiff = b.date.localeCompare(a.date);
          if (dateDiff !== 0) return dateDiff;
          return b.createdAt.localeCompare(a.createdAt);
        }
      }
    });
  }, [expenses, filters]);

  // CRUD: Create & Update
  const handleSaveExpense = useCallback(
    (input: ExpenseFormInput, editingId?: string) => {
      const timestamp = new Date().toISOString();

      if (editingId) {
        setExpenses((prev) =>
          prev.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  title: input.title,
                  amount: input.amount,
                  date: input.date,
                  category: input.category,
                  updatedAt: timestamp,
                }
              : item
          )
        );
        showFeedback(`Updated "${input.title}".`);
      } else {
        const created: Expense = {
          id: generateExpenseId(),
          title: input.title,
          amount: input.amount,
          date: input.date,
          category: input.category,
          createdAt: timestamp,
          updatedAt: timestamp,
        };
        setExpenses((prev) => [created, ...prev]);
        showFeedback(`Added "${input.title}".`);
      }
    },
    [showFeedback]
  );

  // CRUD: Delete
  const handleConfirmDelete = useCallback(
    (id: string) => {
      const target = expenses.find((item) => item.id === id);
      setExpenses((prev) => prev.filter((item) => item.id !== id));
      setDeletingExpense(null);
      if (target) {
        showFeedback(`Deleted "${target.title}".`);
      }
    },
    [expenses, showFeedback]
  );

  const handleOpenAddModal = useCallback(() => {
    setEditingExpense(null);
    setFormModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((expense: Expense) => {
    setEditingExpense(expense);
    setFormModalOpen(true);
  }, []);

  const handleUpdateFilters = useCallback((next: Partial<ExpenseFilters>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleInspectCategory = useCallback((category: ExpenseCategory) => {
    setFilters({
      ...INITIAL_FILTERS,
      category,
    });
    setActiveSection('transactions');
  }, []);

  const handleResetSampleData = useCallback(() => {
    const sample = createSampleExpenses();
    setExpenses(sample);
    setFilters(INITIAL_FILTERS);
    showFeedback('Sample student expenses loaded.');
  }, [showFeedback]);

  const handleClearAllData = useCallback(() => {
    setExpenses([]);
    setFilters(INITIAL_FILTERS);
    showFeedback('All expense records cleared.');
  }, [showFeedback]);

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F8FAFC]">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        transactionCount={expenses.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 flex min-h-screen flex-col">
        <TopBar
          activeSection={activeSection}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenAddModal={handleOpenAddModal}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1440px] w-full mx-auto space-y-6">
          {activeSection === 'overview' && (
            <>
              <SummaryCards expenses={expenses} />

              <CategoryCharts
                expenses={expenses}
                onSelectCategory={handleInspectCategory}
                onAddExpense={handleOpenAddModal}
              />

              <ExpenseLedger
                expenses={filteredExpenses}
                allExpenses={expenses}
                filters={filters}
                onChangeFilters={handleUpdateFilters}
                onResetFilters={handleResetFilters}
                onEdit={handleOpenEditModal}
                onDelete={setDeletingExpense}
                onAddExpense={handleOpenAddModal}
                title="Recent Expenses"
                subtitle="Search or filter your latest transactions, or open the full ledger."
                showFullControls={true}
                maxRows={8}
                onViewAll={() => setActiveSection('transactions')}
              />
            </>
          )}

          {activeSection === 'transactions' && (
            <>
              <SummaryCards expenses={expenses} />

              <ExpenseLedger
                expenses={filteredExpenses}
                allExpenses={expenses}
                filters={filters}
                onChangeFilters={handleUpdateFilters}
                onResetFilters={handleResetFilters}
                onEdit={handleOpenEditModal}
                onDelete={setDeletingExpense}
                onAddExpense={handleOpenAddModal}
                title="All Recorded Expenses"
                subtitle="Filter by category, month, or date range and manage every entry."
                showFullControls={true}
              />
            </>
          )}

          {activeSection === 'analytics' && (
            <AnalyticsView
              expenses={expenses}
              onSelectCategoryFilter={handleInspectCategory}
              onAddExpense={handleOpenAddModal}
            />
          )}

          {activeSection === 'about' && (
            <AboutView
              expenses={expenses}
              onResetSampleData={handleResetSampleData}
              onClearAllData={handleClearAllData}
            />
          )}
        </main>

        {/* Quiet footer */}
        <footer className="mt-auto border-t border-[#1A233B] px-4 py-4 sm:px-6 lg:px-8">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-[#64748B]">
            <p>
              {DEVELOPER_INFO.appName} · Built by {DEVELOPER_INFO.developer}
            </p>
            <p>
              {DEVELOPER_INFO.university} · {DEVELOPER_INFO.course}
            </p>
          </div>
        </footer>
      </div>

      {/* Create / Update Modal */}
      <ExpenseFormModal
        isOpen={formModalOpen}
        editingExpense={editingExpense}
        onClose={() => {
          setFormModalOpen(false);
          setEditingExpense(null);
        }}
        onSave={handleSaveExpense}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        expense={deletingExpense}
        onCancel={() => setDeletingExpense(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Feedback Toast */}
      {feedbackMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-[#312E81] bg-[#161E35] px-4 py-3 text-sm text-[#F8FAFC] shadow-xl"
        >
          <CheckCircle2
            className="h-4 w-4 text-[#A78BFA] shrink-0"
            aria-hidden="true"
          />
          <span>{feedbackMessage}</span>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="ml-1 text-[#94A3B8] hover:text-white cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
