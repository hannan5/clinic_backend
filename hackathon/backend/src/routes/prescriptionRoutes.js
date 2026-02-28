import express from 'express';
import { addPrescription, getPrescriptions } from '../controllers/prescriptionController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// Add prescription
/**
 * @swagger
 * /prescriptions:
 *   post:
 *     summary: Add a prescription
 *     tags: [Prescriptions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patientId:
 *                 type: string
 *               doctorId:
 *                 type: string
 *               diagnosis:
 *                 type: string
 *               medicines:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                     dosage:
 *                       type: string
 *                     duration:
 *                       type: string
 *               instructions:
 *                 type: string
 *     responses:
 *       201:
 *         description: Prescription added
 *       400:
 *         description: Validation error
 */
router.post('/', authenticate, authorizeRoles('doctor'), [
  body('patientId').notEmpty(),
  body('doctorId').notEmpty(),
  body('diagnosis').notEmpty(),
  body('medicines').isArray(),
], addPrescription);

// Get patient prescriptions
/**
 * @swagger
 * /prescriptions/{patientId}:
 *   get:
 *     summary: Get patient prescriptions
 *     tags: [Prescriptions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *     responses:
 *       200:
 *         description: List of prescriptions
 */
router.get('/:patientId', authenticate, authorizeRoles('doctor', 'patient'), getPrescriptions);

export default router;
