const mongoose = require('mongoose');

const realEstateSchema = new mongoose.Schema({
   //  name: String,
   //  email: String,
   //  age: Number
  title: {
    type: String,
    required: true,
  },
  date: Date,

  imageUrl: {
    type: String
  },

  address
: {
    type: String
  },

  description: {
    type: String
  },
    room: {
      type: Number
    }
},{timestamps: true});

const realEstate = mongoose.model('realEstate', realEstateSchema);

module.exports = realEstate;