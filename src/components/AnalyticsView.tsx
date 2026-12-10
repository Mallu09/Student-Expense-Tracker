import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CATEGORY_COLORS, Expense, ExpenseCategory } from '../types/expense';
import {
  formatINR,
  formatINRCompact,
  formatShortMonthLabel,
  getCurrentYearMonth,
} from '../utils/formatters';
import { CategoryCharts } from './CategoryCharts';

interface AnalyticsViewProps {
  expenses: Expense[];
  onSelectCategoryFilter: (category: ExpenseCategory) => void;
  onAddExpense: () => void;
}

type Timeframe = 'all' | 'this-month' | 'last-90-days';

interface MonthlyDatum {
  monthKey: string;
  label: string;
  total: number;
  count: number;
}

function MonthlyTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: MonthlyDatum }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-[#2D3B5E] bg-[#0E1426] px-3.5 py-2.5 shadow-xl">
      <p className="text-xs font-medium text-[#E2E8F0]">{item.label}</p>
      <p className="mt-1 tabular-nums-mono text-sm font-semibold text-white">
        {formatINR(item.total)}
      </p>
      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
        {item.count} {item.count === 1 ? 'transaction' : 'transactions'}
      </p>
    </div>
  );
}

export function AnalyticsView({
  expenses,
  onSelectCategoryFilter,
  onAddExpense,
}: AnalyticsViewProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('all');

  const scopedExpenses = useMemo(() => {
    if (timeframe === 'all') return expenses;
    if (timeframe === 'this-month') {
      const currentMonth = getCurrentYearMonth();
      return expenses.filter((e) => e.date.startsWith(currentMonth));
    }
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 90);
    const cutoffIso = cutoff.toISOString().slice(0, 10);
    return expenses.filter((e) => e.date >= cutoffIso);
  }, [expenses, timeframe]);

  const monthlyData = useMemo(() => {
    const map = new Map<string, { total: number; count: number }>();
    for (const exp of scopedExpenses) {
      const key = exp.date.slice(0, 7);
      if (!key) continue;
      const existing = map.get(key) ?? { total: 0, count: 0 };
      existing.total += exp.amount;
      existing.count += 1;
      map.set(key, existing);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([monthKey, stats]) => ({
        monthKey,
        label: formatShortMonthLabel(monthKey),
        total: stats.total,
        count: stats.count,
      }));
  }, [scopedExpenses]);

  const categorySummaryRows = useMemo(() => {
    const grandTotal = scopedExpenses.reduce((sum, e) => sum + e.amount, 0);
    const map = new Map<ExpenseCategory, { total: number; count: number }>();
    for (const exp of scopedExpenses) {
      const existing = map.get(exp.category) ?? { total: 0, count: 0 };
      existing.total += exp.amount;
      existing.count += 1;
      map.set(exp.category, existing);
    }

    return Array.from(map.entries())
      .map(([category, stats]) => ({
        category,
        count: stats.count,
        total: stats.total,
        average: stats.count > 0 ? stats.total / stats.count : 0,
        share: grandTotal > 0 ? (stats.total / grandTotal) * 100 : 0,
        color: CATEGORY_COLORS[category],
      }))
      .sort((a, b) => b.total - a.total);
  }, [scopedExpenses]);

  const scopedTotal = scopedExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      {/* Scope toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            Spending Breakdown
          </h2>
          <p className="mt-0.5 text-sm text-[#94A3B8]">
            Analyze category proportions and monthly expenditure trends.
          </p>
        </div>

        <div
          role="group"
          aria-label="Analytics timeframe"
          className="inline-flex items-center rounded-lg border border-[#1F2944] bg-[#12182B] p-1 self-start"
        >
          {(
            [
              { id: 'all', label: 'All Time' },
              { id: 'this-month', label: 'This Month' },
              { id: 'last-90-days', label: 'Last 90 Days' },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setTimeframe(option.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                timeframe === option.id
                  ? 'bg-[#7C3AED] text-white'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Donut & Bar Charts */}
      <CategoryCharts
        expenses={scopedExpenses}
        onSelectCategory={onSelectCategoryFilter}
        onAddExpense={onAddExpense}
      />

      {/* Monthly Spending Trend */}
      {monthlyData.length > 0 && (
        <section className="rounded-xl border border-[#1F2944] bg-[#12182B] p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                Monthly Expense Trend
              </h3>
              <p className="mt-0.5 text-xs text-[#94A3B8]">
                Aggregated monthly totals in Indian Rupees (₹)
              </p>
            </div>
            <span className="tabular-nums-mono text-xs text-[#94A3B8]">
              Period Total: {formatINR(scopedTotal)}
            </span>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlyData}
                margin={{ top: 8, right: 16, left: 4, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#1F2944"
                />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#CBD5E1', fontSize: 12 }}
                  axisLine={{ stroke: '#1F2944' }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(val: number) => formatINRCompact(val)}
                  tick={{
                    fill: '#94A3B8',
                    fontSize: 11,
                    fontFamily: 'JetBrains Mono',
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={<MonthlyTooltip />}
                  cursor={{ fill: 'rgba(124, 58, 237, 0.08)' }}
                />
                <Bar
                  dataKey="total"
                  fill="#7C3AED"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Category Summary Table */}
      {categorySummaryRows.length > 0 && (
        <section className="rounded-xl border border-[#1F2944] bg-[#12182B] overflow-hidden">
          <div className="px-5 sm:px-6 py-4 border-b border-[#1F2944]">
            <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
              Category Summary Table
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1F2944] bg-[#0E1426] text-xs font-medium text-[#94A3B8]">
                  <th className="py-3 pl-5 sm:pl-6 pr-4">Category</th>
                  <th className="py-3 px-4 text-right">Transactions</th>
                  <th className="py-3 px-4 text-right">Average</th>
                  <th className="py-3 px-4 text-right">Share</th>
                  <th className="py-3 pl-4 pr-5 sm:pr-6 text-right">
                    Total Spent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A233B] text-sm">
                {categorySummaryRows.map((row) => (
                  <tr
                    key={row.category}
                    onClick={() => onSelectCategoryFilter(row.category)}
                    className="hover:bg-[#172038] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 pl-5 sm:pl-6 pr-4 font-medium text-[#F8FAFC] whitespace-nowrap">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: row.color }}
                          aria-hidden="true"
                        />
                        {row.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums-mono text-[#CBD5E1]">
                      {row.count}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums-mono text-[#CBD5E1]">
                      {formatINR(row.average)}
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums-mono text-[#94A3B8]">
                      {row.share.toFixed(1)}%
                    </td>
                    <td className="py-3.5 pl-4 pr-5 sm:pr-6 text-right tabular-nums-mono font-medium text-[#F8FAFC]">
                      {formatINR(row.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
