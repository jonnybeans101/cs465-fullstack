
const fs = require('fs');
const path = require('path');

const { mongoose, connectDB } = require('./db');
const Trip = mongoose.model('trips');

const seedDB = async () => {
    try {
        await connectDB();

        const filePath = path.join(
            __dirname,
            '../../data/trips.json'
        );

        const trips = JSON.parse(
            fs.readFileSync(filePath, 'utf8')
        );

        await Trip.deleteMany({});
        await Trip.insertMany(trips);

        console.log(`Successfully seeded ${trips.length} trips.`);
    } catch (err) {
        console.error('Database seeding failed:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seedDB();
