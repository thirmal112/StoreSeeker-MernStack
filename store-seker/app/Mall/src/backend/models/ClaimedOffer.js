const mongoose = require('mongoose');

const claimedOfferSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    offerId: { type: Number, required: true },
    store: String,
    discount: String,
    description: String,
    code: String,
    color: String,
    claimedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date }
});

const ClaimedOffer = mongoose.model('ClaimedOffer', claimedOfferSchema);
module.exports = ClaimedOffer;
