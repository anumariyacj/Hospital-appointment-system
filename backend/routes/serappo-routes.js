const express = require('express');
const Serappo = require('../models/serappo-schema');
const router = express.Router();
const checkToken = require('../middleware/check-token');

router.get(
  '/serappoinment',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const dbResponse = await Serappo.find().populate('serviceId', 'name');
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.get(
  '/serappoinment/booked',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { serviceId, date } = req.query;

      if (!serviceId || !date) {
        return res
          .status(400)
          .json({ message: 'doctorId and date are required' });
      }

      const appointments = await Serappo.find({
        serviceId,
        date,
      });

      return res.status(200).json(appointments);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.get(
  '/serappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Serappo.findById(id);
      return res.status(200).json(dbResponse);
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.post(
  '/serappoinment',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      console.log('working');
      const { body } = req;
      const dbResponse = await Serappo.create(body);
      return res.status(201).json({ message: 'Serappo added successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.delete(
  '/serappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const dbResponse = await Serappo.findByIdAndDelete(id);
      return res.status(200).json({ message: 'Serappo deleted successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

router.patch(
  '/serappoinment/:id',
  checkToken(['admin', 'doctor', 'user']),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { body } = req;
      const dbResponse = await Serappo.findByIdAndUpdate(id, body);
      return res.status(200).json({ message: 'Serappo updated successfully' });
    } catch (e) {
      return res.status(500).json({ message: e.message });
    }
  }
);

module.exports = router;
