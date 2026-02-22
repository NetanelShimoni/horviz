import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import type { Expense } from '../types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, '..', 'data', 'expenses.json');

/**
 * Read all expenses from the JSON file.
 */
export async function readExpenses(): Promise<Expense[]> {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf-8');
    return JSON.parse(data) as Expense[];
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(DATA_PATH, '[]', 'utf-8');
      return [];
    }
    throw error;
  }
}

/**
 * Write expenses array to the JSON file.
 */
export async function writeExpenses(expenses: Expense[]): Promise<void> {
  await fs.writeFile(DATA_PATH, JSON.stringify(expenses, null, 2), 'utf-8');
}

/**
 * Add a new expense.
 */
export async function addExpense(expense: Expense): Promise<Expense> {
  const expenses = await readExpenses();
  expenses.unshift(expense);
  await writeExpenses(expenses);
  return expense;
}

/**
 * Delete an expense by ID.
 */
export async function deleteExpense(id: string): Promise<boolean> {
  const expenses = await readExpenses();
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) return false;

  expenses.splice(index, 1);
  await writeExpenses(expenses);
  return true;
}
