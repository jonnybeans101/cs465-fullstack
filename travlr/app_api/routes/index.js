
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Middleware to authenticate JWT tokens
function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header required'
        });
    }

    const parts = authHeader.split(' ');

    if (parts.length !== 2 ||
        parts[0].toLowerCase() !== 'bearer' ||
        !parts[1]) {
        return res.status(401).json({
            message: 'Invalid authorization header'
        });
    }

    const token = parts[1];

    try {
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        req.auth = verified;
        next();

    } catch (err) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
}

// List and add trips
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// Find, update, and delete trips
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

// User registration endpoint
router
    .route('/register')
    .post(authController.register);

// User login endpoint
router
    .route('/login')
    .post(authController.login);

module.exports = router;
Get-Process -Id 22208