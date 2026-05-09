const Booking = require('../models/Booking');

// POST /bookings
exports.createBooking = async (req, res) => {
    try {
        const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

        // Basic validation
        if (!expertId || !name || !email || !phone || !date || !timeSlot) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const newBooking = new Booking({
            expertId, name, email: normalizedEmail, phone, date, timeSlot, notes,
            status: 'Pending'
        });

        const savedBooking = await newBooking.save();

        // Emit Socket event for real-time update
        const io = req.app.get('socketio');
        io.emit('slotBooked', { expertId, date, timeSlot });

        res.status(201).json(savedBooking);
    } catch (error) {
        // Handle MongoDB unique index error (Double booking)
        if (error.code === 11000) {
            return res.status(400).json({ message: 'This slot has already been booked.' });
        }
        res.status(500).json({ message: error.message });
    }
};

// PATCH /bookings/:id/status
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await Booking.findByIdAndUpdate(
            req.params.id, 
            { status }, 
            { new: true }
        );
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /bookings?email=
exports.getBookingsByEmail = async (req, res) => {
    try {
        const { email } = req.query;
        if (!email) return res.status(400).json({ message: 'Email is required' });

        const normalizedEmail = email.toLowerCase().trim();
        const bookings = await Booking.find({ email: normalizedEmail })
            .populate('expertId', 'name category')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
