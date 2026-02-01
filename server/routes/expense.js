const express = require('express');
const Expense = require('../models/Expense');
const router = express.Router();

// Get all expenses for a user
router.get('/user/:userId', async (req, res) => {
  const expenses = await Expense.find({ user: req.params.userId });
  res.json(expenses);
});

// Create expense
router.post('/', async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.status(201).json(expense);
});

// Update expense
router.put('/:id', async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(expense);
});

// Delete expense
router.delete('/:id', async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

module.exports = router;
