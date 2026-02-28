import express from 'express';
import { getMedicalHistoryTimeline } from '../controllers/medicalHistoryController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';

const router = express.Router();

router.get('/:patientId', authenticate, authorizeRoles('doctor', 'patient', 'admin'), getMedicalHistoryTimeline);
/**
 * @swagger
 * /medical-history/{patientId}:
 *   get:
 *     summary: Get merged medical history timeline
 *     tags: [MedicalHistory]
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
 *         description: Medical history timeline
 */

export default router;
