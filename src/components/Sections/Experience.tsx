import SectionTitle from '../common/SectionTitle';
import ExperienceCard from '../UI/ExperienceCard';
import { experiences } from '../../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Experience"
          subtitle="My professional journey and achievements"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

