import { useState, useEffect, useCallback } from 'react';
import type { Expense, CreateExpensePayload } from '@/types';
import * as api from '@/services/api';

interface UseExpensesReturn {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  totalAmount: number;
  addExpense: (payload: CreateExpensePayload) => Promise<Expense>;
  removeExpense: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useExpenses(): UseExpensesReturn {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const fetchExpenses = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await api.getExpenses();
      setExpenses(data);
    } catch (err: any) {
      const message = err?.response?.data?.error || 'שגיאה בטעינת ההוצאות';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addExpense = useCallback(async (payload: CreateExpensePayload): Promise<Expense> => {
    const newExpense = await api.createExpense(payload);
    setExpenses((prev) => [newExpense, ...prev]);
    return newExpense;
  }, []);

  const removeExpense = useCallback(async (id: string) => {
    await api.deleteExpense(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  return {
    expenses,
    isLoading,
    error,
    totalAmount,
    addExpense,
    removeExpense,
    refresh: fetchExpenses,
  };
}
