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

export interface CreateExpenseDTO {
  description: string;
  amount: number;
  category?: string;
}
