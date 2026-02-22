import { motion } from 'framer-motion';
import type { Expense } from '@/types';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '@/types';
import { formatCurrency, formatRelativeDate } from '@/services/format';

interface ExpenseCardProps {
  expense: Expense;
  onDelete: (id: string) => void;
  index: number;
}

export function ExpenseCard({ expense, onDelete, index }: ExpenseCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -50, scale: 0.95, height: 0, marginBottom: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        layout: { duration: 0.3 },
      }}
      className="bg-white rounded-2xl shadow-soft p-4 hover:shadow-card transition-shadow duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Category badge */}
          <div
            className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg ${CATEGORY_COLORS[expense.category]}`}
          >
            {CATEGORY_ICONS[expense.category]}
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 text-sm truncate">
              {expense.description}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`text-xs px-2 py-0.5 rounded-lg font-medium ${CATEGORY_COLORS[expense.category]}`}
              >
                {expense.category}
              </span>
              <span className="text-xs text-gray-400">
                {formatRelativeDate(expense.date)}
              </span>
            </div>
          </div>
        </div>

        {/* Amount & Delete */}
        <div className="flex items-center gap-3 shrink-0 mr-3">
          <span className="text-lg font-bold text-gray-800" dir="ltr">
            {formatCurrency(expense.amount)}
          </span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(expense.id)}
            className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center transition-colors duration-200 group"
            title="מחק הוצאה"
          >
            <svg
              className="w-4 h-4 text-red-400 group-hover:text-red-600 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
