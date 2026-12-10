import { Expense } from '../types/expense';
import {
  formatINR,
  formatMonthLabel,
  getCurrentYearMonth,
} from '../utils/formatters';

interface SummaryCardsProps {
  expenses: Expense[];
}

export function SummaryCards({ expenses }: SummaryCardsProps) {
  const currentMonth = getCurrentYearMonth();
  const currentMonthLabel = formatMonthLabel(currentMonth);

  const totalAmount = expenses.reduce((sum, item) => sum + item.amount, 0);

  const monthlyExpenses = expenses.filter((item) =>
    item.date.startsWith(currentMonth)
  );
  const monthlyAmount = monthlyExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const transactionCount = expenses.length;
  const averageExpense =
    transactionCount > 0 ? totalAmount / transactionCount : 0;

  // Determine top spending category
  const categoryTotals = new Map<string, number>();
  for (const item of expenses) {
    categoryTotals.set(
      item.category,
      (categoryTotals.get(item.category) ?? 0) + item.amount
    );
  }
  let topCategory = 'None yet';
  let topCategoryAmount = 0;
  for (const [cat, amt] of categoryTotals.entries()) {
    if (amt > topCategoryAmount) {
      topCategoryAmount = amt;
      topCategory = cat;
    }
  }
  const topShare =
    totalAmount > 0 ? Math.round((topCategoryAmount / totalAmount) * 100) : 0;

  const cards = [
    {
      label: 'Total Expenses',
      value: formatINR(totalAmount),
      detail:
        transactionCount > 0
          ? `Across ${categoryTotals.size} ${categoryTotals.size === 1 ? 'category' : 'categories'}`
          : 'No expenses recorded',
      highlight: true,
    },
    {
      label: 'Monthly Expenses',
      value: formatINR(monthlyAmount),
      detail: `${currentMonthLabel} · ${monthlyExpenses.length} ${monthlyExpenses.length === 1 ? 'entry' : 'entries'}`,
      highlight: false,
    },
    {
      label: 'Transaction Count',
      value: String(transactionCount),
      detail:
        transactionCount > 0
          ? `Avg ${formatINR(averageExpense)} per entry`
          : 'Add your first expense',
      highlight: false,
    },
    {
      label: 'Highest Category',
      value: topCategory,
      detail:
        topCategoryAmount > 0
          ? `${formatINR(topCategoryAmount)} · ${topShare}% of total`
          : 'Waiting for data',
      highlight: false,
      isTextValue: true,
    },
  ];

  return (
    <section aria-label="Expense summary metrics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl bg-[#12182B] border border-[#1F2944] p-5 flex flex-col justify-between min-h-[124px]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#94A3B8]">
                {card.label}
              </span>
              {card.highlight && (
                <span className="text-xs font-medium text-[#A78BFA]">INR</span>
              )}
            </div>

            <div className="mt-3">
              <p
                className={
                  card.isTextValue
                    ? 'font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] truncate'
                    : 'tabular-nums-mono text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F8FAFC] truncate'
                }
                title={card.value}
              >
                {card.value}
              </p>
              <p className="mt-1.5 text-xs text-[#94A3B8] truncate">
                {card.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
