// Job Roles with detailed descriptions and requirements
export const jobRoles = [
  {
    id: 'frontend-dev',
    title: 'Frontend Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'We are seeking a talented Frontend Developer to join our dynamic team. You will be responsible for building responsive, high-performance web applications using modern JavaScript frameworks.',
    responsibilities: [
      'Develop new user-facing features using React.js',
      'Build reusable components and front-end libraries',
      'Optimize applications for maximum speed and scalability',
      'Collaborate with backend developers and designers',
      'Ensure technical feasibility of UI/UX designs'
    ],
    requirements: [
      '2+ years of experience with React, Vue, or Angular',
      'Proficiency in JavaScript, HTML5, and CSS3',
      'Experience with responsive design and CSS frameworks',
      'Knowledge of RESTful APIs and asynchronous programming',
      'Strong problem-solving skills'
    ],
    keywords: ['react', 'javascript', 'html', 'css', 'redux', 'typescript', 'webpack', 'responsive', 'ui', 'frontend'],
    experienceRange: [2, 5],
    openPositions: 3
  },
  {
    id: 'backend-dev',
    title: 'Backend Developer',
    department: 'Engineering',
    location: 'Hybrid',
    type: 'Full-time',
    description: 'Join our backend team to design, develop, and maintain scalable server-side applications. You will work on building robust APIs and managing databases to support our growing platform.',
    responsibilities: [
      'Design and develop RESTful APIs and microservices',
      'Optimize database queries and schema design',
      'Implement security and data protection measures',
      'Integrate third-party services and APIs',
      'Write clean, maintainable, and testable code'
    ],
    requirements: [
      '3+ years of backend development experience',
      'Strong knowledge of Node.js, Python, or Java',
      'Experience with SQL and NoSQL databases',
      'Understanding of authentication and authorization',
      'Familiarity with cloud platforms (AWS, Azure, GCP)'
    ],
    keywords: ['node', 'python', 'java', 'api', 'database', 'mongodb', 'postgresql', 'aws', 'backend', 'microservices'],
    experienceRange: [3, 7],
    openPositions: 2
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Developer',
    department: 'Engineering',
    location: 'On-site',
    type: 'Full-time',
    description: 'We are looking for a versatile Full Stack Developer who can work on both frontend and backend systems. You will be involved in all stages of the development lifecycle.',
    responsibilities: [
      'Develop full-stack web applications from concept to deployment',
      'Design and implement both client and server-side architecture',
      'Work with databases, APIs, and third-party integrations',
      'Participate in code reviews and technical discussions',
      'Troubleshoot and debug applications'
    ],
    requirements: [
      '4+ years of full-stack development experience',
      'Proficiency in both frontend and backend technologies',
      'Experience with modern frameworks (React, Node.js, etc.)',
      'Strong understanding of software design patterns',
      'Excellent communication and teamwork skills'
    ],
    keywords: ['fullstack', 'react', 'node', 'javascript', 'mongodb', 'express', 'api', 'frontend', 'backend', 'devops'],
    experienceRange: [4, 8],
    openPositions: 2
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
    description: 'Seeking an experienced DevOps Engineer to manage our infrastructure, automate deployments, and ensure system reliability. You will bridge development and operations teams.',
    responsibilities: [
      'Build and maintain CI/CD pipelines',
      'Manage cloud infrastructure and containerized applications',
      'Implement monitoring, logging, and alerting systems',
      'Automate deployment and configuration management',
      'Optimize system performance and cost efficiency'
    ],
    requirements: [
      '3+ years of DevOps or infrastructure experience',
      'Expertise in Docker, Kubernetes, and container orchestration',
      'Strong knowledge of AWS, Azure, or GCP',
      'Experience with CI/CD tools (Jenkins, GitLab CI, etc.)',
      'Proficiency in scripting (Bash, Python, etc.)'
    ],
    keywords: ['devops', 'docker', 'kubernetes', 'aws', 'ci/cd', 'jenkins', 'terraform', 'ansible', 'monitoring', 'linux'],
    experienceRange: [3, 6],
    openPositions: 1
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    department: 'Quality Assurance',
    location: 'Hybrid',
    type: 'Full-time',
    description: 'Join our QA team to ensure the quality and reliability of our software products. You will design test plans, write automated tests, and work closely with developers.',
    responsibilities: [
      'Design and execute comprehensive test plans',
      'Develop automated test scripts and frameworks',
      'Perform functional, regression, and performance testing',
      'Identify, document, and track bugs',
      'Collaborate with development team to resolve issues'
    ],
    requirements: [
      '2+ years of QA or testing experience',
      'Experience with test automation tools (Selenium, Cypress, etc.)',
      'Knowledge of testing methodologies and best practices',
      'Strong analytical and problem-solving skills',
      'Excellent attention to detail'
    ],
    keywords: ['qa', 'testing', 'selenium', 'automation', 'cypress', 'jest', 'quality', 'bug', 'test', 'agile'],
    experienceRange: [2, 5],
    openPositions: 2
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'We are looking for a creative UI/UX Designer to create intuitive and beautiful user experiences. You will work closely with product and engineering teams.',
    responsibilities: [
      'Design user interfaces for web and mobile applications',
      'Create wireframes, prototypes, and mockups',
      'Conduct user research and usability testing',
      'Collaborate with developers to implement designs',
      'Maintain design systems and style guides'
    ],
    requirements: [
      '3+ years of UI/UX design experience',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio demonstrating design skills',
      'Understanding of user-centered design principles',
      'Knowledge of HTML/CSS is a plus'
    ],
    keywords: ['ui', 'ux', 'design', 'figma', 'sketch', 'prototype', 'wireframe', 'user', 'interface', 'visual'],
    experienceRange: [3, 6],
    openPositions: 1
  }
];

export const getJobRoleById = (id) => {
  return jobRoles.find(role => role.id === id);
};

export const getJobRoleByTitle = (title) => {
  const titleMap = {
    'Frontend Developer': 'frontend-dev',
    'Backend Developer': 'backend-dev',
    'Full Stack Developer': 'fullstack-dev',
    'DevOps Engineer': 'devops-engineer',
    'QA Engineer': 'qa-engineer',
    'UI/UX Designer': 'ui-ux-designer'
  };
  const roleId = titleMap[title];
  return jobRoles.find(role => role.id === roleId);
};
