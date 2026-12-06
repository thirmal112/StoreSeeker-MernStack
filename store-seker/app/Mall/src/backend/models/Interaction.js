const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  userId: { type: String },
  type: { type: String, enum: ['view', 'click', 'wishlist', 'cart', 'purchase', 'feedback', 'view_mall'], required: true },
  targetType: { type: String, enum: ['mall', 'store', 'item'], required: true },
  targetId: { type: String },
  storeName: { type: String },
  category: { type: String },
  metadata: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

const Interaction = mongoose.model('Interaction', interactionSchema);
module.exports = Interaction;
