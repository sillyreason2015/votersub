const Vote = require('../models/Vote');
const Poll = require('../models/Poll');
const log = require('../utils/logger');

// POST /api/votes
const castVote = async (req, res) => {
  try {
    const { pollId, optionId } = req.body;

    if (!pollId || !optionId) {
      return res.status(400).json({ error: 'pollId and optionId are required' });
    }

    const poll = await Poll.findById(pollId);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });

    const option = poll.options.id(optionId);
    if (!option) return res.status(404).json({ error: 'Option not found' });

    // Check if user already voted on this poll
    const existing = await Vote.findOne({
      userId: req.user._id,
      pollId,
    });

    if (existing) {
      return res
        .status(409)
        .json({ error: 'You have already voted on this poll' });
    }

    await Vote.create({
      userId: req.user._id,
      pollId,
      optionId,
    });

    // Increment vote count on the option
    option.voteCount += 1;
    await poll.save();

    res.status(201).json({ message: 'Vote recorded', poll });
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ error: 'You have already voted on this poll' });
    }
    log.error('Vote cast error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/votes/:pollId
const getResults = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.pollId);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });

    const totalVotes = poll.options.reduce(
      (sum, opt) => sum + opt.voteCount,
      0
    );

    const results = poll.options.map((opt) => ({
      id: opt._id,
      label: opt.label,
      image: opt.image,
      subtitle: opt.subtitle,
      voteCount: opt.voteCount,
      percentage: totalVotes > 0
        ? Math.round((opt.voteCount / totalVotes) * 100)
        : 0,
    }));

    res.json({ pollId: poll._id, title: poll.title, totalVotes, results });
  } catch (err) {
    log.error('Vote results error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { castVote, getResults };
