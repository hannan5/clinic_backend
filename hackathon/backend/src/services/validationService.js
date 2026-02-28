// Centralized validation logic (can be extended)
import { body } from 'express-validator';

export const userValidation = [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['admin', 'doctor', 'receptionist', 'patient']),
];

export const patientValidation = [
  body('name').notEmpty(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['male', 'female', 'other']),
  body('contact').notEmpty(),
];

export const appointmentValidation = [
  body('patientId').notEmpty(),
  body('doctorId').notEmpty(),
  body('date').isISO8601(),
];

export const prescriptionValidation = [
  body('patientId').notEmpty(),
  body('doctorId').notEmpty(),
  body('diagnosis').notEmpty(),
  body('medicines').isArray(),
];
