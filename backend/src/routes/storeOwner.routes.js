const express = require('express');
const { getDashboard, getRatings } = require('../controllers/storeOwner.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authenticate, authorize(['STORE_OWNER']));

router.get('/dashboard', getDashboard);
router.get('/ratings', getRatings);

module.exports = router;
