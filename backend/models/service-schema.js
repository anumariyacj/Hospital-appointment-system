const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, trim: true },
  image: { type: String },
  keyfeatures: { type: String },
  benefits: { type: String },
  opd: {
    type: String,
  },
});

const Service = mongoose.model('service', serviceSchema);

module.exports = Service;
