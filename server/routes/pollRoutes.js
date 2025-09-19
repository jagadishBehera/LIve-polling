const express = require('express');
const {
  createPoll,
  getActivePoll,
  submitResponse,
  getPollResults,
  endPoll
} = require('../controllers/pollController');

const router = express.Router();

router.post('/', createPoll);
router.get('/active', getActivePoll);
router.post('/response', submitResponse);
router.get('/:pollId/results', getPollResults);
router.put('/:pollId/end', endPoll);

module.exports = router;