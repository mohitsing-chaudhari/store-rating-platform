const express = require('express');
const { getStores } = require('../controllers/store.controller');
const { authenticate } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', authenticate, getStores);

module.exports = router;
