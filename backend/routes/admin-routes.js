const express = require('express');
const Admin = require('../models/admin-schema');
const multer = require('multer');
const router = express.Router();
const uniqid = require('uniqid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const checkToken = require('../middleware/check-token');

router.get('/admin', checkToken(['admin']), async (req, res) => {
  try {
    const dbResponse = await Admin.find();
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const Admins = await Admin.findOne({ email: email });

    if (!Admins) {
      return res.status(400).json({ message: 'email or password incorrect' });
    }
    const isMatching = await bcrypt.compare(password, Admins.password);

    if (!isMatching) {
      return res.status(400).json({ message: 'email or password incorrect' });
    }

    const token = jwt.sign(
      { id: Admins._id, email: Admins.email, role: 'admin' },
      process.env.SECRET_KEY,
      { expiresIn: '7d' }
    );
    return res.status(200).json({ message: 'you are logged in ', token });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.get('/admin/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Admin.findById(id);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/admin', checkToken(['admin']), async (req, res) => {
  try {
    console.log('working');
    const { body } = req;
    const dbResponse = await Admin.create(body);
    return res.status(201).json({ message: 'Admin added successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.delete('/admin/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Admin.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Admin deleted successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.patch('/admin/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const dbResponse = await Admin.findByIdAndUpdate(id, body);
    return res.status(200).json({ message: 'Admin updated successfully' });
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

router.post('/imgA', upload.single('Admin'), (req, res) => {
  console.log(req.file);
  return res.status(201).json({
    message: 'image uploaded',
    url: `http://localhost:8000/image/${req.file.filename}`,
  });
});

router.post('/admin/register', checkToken(['admin']), async (req, res) => {
  try {
    const { email, password, confirmpassword } = req.body;
    const Admins = await Admin.findOne({ email: email });
    if (Admins) {
      return res.status(400).json({ message: 'Admin already exist' });
    }
    if (password !== confirmpassword) {
      return res.status(400).json({ message: 'password doesnot match' });
    }

    const hashedPassword = await bcrypt.hash(password, 2);
    const newUser = await Admin.create({
      ...req.body,
      password: hashedPassword,
    });

    return res.status(201).json({ message: 'Admin register successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post(
  '/admin/change-password',
  checkToken(['admin']),
  async (req, res) => {
    try {
      const { currentPassword, newPassword } = req.body;
      const email = req.user.email;

      const admin = await Admin.findOne({ email });
      if (!admin) {
        return res.status(404).json({ message: 'Admin not found' });
      }

      const isMatch = await bcrypt.compare(currentPassword, admin.password);
      if (!isMatch) {
        return res
          .status(400)
          .json({ message: 'Current password is incorrect' });
      }

      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      admin.password = hashedNewPassword;
      await admin.save();

      return res.status(200).json({ message: 'Password changed successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post('/admin/forgot-password', async (req, res) => {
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

    const admin = await Admin.findOne({ email: email });
    if (!admin) {
      console.log('[FORGOT PASSWORD ERROR] User not found:', email);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('[FORGOT PASSWORD] User found:', admin.email);

    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(newPassword, 10);
      console.log('[FORGOT PASSWORD] Password hashed');
    } catch (hashErr) {
      console.error('[FORGOT PASSWORD ERROR] Hashing failed:', hashErr);
      return res.status(500).json({ message: 'Error hashing password' });
    }

    admin.password = hashedPassword;

    try {
      await admin.save();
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
