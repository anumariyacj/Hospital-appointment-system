const express = require('express');
const Patient = require('../models/patient-schema');
const router = express.Router();
const checkToken = require('../middleware/check-token');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.get(
  '/user',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const dbResponse = await Patient.find();
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post('/user/login', async (req, res) => {
  console.log('[LOGIN] Hit login route');
  try {
    const { email, password } = req.body;
    const Patients = await Patient.findOne({ email: email });
    console.log('[LOGIN] Found user:', Patients);

    if (!Patients) {
      return res.status(400).json({ message: 'email or password incorrect' });
    }
    const isMatching = await bcrypt.compare(password, Patients.password);

    if (!isMatching) {
      return res.status(400).json({ message: 'email or password incorrect' });
    }

    const token = jwt.sign(
      { id: Patients._id, email: Patients.email, role: 'user' },
      process.env.SECRET_KEY,
      { expiresIn: '7d' }
    );

    const userData = {
      _id: Patients._id,
      fullname: Patients.fullname,
      email: Patients.email,
    };
    return res
      .status(200)
      .json({ message: 'you are logged in ', token, user: userData });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.get(
  '/user/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Patient.findById(id);
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post(
  '/user',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      console.log('working');
      const { body } = req;
      const dbResponse = await Patient.create(body);
      return res.status(201).json({ message: 'Patient added successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.delete(
  '/user/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Patient.findByIdAndDelete(id);
      return res.status(200).json({ message: 'Patient deleted successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.patch(
  '/user/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { body } = req;
      const dbResponse = await Patient.findByIdAndUpdate(id, body);
      return res.status(200).json({ message: 'Patient updated successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post('/user/register', async (req, res) => {
  try {
    const { email, password, confirmpassword } = req.body;
    const Users = await Patient.findOne({ email: email });
    if (Users) {
      return res.status(400).json({ message: 'User already exist' });
    }
    if (password !== confirmpassword) {
      return res.status(400).json({ message: 'password doesnot match' });
    }

    const hashedPassword = await bcrypt.hash(password, 2);
    const newUser = await Patient.create({
      ...req.body,
      password: hashedPassword,
    });

    return res.status(201).json({ message: 'User register successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/change-password', checkToken(['user']), async (req, res) => {
  const { email, currentPassword, newPassword } = req.body;

  if (!email || !currentPassword || !newPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const user = await Patient.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedNewPassword;

    await user.save();

    return res.status(200).json({ message: 'Password changed successfully' });
  } catch (err) {
    console.error('[CHANGE PASSWORD ERROR]', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.post('/user/forgot-password', async (req, res) => {
  console.log('[FORGOT PASSWORD HIT]', req.body);

  try {
    const { email, newPassword, confirmNewPassword } = req.body;

    if (!email || !newPassword || !confirmNewPassword) {
      console.log('[FORGOT PASSWORD ERROR] Missing fields');
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (newPassword !== confirmNewPassword) {
      console.log('[FORGOT PASSWORD ERROR] Passwords do not match');
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const user = await Patient.findOne({ email: email });
    if (!user) {
      console.log('[FORGOT PASSWORD ERROR] User not found:', email);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('[FORGOT PASSWORD] User found:', user.email);

    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(newPassword, 10);
      console.log('[FORGOT PASSWORD] Password hashed');
    } catch (hashErr) {
      console.error('[FORGOT PASSWORD ERROR] Hashing failed:', hashErr);
      return res.status(500).json({ message: 'Error hashing password' });
    }

    user.password = hashedPassword;

    try {
      await user.save();
      console.log('[FORGOT PASSWORD] Password updated successfully');
    } catch (saveErr) {
      console.error('[FORGOT PASSWORD ERROR] Saving failed:', saveErr);
      return res.status(500).json({ message: 'Error saving new password' });
    }

    return res.status(200).json({ message: 'Password reset successfully' });
  } catch (err) {
    console.error('[FORGOT PASSWORD ERROR]', err);
    return res
      .status(500)
      .json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
