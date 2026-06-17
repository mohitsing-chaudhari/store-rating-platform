const express = require('express');
const { getProfile, updateProfile } = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { body } = require('express-validator');
const { validate } = require('../validations/user.validation');

const router = express.Router();

router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', [
  body('name').isLength({ min: 20, max: 60 }).withMessage('Name must be between 20 and 60 characters'),
  body('address').isLength({ max: 400 }).withMessage('Address cannot exceed 400 characters'),
], validate, updateProfile);

module.exports = router;
