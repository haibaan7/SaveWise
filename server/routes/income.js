const express = require('express');
const Income = require('../models/Income');
const router = express.Router();

// Get all incomes for a user
router.get('/user/:userId', async (req, res) => {
  const incomes = await Income.find({ user: req.params.userId });
  res.json(incomes);
});

// Create income
router.post('/', async (req, res) => {
  const income = new Income(req.body);
  await income.save();
  res.status(201).json(income);
});

// Update income
router.put('/:id', async (req, res) => {
  const income = await Income.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(income);
});

// Delete income
router.delete('/:id', async (req, res) => {
  await Income.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = router;
