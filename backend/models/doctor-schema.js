const mongoose = require('mongoose');

const doctorSchema = mongoose.Schema({
  fullname: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  job: { type: String, required: true },
  degree: { type: String, required: true },
  speciality: { type: String, required: true },
  opd: {
    type: String,
  },
  description: { type: String, required: true, trim: true },
  area: { type: String, required: true, trim: true },
  qualification: { type: String, required: true },
  experience: { type: String, required: true },
  place: { type: String, required: true },
  language: { type: String },
  image: { type: String },
});

const Doctor = mongoose.model('doctors', doctorSchema);

module.exports = Doctor;
