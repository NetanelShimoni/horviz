export const CATEGORIES = [
  'מזון',
  'חשבונות',
  'דיור',
  'רכב',
  'בילויים',
  'חינוך',
  'בריאות',
  'אחר',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: Category;
  date: string;
}

export interface CreateExpensePayload {
  description: string;
  amount: number;
  category?: string;
}

export interface ApiError {
  error: string;
}

export const CATEGORY_ICONS: Record<Category, string> = {
  'מזון': '🛒',
  'חשבונות': '📄',
  'דיור': '🏠',
  'רכב': '🚗',
  'בילויים': '🎉',
  'חינוך': '📚',
  'בריאות': '❤️',
  'אחר': '📌',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  'מזון': 'bg-emerald-100 text-emerald-800',
  'חשבונות': 'bg-amber-100 text-amber-800',
  'דיור': 'bg-blue-100 text-blue-800',
  'רכב': 'bg-violet-100 text-violet-800',
  'בילויים': 'bg-pink-100 text-pink-800',
  'חינוך': 'bg-cyan-100 text-cyan-800',
  'בריאות': 'bg-red-100 text-red-800',
  'אחר': 'bg-gray-100 text-gray-800',
};
