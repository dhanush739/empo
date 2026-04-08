const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');
const { getCareerPath, getCurrentLevel } = require('../ai/engine');

// GET /api/career/path?targetRole=Senior Frontend Developer&userId=u1
router.get('/path', (req, res) => {
  const targetRole = req.query.targetRole || "Senior Frontend Developer";
  const userId = req.query.userId || "u1";
  const user = users.find(u => u.id === userId);
  const path = getCareerPath(targetRole);
  const currentLevel = user ? getCurrentLevel(user.skills, targetRole) : 1;
  res.json({ targetRole, currentLevel, path });
});

module.exports = router;
