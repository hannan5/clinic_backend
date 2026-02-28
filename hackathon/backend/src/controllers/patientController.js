import Patient from '../models/Patient.js';
import { validationResult } from 'express-validator';

// Add patient
export const addPatient = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, age, gender, contact } = req.body;
    const patient = new Patient({ name, age, gender, contact, createdBy: req.user._id });
    await patient.save();
    res.status(201).json({ message: 'Patient added', patient });
  } catch (err) {
    next(err);
  }
};

// Edit patient
export const editPatient = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { id } = req.params;
    const patient = await Patient.findByIdAndUpdate(id, req.body, { new: true });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient updated', patient });
  } catch (err) {
    next(err);
  }
};

// View patient profile
export const getPatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findById(id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) {
    next(err);
  }
};

// Delete patient
export const deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findByIdAndDelete(id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json({ message: 'Patient deleted' });
  } catch (err) {
    next(err);
  }
};
