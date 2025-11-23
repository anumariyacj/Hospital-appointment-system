const express = require('express');
const Docappo = require('../models/docappo-schema');
const checkToken = require('../middleware/check-token');
const router = express.Router();

router.get(
  '/docappoinment',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const dbResponse = await Docappo.find()
        .populate('doctorId', 'fullname')
        .populate('patientId', 'fullname');
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.get(
  '/docappoinment/booked',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { doctorId, date } = req.query;

      if (!doctorId || !date) {
        return res
          .status(400)
          .json({ message: 'doctorId and date are required' });
      }

      const appointments = await Docappo.find({
        doctorId,
        date,
      });

      return res.status(200).json(appointments);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.get(
  '/docappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Docappo.findById(id).populate(
        'patientId',
        'fullname'
      );
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post(
  '/docappoinment',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      console.log('working');
      const { body } = req;
      const patientId = req.user._id || req.user.id;
      const dbResponse = await Docappo.create({
        ...body,
        patientId,
      });
      return res.status(201).json({ message: 'Docappo added successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.delete(
  '/docappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Docappo.findByIdAndDelete(id);
      return res.status(200).json({ message: 'Docappo deleted successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.patch(
  '/docappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { body } = req;
      const dbResponse = await Docappo.findByIdAndUpdate(id, body);
      return res.status(200).json({ message: 'Docappo updated successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

module.exports = router;
