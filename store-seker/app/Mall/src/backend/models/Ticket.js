const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    eventId: { type: String, required: true },
    eventTitle: { type: String, required: true },
    mallId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mall' },
    seatNumber: String,
    price: Number,
    purchaseDate: { type: Date, default: Date.now },
    status: { type: String, enum: ['Active', 'Used', 'Cancelled'], default: 'Active' },
    qrCode: String // Could be a generation string
});

module.exports = mongoose.model('Ticket', ticketSchema);
