const Poll = require('../models/Poll');
const log = require('../utils/logger');

// POST /api/polls
const createPoll = async (req, res) => {
  try {
    const { title, description, options } = req.body;

    if (!title || !options || options.length < 2) {
      return res
        .status(400)
        .json({ error: 'Title and at least 2 options are required' });
    }

    const poll = await Poll.create({
      title,
      description: description || '',
      options: options.map((opt) =>
        typeof opt === 'string'
          ? { label: opt }
          : { label: opt.label, image: opt.image, subtitle: opt.subtitle }
      ),
      createdBy: req.user?._id || null,
    });

    res.status(201).json(poll);
  } catch (err) {
    log.error('Poll creation error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/polls
const getPolls = async (req, res) => {
  try {
    const polls = await Poll.find()
      .sort({ createdAt: -1 })
      .populate('createdBy', 'displayName avatar');
    res.json(polls);
  } catch (err) {
    log.error('Poll fetch error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /api/polls/:id
const getPoll = async (req, res) => {
  try {
    const poll = await Poll.findById(req.params.id).populate(
      'createdBy',
      'displayName avatar'
    );
    if (!poll) return res.status(404).json({ error: 'Poll not found' });
    res.json(poll);
  } catch (err) {
    log.error('Poll fetch error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createPoll, getPolls, getPoll };
