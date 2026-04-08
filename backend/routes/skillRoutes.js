const express = require('express');
const router = express.Router();
const { users, jobRoles } = require('../data/mockData');
const { findMissingSkills, findMatchingSkills, calculateSkillMatch, calculateReadinessScore } = require('../ai/engine');

// GET /api/skills/gap?userId=u1&targetRole=Senior Frontend Developer
router.get('/gap', (req, res) => {
  const userId = req.query.userId || "u1";
  const targetRole = req.query.targetRole || "Senior Frontend Developer";

  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const job = jobRoles.find(j => j.title === targetRole);
  if (!job) return res.status(404).json({ error: "Job role not found" });

  const missingSkills = findMissingSkills(user.skills, job.requiredSkills);
  const matchedSkills = findMatchingSkills(user.skills, job.requiredSkills);
  const matchPercent = calculateSkillMatch(user.skills, job.requiredSkills);
  const readinessScore = calculateReadinessScore(user, targetRole);

  res.json({
    targetRole,
    matchPercent,
    readinessScore,
    matchedSkills,
    missingSkills,
    totalRequired: job.requiredSkills.length,
    userSkillCount: user.skills.length
  });
});

// GET /api/skills/roles - Get all available target roles
router.get('/roles', (req, res) => {
  res.json(jobRoles.map(j => ({ id: j.id, title: j.title, level: j.level, department: j.department })));
});

module.exports = router;
