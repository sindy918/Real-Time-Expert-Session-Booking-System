const connectDB = async () => {
    console.log('--- RUNNING IN MOCK MODE (No Database Connection) ---');
    console.log('Experts will be loaded from memory. Bookings will be temporary.');
};

module.exports = connectDB;
