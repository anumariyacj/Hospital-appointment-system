const mongoose = require('mongoose');

const docappoSchema = mongoose.Schema({
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'service',
    required: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    // required: true,
  },
  date: { type: String, required: true },
  time: { type: String, required: true },
  tokenNo: { type: Number, required: true },
  // status: { type: String, default: 'pending' },
});

const Serappo = mongoose.model('serappoinments', docappoSchema);

module.exports = Serappo;
