import { motion } from 'framer-motion';

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="inline-block"
      >
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          <span className="text-primary-600">הור</span>ביז
        </h1>
        <p className="text-sm text-gray-500 mt-1 font-light">
          מעקב הוצאות משפחתי חכם
        </p>
      </motion.div>
    </motion.header>
  );
}
