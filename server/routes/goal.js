const express = require('express');
const Goal = require('../models/Goal');
const router = express.Router();

// Get all goals for a user
router.get('/user/:userId', async (req, res) => {
  const goals = await Goal.find({ user: req.params.userId });
  res.json(goals);
});

// Create goal
router.post('/', async (req, res) => {
  const goal = new Goal(req.body);
  await goal.save();
  res.status(201).json(goal);
});

// Update goal
router.put('/:id', async (req, res) => {
  const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(goal);
});

// Delete goal
router.delete('/:id', async (req, res) => {
  await Goal.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = router;
