import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { TotalSummary } from '@/components/TotalSummary';
import { AddExpenseForm } from '@/components/AddExpenseForm';
import { ExpenseList } from '@/components/ExpenseList';
import { Toast } from '@/components/Toast';
import { useExpenses } from '@/hooks/useExpenses';
import type { CreateExpensePayload } from '@/types';

export function HomePage() {
  const { expenses, isLoading, totalAmount, addExpense, removeExpense } = useExpenses();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const handleAddExpense = useCallback(
    async (payload: CreateExpensePayload) => {
      try {
        setIsSubmitting(true);
        const created = await addExpense(payload);
        showToast(
          payload.category
            ? `הוצאה נוספה בקטגוריה ${created.category}`
            : `🤖 AI סיווג: ${created.category}`,
          'success'
        );
      } catch (err: any) {
        const msg = err?.response?.data?.error || 'שגיאה בהוספת ההוצאה';
        showToast(msg, 'error');
      } finally {
        setIsSubmitting(false);
      }
    },
    [addExpense, showToast]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        await removeExpense(id);
        showToast('ההוצאה נמחקה', 'success');
      } catch {
        showToast('שגיאה במחיקת ההוצאה', 'error');
      }
    },
    [removeExpense, showToast]
  );

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="max-w-lg mx-auto px-4 pb-8">
        <Header />
        <TotalSummary total={totalAmount} count={expenses.length} />
        <AddExpenseForm onSubmit={handleAddExpense} isSubmitting={isSubmitting} />
        <ExpenseList expenses={expenses} onDelete={handleDelete} isLoading={isLoading} />
      </div>

      <Toast
        message={toast?.message ?? null}
        type={toast?.type ?? 'success'}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
