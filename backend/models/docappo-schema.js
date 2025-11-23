const mongoose = require('mongoose');

const docappoSchema = mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'doctors',
    required: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
  },
  patientName: {
    type: String,
    required: true,
  },
  date: { type: String, required: true },
  time: { type: String, required: true },
  tokenNo: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'completed'],
    default: 'pending',
  },
});

const Docappo = mongoose.model('docappoinments', docappoSchema);

module.exports = Docappo;
