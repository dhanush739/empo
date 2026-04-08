const express = require('express');
const router = express.Router();
const { users, jobRoles, marketTrends } = require('../data/mockData');
const { calculateSkillMatch } = require('../ai/engine');

// GET /api/admin/users
router.get('/users', (req, res) => {
  const safeUsers = users
    .filter(u => u.role === 'Employee')
    .map(({ password, ...rest }) => rest);
  res.json(safeUsers);
});

// GET /api/admin/analytics
router.get('/analytics', (req, res) => {
  const employees = users.filter(u => u.role === 'Employee');
  const allSkills = {};
  employees.forEach(emp => {
    emp.skills.forEach(skill => {
      allSkills[skill] = (allSkills[skill] || 0) + 1;
    });
  });

  const skillDistribution = Object.entries(allSkills)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count);

  const avgPerformance = Math.round(
    employees.reduce((sum, u) => sum + (u.performanceScore || 0), 0) / employees.length
  );

  res.json({
    totalEmployees: employees.length,
    totalJobRoles: jobRoles.length,
    avgPerformance,
    skillDistribution,
    marketTrends: marketTrends.slice(0, 6)
  });
});

// GET /api/admin/jobs
router.get('/jobs', (req, res) => {
  res.json(jobRoles);
});

module.exports = router;
