export interface Project {
  id: number;
  name: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration. Features include real-time inventory updates and order tracking.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'JWT'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/ecommerce',
  },
  {
    id: 2,
    name: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and progress tracking.',
    techStack: ['React', 'Redux', 'Node.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/taskmanager',
  },
  {
    id: 3,
    name: 'Social Media Dashboard',
    description: 'A comprehensive social media analytics dashboard with data visualization, user engagement metrics, and content scheduling capabilities.',
    techStack: ['React', 'Express', 'MongoDB', 'Chart.js', 'Material-UI'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/social-dashboard',
  },
  {
    id: 4,
    name: 'Blog Platform',
    description: 'A modern blogging platform with rich text editor, comment system, user profiles, and SEO optimization features.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Markdown', 'AWS S3'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/example/blog-platform',
  },
];

