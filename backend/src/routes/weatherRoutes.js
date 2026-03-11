const express = require('express');
const weatherController = require('../controllers/weatherController');

const router = express.Router();

// Routes
router.get('/current', weatherController.getWeather);

module.exports = router;
