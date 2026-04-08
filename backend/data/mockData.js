// ==========================================
// MOCK DATA - AI Career Development Platform
// ==========================================

const users = [
  {
    id: "u1",
    name: "Sukesh Kumar",
    email: "sukesh@example.com",
    password: "password123",
    role: "Employee",
    skills: ["React", "JavaScript", "HTML", "CSS", "Node.js"],
    experience: "3 years",
    goals: "Become a Senior Full-Stack Developer",
    performanceScore: 82,
    completedCourses: 5,
    projectsCompleted: 8,
    joinedDate: "2023-06-15"
  },
  {
    id: "u2",
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "password123",
    role: "Employee",
    skills: ["Python", "SQL", "Machine Learning", "Data Analysis"],
    experience: "2 years",
    goals: "Become a Data Scientist",
    performanceScore: 75,
    completedCourses: 3,
    projectsCompleted: 4,
    joinedDate: "2024-01-10"
  },
  {
    id: "u3",
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "Admin",
    skills: [],
    experience: "5 years",
    goals: "",
    performanceScore: 0,
    completedCourses: 0,
    projectsCompleted: 0,
    joinedDate: "2022-01-01"
  }
];

const jobRoles = [
  {
    id: "j1",
    title: "Senior Frontend Developer",
    department: "Engineering",
    requiredSkills: ["React", "TypeScript", "Next.js", "CSS", "Testing", "Performance Optimization"],
    description: "Lead frontend architecture and mentor junior developers.",
    salaryRange: "$90K - $130K",
    level: "Senior",
    openPositions: 2
  },
  {
    id: "j2",
    title: "Data Scientist",
    department: "AI/ML",
    requiredSkills: ["Python", "Machine Learning", "Deep Learning", "SQL", "TensorFlow", "Statistics"],
    description: "Build ML models and analyze large datasets for business insights.",
    salaryRange: "$100K - $150K",
    level: "Mid-Senior",
    openPositions: 1
  },
  {
    id: "j3",
    title: "Full-Stack Developer",
    department: "Engineering",
    requiredSkills: ["React", "Node.js", "MongoDB", "Express", "TypeScript", "Docker"],
    description: "Develop end-to-end features across the entire stack.",
    salaryRange: "$85K - $120K",
    level: "Mid",
    openPositions: 3
  },
  {
    id: "j4",
    title: "Cloud Architect",
    department: "Infrastructure",
    requiredSkills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux"],
    description: "Design and maintain scalable cloud infrastructure.",
    salaryRange: "$120K - $170K",
    level: "Senior",
    openPositions: 1
  },
  {
    id: "j5",
    title: "DevOps Engineer",
    department: "Infrastructure",
    requiredSkills: ["Docker", "Kubernetes", "Jenkins", "AWS", "Linux", "Python"],
    description: "Automate deployment pipelines and manage cloud resources.",
    salaryRange: "$80K - $115K",
    level: "Mid",
    openPositions: 2
  },
  {
    id: "j6",
    title: "UI/UX Designer",
    department: "Design",
    requiredSkills: ["Figma", "Adobe XD", "User Research", "Prototyping", "CSS", "Design Systems"],
    description: "Create beautiful and intuitive user experiences.",
    salaryRange: "$70K - $100K",
    level: "Mid",
    openPositions: 1
  }
];

const courses = [
  { id: "c1", title: "Advanced React & Next.js", provider: "Udemy", skillsCovered: ["React", "Next.js", "TypeScript"], difficulty: "Advanced", duration: "40 hours", rating: 4.8 },
  { id: "c2", title: "TypeScript Masterclass", provider: "Coursera", skillsCovered: ["TypeScript"], difficulty: "Intermediate", duration: "25 hours", rating: 4.7 },
  { id: "c3", title: "Python for Data Science", provider: "Coursera", skillsCovered: ["Python", "Data Analysis"], difficulty: "Beginner", duration: "30 hours", rating: 4.9 },
  { id: "c4", title: "Machine Learning A-Z", provider: "Udemy", skillsCovered: ["Machine Learning", "Python", "Statistics"], difficulty: "Intermediate", duration: "44 hours", rating: 4.6 },
  { id: "c5", title: "Deep Learning Specialization", provider: "Coursera", skillsCovered: ["Deep Learning", "TensorFlow", "Python"], difficulty: "Advanced", duration: "60 hours", rating: 4.9 },
  { id: "c6", title: "Docker & Kubernetes", provider: "Linux Academy", skillsCovered: ["Docker", "Kubernetes"], difficulty: "Intermediate", duration: "35 hours", rating: 4.5 },
  { id: "c7", title: "AWS Solutions Architect", provider: "AWS Training", skillsCovered: ["AWS", "Cloud Architecture"], difficulty: "Advanced", duration: "50 hours", rating: 4.8 },
  { id: "c8", title: "MongoDB for Developers", provider: "MongoDB University", skillsCovered: ["MongoDB", "Database Design"], difficulty: "Intermediate", duration: "20 hours", rating: 4.4 },
  { id: "c9", title: "Node.js Complete Guide", provider: "Udemy", skillsCovered: ["Node.js", "Express"], difficulty: "Intermediate", duration: "35 hours", rating: 4.7 },
  { id: "c10", title: "Testing with Jest & Cypress", provider: "Frontend Masters", skillsCovered: ["Testing", "JavaScript"], difficulty: "Intermediate", duration: "18 hours", rating: 4.3 },
  { id: "c11", title: "Performance Optimization", provider: "Google Developers", skillsCovered: ["Performance Optimization", "JavaScript"], difficulty: "Advanced", duration: "15 hours", rating: 4.6 },
  { id: "c12", title: "SQL Bootcamp", provider: "Udemy", skillsCovered: ["SQL", "Database Design"], difficulty: "Beginner", duration: "22 hours", rating: 4.5 },
  { id: "c13", title: "Figma UI/UX Design", provider: "Coursera", skillsCovered: ["Figma", "User Research", "Prototyping"], difficulty: "Beginner", duration: "28 hours", rating: 4.7 },
  { id: "c14", title: "CI/CD with Jenkins", provider: "Linux Academy", skillsCovered: ["CI/CD", "Jenkins", "DevOps"], difficulty: "Intermediate", duration: "20 hours", rating: 4.2 },
  { id: "c15", title: "Statistics for Data Science", provider: "Khan Academy", skillsCovered: ["Statistics", "Data Analysis"], difficulty: "Beginner", duration: "15 hours", rating: 4.6 }
];

const careerPaths = {
  "Senior Frontend Developer": [
    { stage: "Junior Developer", level: 1, skills: ["HTML", "CSS", "JavaScript"], duration: "0-1 years" },
    { stage: "Frontend Developer", level: 2, skills: ["React", "CSS", "JavaScript", "Git"], duration: "1-2 years" },
    { stage: "Mid Frontend Developer", level: 3, skills: ["React", "TypeScript", "Testing", "Performance"], duration: "2-4 years" },
    { stage: "Senior Frontend Developer", level: 4, skills: ["React", "Next.js", "TypeScript", "Architecture", "Mentoring"], duration: "4-6 years" },
    { stage: "Staff Engineer / Architect", level: 5, skills: ["System Design", "Leadership", "Cross-team Collaboration"], duration: "6+ years" }
  ],
  "Data Scientist": [
    { stage: "Data Analyst", level: 1, skills: ["SQL", "Excel", "Data Visualization"], duration: "0-1 years" },
    { stage: "Junior Data Scientist", level: 2, skills: ["Python", "Statistics", "SQL", "Data Analysis"], duration: "1-2 years" },
    { stage: "Data Scientist", level: 3, skills: ["Machine Learning", "Python", "Deep Learning", "Feature Engineering"], duration: "2-4 years" },
    { stage: "Senior Data Scientist", level: 4, skills: ["TensorFlow", "MLOps", "Research", "Model Deployment"], duration: "4-6 years" },
    { stage: "Lead / Principal Data Scientist", level: 5, skills: ["Strategy", "Team Leadership", "Innovation"], duration: "6+ years" }
  ],
  "Full-Stack Developer": [
    { stage: "Beginner", level: 1, skills: ["HTML", "CSS", "JavaScript"], duration: "0-1 years" },
    { stage: "Junior Developer", level: 2, skills: ["React", "Node.js", "SQL"], duration: "1-2 years" },
    { stage: "Mid Full-Stack Developer", level: 3, skills: ["React", "Node.js", "MongoDB", "Express", "APIs"], duration: "2-3 years" },
    { stage: "Senior Full-Stack Developer", level: 4, skills: ["TypeScript", "Docker", "System Design", "Testing"], duration: "3-5 years" },
    { stage: "Tech Lead / Architect", level: 5, skills: ["Architecture", "Leadership", "DevOps", "Mentoring"], duration: "5+ years" }
  ],
  "Cloud Architect": [
    { stage: "IT Support / Sysadmin", level: 1, skills: ["Linux", "Networking", "Basic Scripting"], duration: "0-1 years" },
    { stage: "Cloud Engineer", level: 2, skills: ["AWS", "Docker", "CI/CD"], duration: "1-3 years" },
    { stage: "Senior Cloud Engineer", level: 3, skills: ["Kubernetes", "Terraform", "Security"], duration: "3-5 years" },
    { stage: "Cloud Architect", level: 4, skills: ["Multi-cloud", "Cost Optimization", "Compliance"], duration: "5-7 years" },
    { stage: "Principal Architect", level: 5, skills: ["Strategy", "Enterprise Architecture", "Innovation"], duration: "7+ years" }
  ]
};

const marketTrends = [
  { skill: "AI/Machine Learning", demand: 95, growth: "+45%", category: "Hot" },
  { skill: "Cloud Computing (AWS)", demand: 90, growth: "+32%", category: "Hot" },
  { skill: "React / Next.js", demand: 88, growth: "+20%", category: "High" },
  { skill: "TypeScript", demand: 85, growth: "+38%", category: "Hot" },
  { skill: "Docker / Kubernetes", demand: 82, growth: "+28%", category: "High" },
  { skill: "Python", demand: 92, growth: "+25%", category: "High" },
  { skill: "Cybersecurity", demand: 87, growth: "+40%", category: "Hot" },
  { skill: "Data Engineering", demand: 80, growth: "+30%", category: "High" },
  { skill: "DevOps / CI/CD", demand: 78, growth: "+22%", category: "Medium" },
  { skill: "Blockchain", demand: 45, growth: "-5%", category: "Low" }
];

module.exports = { users, jobRoles, courses, careerPaths, marketTrends };
