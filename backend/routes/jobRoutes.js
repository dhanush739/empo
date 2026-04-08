const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');
const { matchJobs } = require('../ai/engine');

// GET /api/jobs?userId=u1
router.get('/', (req, res) => {
  const userId = req.query.userId || "u1";
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  const jobs = matchJobs(user.skills);
  res.json(jobs);
});

module.exports = router;
