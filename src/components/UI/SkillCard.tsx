import { motion } from 'framer-motion';

interface SkillCardProps {
  skill: string;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.1, y: -5 }}
      className="bg-white dark:bg-gray-800 px-6 py-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700 text-center"
    >
      <span className="text-gray-900 dark:text-white font-semibold">
        {skill}
      </span>
    </motion.div>
  );
}

