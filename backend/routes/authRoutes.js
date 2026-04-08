const express = require('express');
const router = express.Router();
const { users } = require('../data/mockData');

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const exists = users.find(u => u.email === email);
  if (exists) return res.status(400).json({ error: "Email already registered" });

  const newUser = {
    id: "u" + (users.length + 1),
    name, email, password,
    role: role || "Employee",
    skills: [], experience: "", goals: "",
    performanceScore: 0, completedCourses: 0, projectsCompleted: 0,
    joinedDate: new Date().toISOString().split('T')[0]
  };
  users.push(newUser);
  const { password: _, ...userSafe } = newUser;
  res.json({ message: "Registration successful", user: userSafe, token: "jwt-token-" + newUser.id });
});

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const { password: _, ...userSafe } = user;
  res.json({ message: "Login successful", user: userSafe, token: "jwt-token-" + user.id });
});

module.exports = router;
