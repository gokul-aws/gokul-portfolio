import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { Experience } from '../../data/experience';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {experience.role}
          </h3>
          <p className="text-primary-600 dark:text-primary-400 font-semibold text-lg">
            {experience.company}
          </p>
        </div>
        <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm rounded-full whitespace-nowrap">
          {experience.type}
        </span>
      </div>

      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
        <Calendar size={16} />
        <span className="text-sm">{experience.duration}</span>
      </div>

      <ul className="space-y-2">
        {experience.description.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
            <span className="text-primary-600 dark:text-primary-400 mt-1">▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

