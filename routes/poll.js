const express = require('express');
const router = express.Router();
const Poll = require('../models/Poll');

// Home / Poll list
router.get('/', async (req, res) => {
  const polls = await Poll.find().sort({ createdAt: -1 });
  res.render('home', { polls });
});

// Create Poll page
router.get('/new', (req, res) => {
  res.render('createPoll');
});

// Show Poll Detail page
router.get('/:id', async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) {
      return res.status(404).send('Poll not found');
    }
    res.render('pollDetail', { poll });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});


// POST route to create poll
router.post('/', async (req, res) => {
  const { question, options } = req.body;
  const poll = await Poll.create({
    question,
    options: options.map(opt => ({ text: opt, votes: 0 })),
    createdAt: new Date()
  });
  res.redirect('/');
});


// POST /polls/:id/vote
router.post('/:id/vote', async (req, res) => {
  const pollId = req.params.id;
  const optionIndex = parseInt(req.body.optionIndex);

  try {
    const poll = await Poll.findById(pollId);
    if (!poll) {
      return res.status(404).send("Poll not found");
    }

    // Increment votes
    if (poll.options[optionIndex]) {
      poll.options[optionIndex].votes += 1;
      await poll.save();
      res.redirect(`/polls/${pollId}`);
    } else {
      res.status(400).send("Invalid option");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error voting");
  }
});





module.exports = router;
