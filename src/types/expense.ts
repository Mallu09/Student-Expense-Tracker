export type ExpenseCategory =
  | 'Food & Mess'
  | 'Hostel & Rent'
  | 'Transport'
  | 'Books & Supplies'
  | 'Tuition & Fees'
  | 'Tech & Subscriptions'
  | 'Health & Wellness'
  | 'Personal & Misc';

export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: ExpenseCategory;
  createdAt: string;
  updatedAt: string;
}

export type ExpenseFormInput = {
  title: string;
  amount: number;
  date: string;
  category: ExpenseCategory;
};

export type NavSection = 'overview' | 'transactions' | 'analytics' | 'about';

export interface ExpenseFilters {
  search: string;
  category: ExpenseCategory | 'All';
  startDate: string;
  endDate: string;
  month: string; // YYYY-MM or 'All'
  sortBy: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food & Mess',
  'Hostel & Rent',
  'Transport',
  'Books & Supplies',
  'Tuition & Fees',
  'Tech & Subscriptions',
  'Health & Wellness',
  'Personal & Misc',
];

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  'Food & Mess': '#8B5CF6',
  'Hostel & Rent': '#6366F1',
  'Transport': '#38BDF8',
  'Books & Supplies': '#2DD4BF',
  'Tuition & Fees': '#C084FC',
  'Tech & Subscriptions': '#F59E0B',
  'Health & Wellness': '#34D399',
  'Personal & Misc': '#F472B6',
};

export const DEVELOPER_INFO = {
  appName: 'Student Expense Tracker',
  developer: 'Mallikarjun Sakri',
  university: 'REVA University, Bengaluru',
  course: 'B.Tech Artificial Intelligence and Data Science',
  currency: 'INR (₹)',
  storage: 'Browser localStorage',
} as const;
