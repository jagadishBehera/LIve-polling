const express = require('express');
const {
  createUser,
  getUser,
  getUsers
} = require('../controllers/userController');

const router = express.Router();

router.post('/', createUser);
router.get('/:sessionId', getUser);
router.get('/', getUsers);

module.exports = router;