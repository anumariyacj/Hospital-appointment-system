const express = require('express');
const Doctor = require('../models/doctor-schema');
const multer = require('multer');
const router = express.Router();
const uniqid = require('uniqid');
const jwt = require('jsonwebtoken');
const checkToken = require('../middleware/check-token');

router.get('/doctor', async (req, res) => {
  const { name, department } = req.query;
  let filter = {};

  if (name) filter.fullname = { $regex: name, $options: 'i' };
  if (department) filter.speciality = { $regex: department, $options: 'i' };

  try {
    const doctors = await Doctor.find(filter);
    res.json(doctors);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

const bcrypt = require('bcrypt');

router.post('/doctor/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const doctor = await Doctor.findOne({ email: email });

    if (!doctor) {
      return res.status(400).json({ message: 'Email or password incorrect' });
    }

    const dbPassword = doctor.password;

    let isMatch = false;

    if (dbPassword.startsWith('$2')) {
      isMatch = await bcrypt.compare(password, dbPassword);
    } else {
      isMatch = password === dbPassword;
    }

    if (!isMatch) {
      return res.status(400).json({ message: 'Email or password incorrect' });
    }

    const token = jwt.sign(
      { id: doctor._id, email: doctor.email, role: 'doctor' },
      process.env.SECRET_KEY,
      { expiresIn: '7d' }
    );

    const doctorData = {
      _id: doctor._id,
      fullname: doctor.fullname,
      email: doctor.email,
    };

    return res
      .status(200)
      .json({ message: 'You are logged in', token, doctor: doctorData });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.get('/doctor/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Doctor.findById(id);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/doctor', checkToken(['admin']), async (req, res) => {
  try {
    console.log('working');
    const { body } = req;
    const dbResponse = await Doctor.create(body);
    return res.status(201).json({ message: 'Doctor added successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.delete('/doctor/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Doctor.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Doctor deleted successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.patch('/doctor/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const dbResponse = await Doctor.findByIdAndUpdate(id, body);
    return res.status(200).json({ message: 'Doctor updated successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/image');
  },
  filename: (req, file, cb) => {
    const filename = file.originalname.replaceAll(' ', '-');
    cb(null, `${uniqid()}-${filename}`);
  },
});

const upload = multer({ storage: storage });

router.post('/img', upload.single('doctor'), (req, res) => {
  console.log(req.file);
  return res.status(201).json({
    message: 'image uploaded',
    url: `http://localhost:8000/image/${req.file.filename}`,
  });
});

router.post('/doctor/register', checkToken(['admin']), async (req, res) => {
  try {
    const { email, password, confirmpassword } = req.body;
    const Doctors = await Doctor.findOne({ email: email });
    if (Doctors) {
      return res.status(400).json({ message: 'User already exist' });
    }
    if (password !== confirmpassword) {
      return res.status(400).json({ message: 'password doesnot match' });
    }

    const hashedPassword = await bcrypt.hash(password, 2);
    const newUser = await Doctor.create({
      ...req.body,
      password: hashedPassword,
    });

    return res.status(201).json({ message: 'Doctor register successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/change-password', checkToken(['doctor']), async (req, res) => {
  const { email, currentPassword, newPassword } = req.body;

  if (!email || !currentPassword || !newPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const doctor = await Doctor.findOne({ email });

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    let isMatch = false;

    if (doctor.password === currentPassword) {
      isMatch = true;
    } else {
      isMatch = await bcrypt.compare(currentPassword, doctor.password);
    }

    if (!isMatch) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    doctor.password = hashedNewPassword;
    await doctor.save();

    return res.status(200).json({ message: 'Password changed successfully' });
  } catch (err) {
    console.error('[CHANGE PASSWORD ERROR]', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

router.post('/doctor/forgot-password', async (req, res) => {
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

    const doctor = await Doctor.findOne({ email: email });
    if (!doctor) {
      console.log('[FORGOT PASSWORD ERROR] User not found:', email);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('[FORGOT PASSWORD] User found:', doctor.email);

    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(newPassword, 10);
      console.log('[FORGOT PASSWORD] Password hashed');
    } catch (hashErr) {
      console.error('[FORGOT PASSWORD ERROR] Hashing failed:', hashErr);
      return res.status(500).json({ message: 'Error hashing password' });
    }

    doctor.password = hashedPassword;

    try {
      await doctor.save();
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
