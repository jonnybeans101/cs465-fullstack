const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// GET: /api/trips
// Retrieve all trips
const tripsList = async (req, res) => {
    try {
        const trips = await Model.find({}).exec();
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

// GET: /api/trips/:tripCode
// Retrieve a specific trip by code
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Model.find({
            code: req.params.tripCode
        }).exec();

        if (trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};