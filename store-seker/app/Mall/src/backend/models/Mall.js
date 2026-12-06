const mongoose = require('mongoose');

const mallSchema = new mongoose.Schema({
  id: { type: String, required: false, unique: true },
  name: { type: String, required: true },
  location: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  stalls: [
    {
      id: { type: String, required: true },
      name: { type: String, required: true },
      category: { type: String },
      description: { type: String },
      image: { type: String },
      rating: { type: Number, min: 0, max: 5 },
      reviews: { type: Number, default: 0 },
      floor: { type: String },
      hours: { type: String },
      contact: { type: String },
      directions: { type: String },
      section: { type: String },
      isOpen: { type: Boolean, default: true },
      mapX: { type: Number },
      mapY: { type: Number },
      items: [
        {
          id: { type: String },
          name: { type: String, required: true },
          cost: { type: String },
          price: { type: Number },
          description: { type: String },
          image: { type: String },
          icon: { type: String },
          category: { type: String },
          inStock: { type: Boolean, default: true },
          rating: { type: Number, min: 0, max: 5 }
        }
      ]
    }
  ],
  amenities: [String],
  crowdDensity: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
  events: [{
    id: String,
    title: String,
    date: Date,
    description: String,
    image: String,
    ticketPrice: Number
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Mall = mongoose.model('Mall', mallSchema);

module.exports = Mall;
