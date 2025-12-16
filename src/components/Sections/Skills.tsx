import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import SkillCard from '../UI/SkillCard';
import { skills } from '../../data/skills';

const categories = ['Frontend', 'Backend', 'Database', 'Tools'] as const;

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="space-y-12">
          {categories.map((category) => {
            const categorySkills = skills.filter((skill) => skill.category === category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {categorySkills.map((skill, index) => (
                    <SkillCard key={skill.name} skill={skill.name} index={index} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

