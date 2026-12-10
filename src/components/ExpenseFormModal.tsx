import { FormEvent, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  ExpenseFormInput,
} from '../types/expense';
import { getTodayISO } from '../utils/formatters';

interface ExpenseFormModalProps {
  isOpen: boolean;
  editingExpense: Expense | null;
  onClose: () => void;
  onSave: (data: ExpenseFormInput, editingId?: string) => void;
}

export function ExpenseFormModal({
  isOpen,
  editingExpense,
  onClose,
  onSave,
}: ExpenseFormModalProps) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getTodayISO());
  const [category, setCategory] = useState<ExpenseCategory>('Food & Mess');
  const [errors, setErrors] = useState<{
    title?: string;
    amount?: string;
    date?: string;
  }>({});

  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(String(editingExpense.amount));
      setDate(editingExpense.date);
      setCategory(editingExpense.category);
    } else {
      setTitle('');
      setAmount('');
      setDate(getTodayISO());
      setCategory('Food & Mess');
    }
    setErrors({});
    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen, editingExpense]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { title?: string; amount?: string; date?: string } = {};

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      nextErrors.title = 'Enter a short title for this expense.';
    } else if (trimmedTitle.length > 100) {
      nextErrors.title = 'Title must be 100 characters or fewer.';
    }

    if (!amount || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than ₹0.';
    } else if (numericAmount > 10000000) {
      nextErrors.amount = 'Amount cannot exceed ₹1,00,00,000.';
    }

    if (!date) {
      nextErrors.date = 'Select the expense date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave(
      {
        title: trimmedTitle,
        amount: Math.round(numericAmount * 100) / 100,
        date,
        category,
      },
      editingExpense?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expense-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#050814]/80 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-xl border border-[#263252] bg-[#12182B] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1F2944]">
          <div>
            <h2
              id="expense-modal-title"
              className="font-display text-base font-semibold text-[#F8FAFC]"
            >
              {editingExpense ? 'Edit Expense' : 'Add New Expense'}
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {editingExpense
                ? 'Update the expense record details below.'
                : 'Record a new student expense in Indian Rupees (₹).'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#1B2542] hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label
              htmlFor="expense-title-input"
              className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
            >
              Expense Title
            </label>
            <input
              ref={titleInputRef}
              id="expense-title-input"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              placeholder="e.g., Campus Canteen Lunch, BMTC Pass"
              maxLength={100}
              className="w-full h-11 rounded-lg border border-[#263252] bg-[#0E1426] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-[#FDA4AF]" role="alert">
                {errors.title}
              </p>
            )}
          </div>

          {/* Amount + Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="expense-amount-input"
                className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
              >
                Amount (INR)
              </label>
              <div className="relative">
                <span
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 tabular-nums-mono text-sm text-[#A78BFA]"
                  aria-hidden="true"
                >
                  ₹
                </span>
                <input
                  id="expense-amount-input"
                  type="number"
                  inputMode="decimal"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (errors.amount)
                      setErrors((prev) => ({ ...prev, amount: undefined }));
                  }}
                  placeholder="0.00"
                  className="w-full h-11 rounded-lg border border-[#263252] bg-[#0E1426] pl-8 pr-3.5 tabular-nums-mono text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
                />
              </div>
              {errors.amount && (
                <p className="mt-1.5 text-xs text-[#FDA4AF]" role="alert">
                  {errors.amount}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="expense-date-input"
                className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
              >
                Date
              </label>
              <input
                id="expense-date-input"
                type="date"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                className="w-full h-11 rounded-lg border border-[#263252] bg-[#0E1426] px-3.5 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
              />
              {errors.date && (
                <p className="mt-1.5 text-xs text-[#FDA4AF]" role="alert">
                  {errors.date}
                </p>
              )}
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="expense-category-input"
              className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
            >
              Category
            </label>
            <select
              id="expense-category-input"
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              className="w-full h-11 rounded-lg border border-[#263252] bg-[#0E1426] px-3.5 text-sm text-[#F8FAFC] focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED]"
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#1F2944]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#263252] bg-[#161E35] px-4 py-2 text-sm font-medium text-[#CBD5E1] hover:bg-[#1E2947] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#7C3AED] px-5 py-2 text-sm font-medium text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {editingExpense ? 'Save Changes' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
