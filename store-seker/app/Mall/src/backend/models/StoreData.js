// backend/models/StoreData.js
const mongoose = require('mongoose');
const storeDataSchema = new mongoose.Schema({
  _id: String,
  name: String,
  location: String,
  image: String,
  rating: Number,
  reviews: Number,
  description: String,
  stalls: [{
    _id: String,
    name: String,
    category: String,
    floor: String,
    section: String,
    image: String,
    directions: String,
    contact: String,
    hours: String,
    isOpen: Boolean,
    rating: Number,
    reviews: Number,
    items: [{
      name: String,
      cost: String,
      description: String,
      icon: String,
      image: String
    }]
  }]
});
const StoreData = mongoose.model('StoreData', storeDataSchema, 'abcs');
module.exports = StoreData;
