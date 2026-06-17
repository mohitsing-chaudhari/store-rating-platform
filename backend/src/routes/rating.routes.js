const express = require('express');
const { submitRating, updateRating } = require('../controllers/rating.controller');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authenticate);

router.post('/', submitRating);
router.put('/:id', updateRating);

module.exports = router;
