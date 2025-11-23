const express = require('express');
const Service = require('../models/service-schema');
const multer = require('multer');
const router = express.Router();
const uniqid = require('uniqid');
const checkToken = require('../middleware/check-token');

router.get('/service', async (req, res) => {
  try {
    const dbResponse = await Service.find();
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.get('/service/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Service.findById(id);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.post('/service', checkToken(['admin']), async (req, res) => {
  try {
    const { body } = req;
    const dbResponse = await Service.create(body);
    return res.status(201).json({ message: 'Service added successful' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.delete('/service/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Service.findByIdAndDelete(id);
    return res.status(200).json({ message: 'Service deleted successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
});

router.patch('/service/:id', checkToken(['admin']), async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const dbResponse = await Service.findByIdAndUpdate(id, body);
    return res.status(200).json({ message: 'Service updated successfully' });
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

router.post('/image', upload.single('service'), (req, res) => {
  console.log(req.file);
  return res.status(201).json({
    message: 'image uploaded',
    url: `http://localhost:8000/image/${req.file.filename}`,
  });
});

module.exports = router;
