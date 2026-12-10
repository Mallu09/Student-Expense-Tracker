import { EXPENSE_CATEGORIES, Expense, ExpenseCategory } from '../types/expense';
import { offsetDaysFromToday } from '../utils/formatters';

export const STORAGE_KEY = 'student_expense_tracker_records_v1';

export function createSampleExpenses(): Expense[] {
  const nowIso = new Date().toISOString();

  const seedItems: Array<{
    title: string;
    amount: number;
    daysAgo: number;
    category: ExpenseCategory;
  }> = [
    {
      title: 'Hostel Monthly Mess & Accommodation',
      amount: 7500,
      daysAgo: 2,
      category: 'Hostel & Rent',
    },
    {
      title: 'Campus Food Court Lunch & Coffee',
      amount: 340,
      daysAgo: 0,
      category: 'Food & Mess',
    },
    {
      title: 'BMTC Monthly Student Bus Pass & Metro',
      amount: 1150,
      daysAgo: 4,
      category: 'Transport',
    },
    {
      title: 'Data Structures & Machine Learning Textbooks',
      amount: 1480,
      daysAgo: 6,
      category: 'Books & Supplies',
    },
    {
      title: 'AI & Data Science Lab Record & Printing',
      amount: 420,
      daysAgo: 1,
      category: 'Books & Supplies',
    },
    {
      title: 'Cloud Storage & Student Dev Tools Renewal',
      amount: 599,
      daysAgo: 8,
      category: 'Tech & Subscriptions',
    },
    {
      title: 'Evening Dinner at Yelahanka New Town',
      amount: 460,
      daysAgo: 3,
      category: 'Food & Mess',
    },
    {
      title: 'Semester Exam Registration Fee',
      amount: 2200,
      daysAgo: 18,
      category: 'Tuition & Fees',
    },
    {
      title: 'Pharmacy & Vitamin Supplements',
      amount: 380,
      daysAgo: 11,
      category: 'Health & Wellness',
    },
    {
      title: 'Auto Fare to Railway Station',
      amount: 290,
      daysAgo: 24,
      category: 'Transport',
    },
    {
      title: 'Previous Month Hostel & Mess Dues',
      amount: 7500,
      daysAgo: 33,
      category: 'Hostel & Rent',
    },
    {
      title: 'Hackathon Registration & Team Snacks',
      amount: 850,
      daysAgo: 39,
      category: 'Personal & Misc',
    },
  ];

  return seedItems.map((item, idx) => ({
    id: `seed-${idx + 1}-${Date.now()}`,
    title: item.title,
    amount: item.amount,
    date: offsetDaysFromToday(-item.daysAgo),
    category: item.category,
    createdAt: nowIso,
    updatedAt: nowIso,
  }));
}

function isValidExpense(item: unknown): item is Expense {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.amount === 'number' &&
    Number.isFinite(candidate.amount) &&
    candidate.amount > 0 &&
    typeof candidate.date === 'string' &&
    EXPENSE_CATEGORIES.includes(candidate.category as ExpenseCategory)
  );
}

export function loadExpensesFromStorage(): Expense[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const sample = createSampleExpenses();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
      return sample;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isValidExpense);
  } catch {
    return [];
  }
}

export function saveExpensesToStorage(expenses: Expense[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // Storage quota exceeded or unavailable; fail gracefully without crashing UI
  }
}

export function generateExpenseId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `exp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
