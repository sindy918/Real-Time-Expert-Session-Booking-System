const Expert = require('../models/Expert');
const Booking = require('../models/Booking');

// GET /experts (with pagination + filter + search)
exports.getExperts = async (req, res) => {
    try {
        const { page = 1, limit = 5, category, search } = req.query;
        const query = {};

        if (category) {
            query.category = category;
        }

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        const experts = await Expert.find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });

        const count = await Expert.countDocuments(query);

        res.json({
            experts,
            totalPages: Math.ceil(count / limit),
            currentPage: Number(page),
            totalExperts: count
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /experts/:id
exports.getExpertById = async (req, res) => {
    try {
        const expert = await Expert.findById(req.params.id);
        if (!expert) return res.status(404).json({ message: 'Expert not found' });

        // Also fetch bookings for this expert to show available slots
        const bookings = await Booking.find({ expertId: req.params.id });
        
        // We only need the date and timeSlot to disable them on frontend
        const bookedSlots = bookings.map(b => ({
            date: b.date,
            timeSlot: b.timeSlot
        }));

        res.json({ expert, bookedSlots });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
