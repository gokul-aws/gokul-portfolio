export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  icon?: string;
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'Frontend' },
  { name: 'Redux', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'HTML5', category: 'Frontend' },
  { name: 'CSS3', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  
  // Backend
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'RESTful APIs', category: 'Backend' },
  { name: 'GraphQL', category: 'Backend' },
  
  // Database
  { name: 'MongoDB', category: 'Database' },
  { name: 'Mongoose', category: 'Database' },
  
  // Tools
  { name: 'Git', category: 'Tools' },
  { name: 'GitHub', category: 'Tools' },
  { name: 'AWS', category: 'Tools' },
  { name: 'Docker', category: 'Tools' },
  { name: 'Postman', category: 'Tools' },
];

