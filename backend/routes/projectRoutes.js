const express = require('express');
const router = express.Router();
// const Project = require('../models/Project');

// Mock Data
let projects = [
  { id: 1, title: 'Global UI System Revamp', dept: 'Engineering', duration: '3 months', skills: ['React', 'CSS'], match: 92 },
  { id: 2, title: 'Customer Portal Backend', dept: 'Engineering', duration: '6 months', skills: ['Node.js', 'MongoDB'], match: 85 }
];

// GET all projects
router.get('/', (req, res) => {
  // In a real app: const projects = await Project.find();
  res.json(projects);
});

// POST a new project (Manager only)
router.post('/', (req, res) => {
  const newProject = {
    id: projects.length + 1,
    ...req.body
  };
  // In a real app: const project = new Project(req.body); await project.save();
  projects.push(newProject);
  res.status(201).json(newProject);
});

module.exports = router;
