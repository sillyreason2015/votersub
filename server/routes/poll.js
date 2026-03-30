const router = require('express').Router();
const { createPoll, getPolls, getPoll } = require('../controllers/pollController');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.post('/', isAuthenticated, createPoll);
router.get('/', getPolls);
router.get('/:id', getPoll);

module.exports = router;
