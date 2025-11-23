const mongoose = require('mongoose');

const patientSchema = mongoose.Schema({
  fullname: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phonenumber: { type: String, trim: true },
  dateofbirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  address: {
    housename: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
  },
  docappointments: [
    { type: mongoose.Schema.Types.ObjectId, ref: 'docappoinments' },
  ],
  serappointments: [
    { type: mongoose.Schema.Types.ObjectId, ref: 'serappoinments' },
  ],
});

const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;
