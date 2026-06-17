const express = require('express');
const { createUser, createStore, getDashboardStats, getUsers, getStores, getUserDetails } = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const { userCreationValidationRules, validate } = require('../validations/user.validation');
const { storeValidationRules } = require('../validations/store.validation');

const router = express.Router();

router.use(authenticate, authorize(['ADMIN']));

router.post('/users', userCreationValidationRules, validate, createUser);
router.post('/stores', storeValidationRules, validate, createStore);
router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.get('/stores', getStores);
router.get('/users/:id', getUserDetails);

module.exports = router;
