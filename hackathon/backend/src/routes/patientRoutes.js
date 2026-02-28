import express from 'express';
import { addPatient, editPatient, getPatient, deletePatient } from '../controllers/patientController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// Add patient
/**
 * @swagger
 * /patients:
 *   post:
 *     summary: Add a new patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *               contact:
 *                 type: string
 *     responses:
 *       201:
 *         description: Patient added
 *       400:
 *         description: Validation error
 */
router.post('/', authenticate, authorizeRoles('doctor', 'receptionist'), [
  body('name').notEmpty(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['male', 'female', 'other']),
  body('contact').notEmpty(),
], addPatient);

// Edit patient
/**
 * @swagger
 * /patients/{id}:
 *   put:
 *     summary: Edit patient details
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *               contact:
 *                 type: string
 *     responses:
 *       200:
 *         description: Patient updated
 *       404:
 *         description: Patient not found
 */
router.put('/:id', authenticate, authorizeRoles('doctor', 'receptionist'), [
  body('name').optional().notEmpty(),
  body('age').optional().isInt({ min: 0 }),
  body('gender').optional().isIn(['male', 'female', 'other']),
  body('contact').optional().notEmpty(),
], editPatient);

// View patient profile
/**
 * @swagger
 * /patients/{id}:
 *   get:
 *     summary: Get patient profile
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *     responses:
 *       200:
 *         description: Patient profile
 *       404:
 *         description: Patient not found
 */
router.get('/:id', authenticate, authorizeRoles('doctor', 'receptionist', 'patient', 'admin'), getPatient);

// Delete patient
/**
 * @swagger
 * /patients/{id}:
 *   delete:
 *     summary: Delete patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Patient ID
 *     responses:
 *       200:
 *         description: Patient deleted
 *       404:
 *         description: Patient not found
 */
router.delete('/:id', authenticate, authorizeRoles('admin', 'doctor'), deletePatient);

export default router;
