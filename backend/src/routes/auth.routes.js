const express = require('express');
const { register, login, changePassword } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { userRegistrationValidationRules, validate } = require('../validations/user.validation');

const router = express.Router();

router.post('/register', userRegistrationValidationRules, validate, register);
router.post('/login', login);
router.put('/change-password', authenticate, changePassword);

module.exports = router;
