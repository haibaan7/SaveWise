const express = require('express');
const Saving = require('../models/Saving');
const router = express.Router();

// Get saving method for a user
router.get('/user/:userId', async (req, res) => {
  const saving = await Saving.findOne({ user: req.params.userId });
  res.json(saving);
});

// Create or update saving method
router.post('/', async (req, res) => {
  let saving = await Saving.findOne({ user: req.body.user });
  if (saving) {
    saving.method = req.body.method;
    saving.value = req.body.value;
    await saving.save();
    res.json(saving);
  } else {
    saving = new Saving(req.body);
    await saving.save();
    res.status(201).json(saving);
  }
});

module.exports = router;
