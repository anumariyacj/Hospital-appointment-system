const mongoose = require('mongoose');

const adminSchema = mongoose.Schema({
  fullname: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  image: { type: String },
});

const Admin = mongoose.model('admin', adminSchema);

module.exports = Admin;
