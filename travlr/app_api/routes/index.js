const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// Retrieve all trips
router
    .route('/trips')
    .get(tripsController.tripsList);

// Retrieve a specific trip
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;