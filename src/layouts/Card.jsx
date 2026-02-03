import { motion } from "framer-motion";

function Card({ icon, title, value, glowColor }) {
  return (
    <motion.div
      className={`bg-white/30 dark:bg-gray-700/80 backdrop-blur-md shadow-md dark:shadow-gray-900 hover:shadow-2xl transition-transform hover:scale-105 rounded-2xl p-6 flex flex-col items-center justify-center text-center ${glowColor}`}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-5xl mb-4">{icon}</div>

      {/* Título */}
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
        {title}
      </h2>

      {/* Valor */}
      <p className="text-3xl font-bold text-blue-600 dark:text-green-400">
        {value}
      </p>
    </motion.div>
  );
}

export default Card;
