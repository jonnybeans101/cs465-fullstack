
const mongoose = require('mongoose');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
    console.log('Mongoose connection error: ' + err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

const connectDB = async () => {
    await mongoose.connect(dbURI);
};

const gracefulShutdown = async (msg) => {
    await mongoose.connection.close();
    console.log('Mongoose disconnected through ' + msg);
};

process.once('SIGINT', async () => {
    await gracefulShutdown('app termination');
    process.exit(0);
});

process.once('SIGTERM', async () => {
    await gracefulShutdown('app shutdown');
    process.exit(0);
});

// Register the trip schema
require('./travlr');

module.exports = { mongoose, connectDB };
