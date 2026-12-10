import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { Expense } from '../types/expense';
import { formatDateDisplay, formatINR } from '../utils/formatters';

interface DeleteConfirmModalProps {
  expense: Expense | null;
  onCancel: () => void;
  onConfirm: (id: string) => void;
}

export function DeleteConfirmModal({
  expense,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!expense) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expense, onCancel]);

  if (!expense) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#050814]/80 backdrop-blur-xs"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-[#263252] bg-[#12182B] shadow-2xl">
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#3B1828] text-[#FDA4AF]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="delete-modal-title"
                className="font-display text-base font-semibold text-[#F8FAFC]"
              >
                Delete Expense
              </h2>
              <p className="mt-1 text-sm text-[#94A3B8]">
                This record will be permanently removed from your local storage.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#1B2542] hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-6 mt-5 rounded-lg border border-[#1F2944] bg-[#0E1426] p-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-medium text-[#F8FAFC] truncate">
              {expense.title}
            </p>
            <span className="tabular-nums-mono text-sm font-semibold text-[#F8FAFC] shrink-0">
              {formatINR(expense.amount)}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            {expense.category} · {formatDateDisplay(expense.date)}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#1F2944] px-6 py-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-[#263252] bg-[#161E35] px-4 py-2 text-sm font-medium text-[#CBD5E1] hover:bg-[#1E2947] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(expense.id)}
            className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Delete Expense
          </button>
        </div>
      </div>
    </div>
  );
}
