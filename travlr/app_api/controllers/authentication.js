
const passport = require('passport');
const User = require('../models/user');

// Register a new user
const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        const user = new User({
            name: req.body.name,
            email: req.body.email
        });

        user.setPassword(req.body.password);

        await user.save();

        const token = user.generateJWT();

        return res.status(200).json({ token });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Authenticate an existing user
const login = (req, res, next) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    passport.authenticate('local', { session: false },
        (err, user, info) => {

            if (err) {
                return res.status(500).json({
                    message: 'Authentication error'
                });
            }

            if (user) {
                const token = user.generateJWT();

                return res.status(200).json({ token });
            }

            return res.status(401).json({
                message: 'Invalid email or password'
            });

        })(req, res, next);
};

module.exports = {
    register,
    login
};