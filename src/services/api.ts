import axios from 'axios';
import type { Expense, CreateExpensePayload } from '@/types';

// In development, Vite proxy handles /api → localhost:3001
// In production, VITE_API_URL points to the Render backend
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all expenses from the server.
 */
export async function getExpenses(): Promise<Expense[]> {
  const { data } = await api.get<Expense[]>('/expenses');
  return data;
}

/**
 * Create a new expense (with optional AI categorization).
 */
export async function createExpense(payload: CreateExpensePayload): Promise<Expense> {
  const { data } = await api.post<Expense>('/expenses', payload);
  return data;
}

/**
 * Delete an expense by ID.
 */
export async function deleteExpense(id: string): Promise<void> {
  await api.delete(`/expenses/${id}`);
}
