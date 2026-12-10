import { useState } from 'react';
import {
  AlertTriangle,
  Database,
  Download,
  GraduationCap,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { DEVELOPER_INFO, Expense } from '../types/expense';
import { exportExpensesToCSV, formatINR } from '../utils/formatters';

interface AboutViewProps {
  expenses: Expense[];
  onResetSampleData: () => void;
  onClearAllData: () => void;
}

export function AboutView({
  expenses,
  onResetSampleData,
  onClearAllData,
}: AboutViewProps) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Developer & Academic Profile */}
      <section className="rounded-xl border border-[#1F2944] bg-[#12182B] p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#A78BFA]">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              {DEVELOPER_INFO.appName}
            </h2>
            <p className="mt-1 text-sm text-[#94A3B8] leading-relaxed">
              A responsive personal finance dashboard crafted for university
              students to record daily spending in Indian Rupees (₹), monitor
              monthly budgets, and review category-wise expenditure charts.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-6 border-t border-[#1F2944] text-sm">
          <div>
            <dt className="text-xs text-[#94A3B8]">Developer</dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {DEVELOPER_INFO.developer}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#94A3B8]">University</dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {DEVELOPER_INFO.university}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#94A3B8]">Course</dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {DEVELOPER_INFO.course}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#94A3B8]">Currency & Storage</dt>
            <dd className="mt-1 font-medium text-[#F8FAFC]">
              {DEVELOPER_INFO.currency} · {DEVELOPER_INFO.storage}
            </dd>
          </div>
        </dl>
      </section>

      {/* Capabilities & Architecture */}
      <section className="rounded-xl border border-[#1F2944] bg-[#12182B] p-6">
        <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
          Implemented Capabilities
        </h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#CBD5E1]">
          <div>
            <p className="font-medium text-[#F8FAFC]">Full CRUD Operations</p>
            <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
              Create new expenses with validation, read all records in a
              responsive ledger, update existing entries, and delete with an
              explicit confirmation dialog.
            </p>
          </div>
          <div>
            <p className="font-medium text-[#F8FAFC]">
              Interactive Analytics & Filtering
            </p>
            <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
              Inspect category share donut charts, category-wise bar charts,
              monthly trends, and filter records by category, month, date range,
              or keyword.
            </p>
          </div>
          <div>
            <p className="font-medium text-[#F8FAFC]">
              Offline-First Local Storage
            </p>
            <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
              All records are stored directly inside your browser&apos;s
              localStorage with zero external API keys, paid subscriptions, or
              backend setup required.
            </p>
          </div>
          <div>
            <p className="font-medium text-[#F8FAFC]">
              Indian Rupee Formatting
            </p>
            <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
              All totals, chart axes, tooltips, and CSV exports follow Indian
              numbering conventions (₹) with tabular monospace alignment.
            </p>
          </div>
        </div>
      </section>

      {/* Local Storage Data Management */}
      <section className="rounded-xl border border-[#1F2944] bg-[#12182B] p-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-3">
            <Database
              className="h-5 w-5 text-[#A78BFA] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Browser Data Management
              </h3>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                Currently storing{' '}
                <span className="tabular-nums-mono text-[#E2E8F0]">
                  {expenses.length}
                </span>{' '}
                {expenses.length === 1 ? 'record' : 'records'} totaling{' '}
                <span className="tabular-nums-mono text-[#E2E8F0]">
                  {formatINR(totalAmount)}
                </span>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => exportExpensesToCSV(expenses)}
            disabled={expenses.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-[#263252] bg-[#161E35] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-[#1E2947] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Export All as CSV</span>
          </button>

          <button
            type="button"
            onClick={onResetSampleData}
            className="inline-flex items-center gap-2 rounded-lg border border-[#263252] bg-[#161E35] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:bg-[#1E2947] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Load Sample Student Data</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            disabled={expenses.length === 0}
            className="inline-flex items-center gap-2 rounded-lg border border-[#4C1D2E] bg-[#2A121D] px-4 py-2 text-xs font-medium text-[#FDA4AF] hover:bg-[#3B1828] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear All Expenses</span>
          </button>
        </div>

        {confirmClearOpen && (
          <div className="mt-4 rounded-lg border border-[#5B2135] bg-[#1D101B] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle
                className="h-4 w-4 text-[#FDA4AF] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs text-[#FECDD3]">
                Remove all {expenses.length} recorded expenses from browser
                localStorage? This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="rounded-md border border-[#263252] bg-[#161E35] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  setConfirmClearOpen(false);
                }}
                className="rounded-md bg-[#DC2626] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#B91C1C] cursor-pointer"
              >
                Confirm Clear
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
