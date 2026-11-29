const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res, next) => {
    try {
        const response = await fetch(tripsEndpoint, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });

    } catch (err) {
        console.error('Error retrieving trips:', err);
        next(err);
    }
};

module.exports = {
    travel
};