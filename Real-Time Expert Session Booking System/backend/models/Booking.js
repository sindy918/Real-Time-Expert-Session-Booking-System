const { experts, bookings } = require('../mockData');

class BookingMock {
    constructor(data) {
        this.data = { ...data, _id: Math.random().toString(36).substr(2, 9), createdAt: new Date().toISOString() };
    }

    async save() {
        // Check for double booking
        const existing = bookings.find(b => 
            b.expertId === this.data.expertId && 
            b.date === this.data.date && 
            b.timeSlot === this.data.timeSlot
        );
        if (existing) {
            const error = new Error('Duplicate key');
            error.code = 11000;
            throw error;
        }
        bookings.push(this.data);
        return this.data;
    }

    static find(query = {}) {
        let filtered = [...bookings];
        if (query.email) {
            filtered = filtered.filter(b => b.email === query.email.toLowerCase().trim());
        }
        if (query.expertId) {
            filtered = filtered.filter(b => b.expertId === query.expertId);
        }

        const chain = {
            populate: () => {
                filtered = filtered.map(b => ({
                    ...b,
                    expertId: experts.find(e => e._id === b.expertId)
                }));
                return chain;
            },
            sort: () => chain,
            then: (resolve) => resolve(filtered),
            catch: (reject) => {}
        };

        return chain;
    }

    static findByIdAndUpdate(id, update, options) {
        const index = bookings.findIndex(b => b._id === id);
        if (index === -1) return Promise.resolve(null);
        bookings[index] = { ...bookings[index], ...update };
        return Promise.resolve(bookings[index]);
    }
}

module.exports = BookingMock;
