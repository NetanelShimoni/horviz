import { Router, type Request, type Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { readExpenses, addExpense, deleteExpense } from '../services/dataService.js';
import { classifyExpense } from '../services/aiService.js';
import { CATEGORIES, type Category, type CreateExpenseDTO } from '../types.js';

export const expensesRouter = Router();

/**
 * GET /api/expenses
 * Returns all expenses sorted by date (newest first).
 */
expensesRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const expenses = await readExpenses();
    const sorted = expenses.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    res.json(sorted);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ error: 'שגיאה בטעינת ההוצאות' });
  }
});

/**
 * POST /api/expenses
 * Creates a new expense. If no category is provided, uses AI to classify.
 */
expensesRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { description, amount, category } = req.body as CreateExpenseDTO;

    // Validation
    if (!description || typeof description !== 'string' || description.trim().length === 0) {
      res.status(400).json({ error: 'תיאור ההוצאה נדרש' });
      return;
    }

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      res.status(400).json({ error: 'סכום חייב להיות מספר חיובי' });
      return;
    }

    // Determine category
    let finalCategory: Category;

    if (category && CATEGORIES.includes(category as Category)) {
      finalCategory = category as Category;
    } else {
      // AI classification
      console.log(`🤖 No category provided for "${description}". Using AI to classify...`);
      finalCategory = await classifyExpense(description.trim());
    }

    const newExpense = {
      id: uuidv4(),
      description: description.trim(),
      amount: Math.round(amount * 100) / 100,
      category: finalCategory,
      date: new Date().toISOString(),
    };

    const saved = await addExpense(newExpense);
    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating expense:', error);
    res.status(500).json({ error: 'שגיאה ביצירת ההוצאה' });
  }
});

/**
 * DELETE /api/expenses/:id
 * Deletes an expense by ID.
 */
expensesRouter.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    if (!id) {
      res.status(400).json({ error: 'מזהה הוצאה נדרש' });
      return;
    }

    const deleted = await deleteExpense(id);

    if (!deleted) {
      res.status(404).json({ error: 'הוצאה לא נמצאה' });
      return;
    }

    res.json({ success: true, message: 'ההוצאה נמחקה בהצלחה' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ error: 'שגיאה במחיקת ההוצאה' });
  }
});
