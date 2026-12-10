import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CATEGORY_COLORS,
  Expense,
  ExpenseCategory,
} from '../types/expense';
import { formatINR, formatINRCompact } from '../utils/formatters';

interface CategoryChartsProps {
  expenses: Expense[];
  onSelectCategory?: (category: ExpenseCategory) => void;
  onAddExpense?: () => void;
}

interface CategoryDatum {
  category: ExpenseCategory;
  total: number;
  count: number;
  percentage: number;
  color: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: CategoryDatum;
  }>;
}

function CategoryTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-[#2D3B5E] bg-[#0E1426] px-3.5 py-2.5 shadow-xl">
      <p className="text-xs font-medium text-[#E2E8F0]">{item.category}</p>
      <p className="mt-1 tabular-nums-mono text-sm font-semibold text-white">
        {formatINR(item.total)}
      </p>
      <p className="mt-0.5 text-[11px] text-[#94A3B8]">
        {item.percentage.toFixed(1)}% · {item.count}{' '}
        {item.count === 1 ? 'transaction' : 'transactions'}
      </p>
    </div>
  );
}

export function CategoryCharts({
  expenses,
  onSelectCategory,
  onAddExpense,
}: CategoryChartsProps) {
  const { data, totalSpent } = useMemo(() => {
    const map = new Map<ExpenseCategory, { total: number; count: number }>();
    let grandTotal = 0;

    for (const exp of expenses) {
      grandTotal += exp.amount;
      const existing = map.get(exp.category) ?? { total: 0, count: 0 };
      existing.total += exp.amount;
      existing.count += 1;
      map.set(exp.category, existing);
    }

    const sorted: CategoryDatum[] = Array.from(map.entries())
      .map(([category, stats]) => ({
        category,
        total: stats.total,
        count: stats.count,
        percentage: grandTotal > 0 ? (stats.total / grandTotal) * 100 : 0,
        color: CATEGORY_COLORS[category],
      }))
      .sort((a, b) => b.total - a.total);

    return { data: sorted, totalSpent: grandTotal };
  }, [expenses]);

  if (data.length === 0) {
    return (
      <section className="rounded-xl border border-[#1F2944] bg-[#12182B] p-8 text-center">
        <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
          Category Spending Charts
        </h2>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-md mx-auto">
          Add your first expense to see category-wise distribution and spending
          comparisons in Indian Rupees.
        </p>
        {onAddExpense && (
          <button
            type="button"
            onClick={onAddExpense}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-medium text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
          >
            Add First Expense
          </button>
        )}
      </section>
    );
  }

  return (
    <section
      aria-label="Category-wise expense charts"
      className="grid grid-cols-1 gap-6 xl:grid-cols-12"
    >
      {/* Donut chart + clean breakdown */}
      <div className="xl:col-span-5 rounded-xl border border-[#1F2944] bg-[#12182B] p-5 sm:p-6 flex flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
              Category Share
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Proportion of spending by category
            </p>
          </div>
          <span className="tabular-nums-mono text-xs text-[#A78BFA]">
            {data.length} {data.length === 1 ? 'category' : 'categories'}
          </span>
        </div>

        <div className="relative mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="total"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={62}
                outerRadius={90}
                paddingAngle={2}
                stroke="#12182B"
                strokeWidth={2}
                onClick={(_, index: number) => {
                  const item = data[index];
                  if (onSelectCategory && item) {
                    onSelectCategory(item.category);
                  }
                }}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={entry.color}
                    className={onSelectCategory ? 'cursor-pointer' : undefined}
                  />
                ))}
              </Pie>
              <Tooltip content={<CategoryTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <span className="text-[11px] text-[#94A3B8]">Total</span>
            <span className="mt-0.5 tabular-nums-mono text-base font-semibold text-[#F8FAFC]">
              {formatINRCompact(totalSpent)}
            </span>
          </div>
        </div>

        <div className="mt-4 divide-y divide-[#1D2640] border-t border-[#1D2640]">
          {data.slice(0, 5).map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => onSelectCategory?.(item.category)}
              disabled={!onSelectCategory}
              className={`w-full flex items-center justify-between gap-3 py-2.5 text-left transition-colors ${
                onSelectCategory
                  ? 'hover:bg-[#172038] -mx-2 px-2 rounded-md cursor-pointer'
                  : ''
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#E2E8F0] truncate">
                  {item.category}
                </span>
              </span>
              <span className="flex items-center gap-3 shrink-0">
                <span className="tabular-nums-mono text-xs text-[#94A3B8]">
                  {item.percentage.toFixed(0)}%
                </span>
                <span className="tabular-nums-mono text-xs font-medium text-[#F8FAFC] w-20 text-right">
                  {formatINR(item.total)}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Comparison Bar Chart */}
      <div className="xl:col-span-7 rounded-xl border border-[#1F2944] bg-[#12182B] p-5 sm:p-6 flex flex-col">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
              Category-wise Spending
            </h2>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              Total expenditure per category in Indian Rupees (₹)
            </p>
          </div>
          {onSelectCategory && (
            <span className="text-xs text-[#94A3B8]">
              Click any bar to filter ledger
            </span>
          )}
        </div>

        <div className="mt-6 h-72 sm:h-80 w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 4, right: 20, left: 4, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="#1F2944"
              />
              <XAxis
                type="number"
                tickFormatter={(val: number) => formatINRCompact(val)}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#1F2944' }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="category"
                width={132}
                tick={{ fill: '#CBD5E1', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={<CategoryTooltip />}
                cursor={{ fill: 'rgba(124, 58, 237, 0.08)' }}
              />
              <Bar
                dataKey="total"
                radius={[0, 6, 6, 0]}
                barSize={24}
                onClick={(_, index: number) => {
                  const item = data[index];
                  if (onSelectCategory && item) {
                    onSelectCategory(item.category);
                  }
                }}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={entry.color}
                    className={onSelectCategory ? 'cursor-pointer' : undefined}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
