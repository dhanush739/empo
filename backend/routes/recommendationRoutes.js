const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');
const { generateFullAnalysis } = require('../ai/engine');

// GET /api/recommendations?userId=u1&targetRole=Senior Frontend Developer
router.get('/', (req, res) => {
  const userId = req.query.userId || "u1";
  const targetRole = req.query.targetRole || "Senior Frontend Developer";
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  const analysis = generateFullAnalysis(user, targetRole);
  if (!analysis) return res.status(404).json({ error: "Target role not found" });
  res.json(analysis);
});

module.exports = router;
