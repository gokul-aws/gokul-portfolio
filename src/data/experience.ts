export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string[];
  type: 'Full-time' | 'Freelance' | 'Contract';
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Tech Solutions Inc.',
    role: 'Full Stack Developer',
    duration: 'Jan 2022 - Present',
    type: 'Full-time',
    description: [
      'Developed and maintained multiple web applications using MERN stack',
      'Collaborated with cross-functional teams to deliver high-quality software',
      'Implemented RESTful APIs and integrated third-party services',
      'Optimized application performance and improved user experience',
    ],
  },
  {
    id: 2,
    company: 'Freelance Projects',
    role: 'MERN Stack Developer',
    duration: 'Jun 2020 - Dec 2021',
    type: 'Freelance',
    description: [
      'Built custom web applications for various clients',
      'Delivered projects on time and within budget',
      'Maintained client relationships and provided ongoing support',
      'Worked with diverse tech stacks and requirements',
    ],
  },
];

