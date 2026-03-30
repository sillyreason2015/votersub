const router = require('express').Router();
const { castVote, getResults } = require('../controllers/voteController');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.post('/', isAuthenticated, castVote);
router.get('/:pollId', getResults);

module.exports = router;
