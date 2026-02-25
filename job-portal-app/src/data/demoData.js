import { jobRoles } from './jobRoles';

// Generate realistic demo users
const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Lisa', 'James', 'Maria', 'William', 'Jennifer', 'Richard', 'Linda', 'Joseph', 'Patricia', 'Thomas', 'Nancy', 'Charles', 'Karen', 'Daniel', 'Betty', 'Matthew', 'Helen', 'Anthony', 'Sandra', 'Mark', 'Donna', 'Donald', 'Carol'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Scott', 'Green', 'Baker'];

// Skill sets for different roles
const skillSets = {
  'Frontend Developer': [
    ['react', 'javascript', 'html', 'css', 'redux', 'typescript'],
    ['vue', 'javascript', 'html', 'css', 'vuex', 'nuxt'],
    ['angular', 'typescript', 'html', 'css', 'rxjs', 'ngrx'],
    ['react', 'javascript', 'webpack', 'sass', 'jest', 'cypress'],
    ['react', 'typescript', 'tailwind', 'nextjs', 'graphql']
  ],
  'Backend Developer': [
    ['node', 'express', 'mongodb', 'api', 'jwt', 'aws'],
    ['python', 'django', 'postgresql', 'redis', 'celery'],
    ['java', 'spring', 'mysql', 'hibernate', 'kafka'],
    ['node', 'nestjs', 'postgresql', 'typescript', 'docker'],
    ['python', 'fastapi', 'mongodb', 'redis', 'kubernetes']
  ],
  'Full Stack Developer': [
    ['react', 'node', 'mongodb', 'express', 'typescript', 'aws'],
    ['vue', 'python', 'postgresql', 'docker', 'kubernetes'],
    ['angular', 'java', 'spring', 'mysql', 'jenkins'],
    ['react', 'node', 'graphql', 'postgresql', 'docker'],
    ['nextjs', 'node', 'prisma', 'postgresql', 'vercel']
  ],
  'DevOps Engineer': [
    ['docker', 'kubernetes', 'aws', 'terraform', 'jenkins', 'python'],
    ['docker', 'kubernetes', 'azure', 'ansible', 'gitlab', 'bash'],
    ['docker', 'aws', 'cloudformation', 'jenkins', 'prometheus'],
    ['kubernetes', 'gcp', 'terraform', 'helm', 'grafana'],
    ['docker', 'aws', 'ecs', 'cloudwatch', 'python', 'lambda']
  ],
  'QA Engineer': [
    ['selenium', 'java', 'testng', 'jenkins', 'jira'],
    ['cypress', 'javascript', 'mocha', 'jenkins', 'postman'],
    ['selenium', 'python', 'pytest', 'gitlab', 'api'],
    ['playwright', 'typescript', 'jest', 'github', 'automation'],
    ['selenium', 'java', 'cucumber', 'jenkins', 'api']
  ],
  'UI/UX Designer': [
    ['figma', 'sketch', 'adobe', 'prototype', 'wireframe', 'design'],
    ['figma', 'illustrator', 'photoshop', 'ux', 'research'],
    ['sketch', 'invision', 'zeplin', 'wireframe', 'ui'],
    ['figma', 'framer', 'prototype', 'animation', 'design'],
    ['adobe', 'xd', 'figma', 'wireframe', 'user', 'research']
  ]
};

// Generate random mobile number
const generateMobile = () => {
  return '98765' + Math.floor(10000 + Math.random() * 90000);
};

// Generate random date in the last 30 days
const generateDate = () => {
  const today = new Date();
  const daysAgo = Math.floor(Math.random() * 30);
  const date = new Date(today.setDate(today.getDate() - daysAgo));
  return date.toISOString().split('T')[0];
};

// Calculate ATS score based on skills match and experience
export const calculateATSScore = (application, jobRole) => {
  if (!application || !jobRole) return { score: 0, insights: [], qualified: false };

  const userSkills = application.skills || [];
  const requiredSkills = jobRole.keywords || [];
  const userExperience = parseInt(application.experience) || 0;
  const [minExp, maxExp] = jobRole.experienceRange || [0, 10];

  // Calculate skill match percentage
  const matchedSkills = userSkills.filter(skill => 
    requiredSkills.some(req => req.toLowerCase().includes(skill.toLowerCase()) || 
                              skill.toLowerCase().includes(req.toLowerCase()))
  );
  const skillMatchPercent = requiredSkills.length > 0 
    ? (matchedSkills.length / requiredSkills.length) * 100 
    : 0;

  // Calculate experience score
  let experienceScore = 0;
  if (userExperience >= minExp && userExperience <= maxExp) {
    experienceScore = 100;
  } else if (userExperience < minExp) {
    experienceScore = Math.max(0, (userExperience / minExp) * 100);
  } else {
    // Slightly over-qualified
    const overQualified = userExperience - maxExp;
    experienceScore = Math.max(70, 100 - (overQualified * 5));
  }

  // Calculate weighted score
  const score = Math.round((skillMatchPercent * 0.6) + (experienceScore * 0.4));

  // Generate insights
  const insights = [];
  if (skillMatchPercent >= 80) {
    insights.push('Excellent skill match with job requirements');
  } else if (skillMatchPercent >= 60) {
    insights.push('Good skill match, some training may be needed');
  } else if (skillMatchPercent >= 40) {
    insights.push('Partial skill match, requires additional training');
  } else {
    insights.push('Limited skill match with requirements');
  }

  if (userExperience >= minExp && userExperience <= maxExp) {
    insights.push('Experience level aligns perfectly with requirements');
  } else if (userExperience < minExp) {
    insights.push(`${minExp - userExperience} years below minimum experience`);
  } else {
    insights.push('Candidate is over-qualified for this position');
  }

  insights.push(`Matched ${matchedSkills.length} out of ${requiredSkills.length} key skills`);
  if (matchedSkills.length > 0) {
    insights.push(`Key skills: ${matchedSkills.slice(0, 5).join(', ')}`);
  }

  // Determine if qualified (top performers)
  const qualified = score >= 65; // Top ~30% threshold

  return {
    score,
    insights,
    qualified,
    matchedSkills: matchedSkills.length,
    totalSkills: requiredSkills.length,
    experienceScore
  };
};

// Generate demo applications
export const generateDemoApplications = () => {
  const applications = [];
  let id = 1;

  // Generate 50+ demo users across all roles
  jobRoles.forEach((role, roleIndex) => {
    const numApplicants = 8 + Math.floor(Math.random() * 5); // 8-12 applicants per role

    for (let i = 0; i < numApplicants; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const name = `${firstName} ${lastName}`;
      const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id}@example.com`;
      const mobile = generateMobile();
      const experience = Math.floor(Math.random() * 10) + 1;
      
      // Select skills based on role with some randomization
      const roleSkillSets = skillSets[role.title] || [[]];
      const baseSkills = roleSkillSets[Math.floor(Math.random() * roleSkillSets.length)];
      const numSkills = 4 + Math.floor(Math.random() * 3); // 4-6 skills
      const skills = baseSkills.slice(0, numSkills);

      const application = {
        id,
        name,
        email,
        mobile,
        role: role.title,
        roleId: role.id,
        experience,
        skills,
        resumeUrl: '#',
        status: 'pending',
        appliedAt: generateDate(),
        address: `${Math.floor(Math.random() * 999) + 1} Main St, City ${Math.floor(Math.random() * 50) + 1}`
      };

      // Calculate ATS score
      const atsResult = calculateATSScore(application, role);
      application.atsScore = atsResult.score;
      application.atsInsights = atsResult.insights;
      application.qualified = atsResult.qualified;
      application.matchedSkills = atsResult.matchedSkills;
      application.totalSkills = atsResult.totalSkills;

      applications.push(application);
      id++;
    }
  });

  // Sort by application date (most recent first)
  applications.sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));

  return applications;
};

// Get qualified applications grouped by role
export const getQualifiedApplicationsByRole = (applications) => {
  const qualifiedApps = applications.filter(app => app.qualified);
  
  const grouped = {};
  jobRoles.forEach(role => {
    const roleApps = qualifiedApps
      .filter(app => app.roleId === role.id)
      .sort((a, b) => b.atsScore - a.atsScore); // Sort by score descending
    
    if (roleApps.length > 0) {
      grouped[role.id] = {
        role,
        applications: roleApps,
        count: roleApps.length,
        avgScore: Math.round(roleApps.reduce((sum, app) => sum + app.atsScore, 0) / roleApps.length)
      };
    }
  });

  return grouped;
};

// Get applications for a specific role
export const getApplicationsByRole = (applications, roleId) => {
  return applications
    .filter(app => app.roleId === roleId)
    .sort((a, b) => b.atsScore - a.atsScore);
};

// Get qualified applications for a specific role
export const getQualifiedApplicationsForRole = (applications, roleId) => {
  return applications
    .filter(app => app.roleId === roleId && app.qualified)
    .sort((a, b) => b.atsScore - a.atsScore);
};

// Initialize demo data (call this once)
export const demoApplications = generateDemoApplications();
