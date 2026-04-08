const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');

// GET /api/user/profile?userId=u1
router.get('/profile', (req, res) => {
  const userId = req.query.userId || "u1";
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  const { password, ...userSafe } = user;
  res.json(userSafe);
});

// POST /api/user/profile - Update profile
router.post('/profile', (req, res) => {
  const { userId, skills, experience, goals } = req.body;
  const user = users.find(u => u.id === (userId || "u1"));
  if (!user) return res.status(404).json({ error: "User not found" });
  if (skills) user.skills = skills;
  if (experience) user.experience = experience;
  if (goals) user.goals = goals;
  const { password, ...userSafe } = user;
  res.json({ message: "Profile updated", user: userSafe });
});

module.exports = router;
