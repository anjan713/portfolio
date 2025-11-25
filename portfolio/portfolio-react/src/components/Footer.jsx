import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-[#1a1a1d] border-t border-gray-200 dark:border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm text-gray-600 dark:text-gray-400"
        >
          &copy; 2025 Anjan Phani Raj Narla. All rights reserved.
        </motion.p>
      </div>
    </footer>
  )
}

export default Footer