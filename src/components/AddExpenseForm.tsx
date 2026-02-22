import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, type CreateExpensePayload } from '@/types';

interface AddExpenseFormProps {
  onSubmit: (payload: CreateExpensePayload) => Promise<void>;
  isSubmitting: boolean;
}

export function AddExpenseForm({ onSubmit, isSubmitting }: AddExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState<{ description?: string; amount?: string }>({});
  const [isOpen, setIsOpen] = useState(false);

  const validate = (): boolean => {
    const newErrors: { description?: string; amount?: string } = {};

    if (!description.trim()) {
      newErrors.description = 'יש להזין תיאור';
    }

    const numAmount = parseFloat(amount);
    if (!amount || isNaN(numAmount) || numAmount <= 0) {
      newErrors.amount = 'יש להזין סכום חיובי';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const payload: CreateExpensePayload = {
      description: description.trim(),
      amount: parseFloat(amount),
    };

    if (category) {
      payload.category = category;
    }

    await onSubmit(payload);

    // Reset form
    setDescription('');
    setAmount('');
    setCategory('');
    setErrors({});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mb-6"
    >
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white rounded-2xl shadow-soft p-4 flex items-center justify-between text-gray-700 hover:shadow-card transition-shadow duration-300"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center"
          >
            <span className="text-primary-600 text-xl font-bold">+</span>
          </motion.div>
          <span className="font-medium">הוסף הוצאה חדשה</span>
        </div>
        <span className="text-xs text-gray-400">
          {!category && 'AI יסווג אוטומטית ✨'}
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            onSubmit={handleSubmit}
            className="overflow-hidden"
          >
            <div className="bg-white rounded-2xl shadow-soft p-5 mt-3 space-y-4">
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  תיאור ההוצאה
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="text"
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
                  }}
                  placeholder="לדוגמה: קניות בסופרמרקט"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-200 outline-none text-sm ${
                    errors.description
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-100 bg-gray-50 focus:border-primary-300 focus:bg-white'
                  }`}
                  dir="rtl"
                />
                <AnimatePresence>
                  {errors.description && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  סכום (₪)
                </label>
                <motion.input
                  whileFocus={{ scale: 1.01 }}
                  type="number"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (errors.amount) setErrors((p) => ({ ...p, amount: undefined }));
                  }}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors duration-200 outline-none text-sm ${
                    errors.amount
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-100 bg-gray-50 focus:border-primary-300 focus:bg-white'
                  }`}
                  dir="ltr"
                />
                <AnimatePresence>
                  {errors.amount && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.amount}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  קטגוריה{' '}
                  <span className="text-gray-400 font-normal">(אופציונלי - AI יסווג)</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 bg-gray-50 focus:border-primary-300 focus:bg-white transition-colors duration-200 outline-none text-sm appearance-none"
                  dir="rtl"
                >
                  <option value="">🤖 סיווג אוטומטי (AI)</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-300 text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span>מעבד...</span>
                    </motion.div>
                  ) : (
                    <motion.span
                      key="text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      הוסף הוצאה
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
