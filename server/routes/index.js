const express = require('express');
const pollRoutes = require('./pollRoutes');
const userRoutes = require('./userRoutes');

const router = express.Router();

router.use('/polls', pollRoutes);
router.use('/users', userRoutes);

module.exports = router;