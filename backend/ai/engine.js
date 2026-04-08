// ==========================================
// AI ENGINE - Skill Matching & Recommendations
// ==========================================

const { courses, careerPaths, marketTrends, jobRoles } = require('../data/mockData');

/**
 * Calculate skill match percentage between user skills and required skills
 */
function calculateSkillMatch(userSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) return 0;
  const normalizedUser = userSkills.map(s => s.toLowerCase());
  const normalizedRequired = requiredSkills.map(s => s.toLowerCase());
  const matched = normalizedRequired.filter(s => normalizedUser.includes(s));
  return Math.round((matched.length / normalizedRequired.length) * 100);
}

/**
 * Find missing skills for a target role
 */
function findMissingSkills(userSkills, requiredSkills) {
  const normalizedUser = userSkills.map(s => s.toLowerCase());
  return requiredSkills.filter(s => !normalizedUser.includes(s.toLowerCase()));
}

/**
 * Find matching skills
 */
function findMatchingSkills(userSkills, requiredSkills) {
  const normalizedUser = userSkills.map(s => s.toLowerCase());
  return requiredSkills.filter(s => normalizedUser.includes(s.toLowerCase()));
}

/**
 * Get personalized course recommendations based on missing skills
 */
function getRecommendedCourses(missingSkills) {
  const normalizedMissing = missingSkills.map(s => s.toLowerCase());
  const scored = courses.map(course => {
    const relevantSkills = course.skillsCovered.filter(s =>
      normalizedMissing.includes(s.toLowerCase())
    );
    return { ...course, relevanceScore: relevantSkills.length, relevantSkills };
  });
  return scored.filter(c => c.relevanceScore > 0).sort((a, b) => b.relevanceScore - a.relevanceScore);
}

/**
 * Get career path for a target role
 */
function getCareerPath(targetRole) {
  const path = careerPaths[targetRole];
  if (path) return path;
  // Return the first available path as default
  const keys = Object.keys(careerPaths);
  return careerPaths[keys[0]] || [];
}

/**
 * Determine current level in career path based on user skills
 */
function getCurrentLevel(userSkills, targetRole) {
  const path = getCareerPath(targetRole);
  const normalizedUser = userSkills.map(s => s.toLowerCase());
  let currentLevel = 1;
  for (const stage of path) {
    const stageSkills = stage.skills.map(s => s.toLowerCase());
    const matched = stageSkills.filter(s => normalizedUser.includes(s));
    if (matched.length >= Math.ceil(stageSkills.length * 0.5)) {
      currentLevel = stage.level;
    }
  }
  return currentLevel;
}

/**
 * Calculate career readiness score (0-100)
 */
function calculateReadinessScore(user, targetRole) {
  const job = jobRoles.find(j => j.title === targetRole);
  if (!job) return 50;
  const skillMatch = calculateSkillMatch(user.skills, job.requiredSkills);
  const performanceWeight = (user.performanceScore || 50) * 0.3;
  const skillWeight = skillMatch * 0.5;
  const experienceWeight = Math.min(parseInt(user.experience) || 0, 5) * 4;
  return Math.min(Math.round(performanceWeight + skillWeight + experienceWeight), 100);
}

/**
 * Match jobs for a user - return sorted by relevance
 */
function matchJobs(userSkills) {
  return jobRoles.map(job => {
    const matchPercent = calculateSkillMatch(userSkills, job.requiredSkills);
    const matched = findMatchingSkills(userSkills, job.requiredSkills);
    const missing = findMissingSkills(userSkills, job.requiredSkills);
    return { ...job, matchPercent, matchedSkills: matched, missingSkills: missing };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

/**
 * Generate full analysis for a user targeting a role
 */
function generateFullAnalysis(user, targetRole) {
  const job = jobRoles.find(j => j.title === targetRole);
  if (!job) return null;

  const matchPercent = calculateSkillMatch(user.skills, job.requiredSkills);
  const missingSkills = findMissingSkills(user.skills, job.requiredSkills);
  const matchedSkills = findMatchingSkills(user.skills, job.requiredSkills);
  const recommendedCourses = getRecommendedCourses(missingSkills);
  const careerPath = getCareerPath(targetRole);
  const currentLevel = getCurrentLevel(user.skills, targetRole);
  const readinessScore = calculateReadinessScore(user, targetRole);

  return {
    user: { name: user.name, skills: user.skills, experience: user.experience, goals: user.goals },
    targetRole: job.title,
    matchPercent,
    readinessScore,
    matchedSkills,
    missingSkills,
    recommendedCourses: recommendedCourses.slice(0, 5),
    careerPath,
    currentLevel,
    marketTrends: marketTrends.filter(t =>
      missingSkills.some(s => t.skill.toLowerCase().includes(s.toLowerCase())) ||
      user.skills.some(s => t.skill.toLowerCase().includes(s.toLowerCase()))
    ).slice(0, 5)
  };
}

module.exports = {
  calculateSkillMatch,
  findMissingSkills,
  findMatchingSkills,
  getRecommendedCourses,
  getCareerPath,
  getCurrentLevel,
  calculateReadinessScore,
  matchJobs,
  generateFullAnalysis
};
