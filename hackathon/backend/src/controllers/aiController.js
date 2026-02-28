import { smartSymptomChecker, prescriptionExplanation } from '../ai/aiService.js';
import { validationResult } from 'express-validator';

// Smart Symptom Checker API
export const symptomChecker = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { symptoms, age, gender, medicalHistory } = req.body;
    const result = await smartSymptomChecker({ symptoms, age, gender, medicalHistory });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

// Prescription Explanation API
export const explainPrescription = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { diagnosis, medicines, instructions, urdu } = req.body;
    const result = await prescriptionExplanation({ diagnosis, medicines, instructions, urdu });
    res.json(result);
  } catch (err) {
    next(err);
  }
};
