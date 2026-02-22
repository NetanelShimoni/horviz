import { AnimatePresence, motion } from 'framer-motion';
import type { Expense } from '@/types';
import { ExpenseCard } from './ExpenseCard';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  isLoading: boolean;
}

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl shadow-soft p-4"
        >
          <div className="flex items-center gap-3 animate-pulse">
            <div className="w-10 h-10 bg-gray-200 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded-lg w-3/4" />
              <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
            </div>
            <div className="h-5 bg-gray-200 rounded-lg w-16" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center py-12"
    >
      <div className="text-5xl mb-4">💸</div>
      <p className="text-gray-500 font-medium">אין הוצאות עדיין</p>
      <p className="text-gray-400 text-sm mt-1">הוסף את ההוצאה הראשונה שלך</p>
    </motion.div>
  );
}

export function ExpenseList({ expenses, onDelete, isLoading }: ExpenseListProps) {
  if (isLoading) return <LoadingSkeleton />;
  if (expenses.length === 0) return <EmptyState />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">הוצאות אחרונות</h2>
        <span className="text-xs text-gray-400">{expenses.length} רשומות</span>
      </div>
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {expenses.map((expense, index) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={onDelete}
              index={index}
            />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
