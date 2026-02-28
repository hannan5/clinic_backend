import express from 'express';
import { symptomChecker, explainPrescription } from '../controllers/aiController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// Smart Symptom Checker
/**
 * @swagger
 * /ai/symptom-checker:
 *   post:
 *     summary: Smart Symptom Checker (AI)
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               symptoms:
 *                 type: array
 *                 items:
 *                   type: string
 *               age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *               medicalHistory:
 *                 type: string
 *     responses:
 *       200:
 *         description: AI diagnosis result
 *       400:
 *         description: Validation error
 */
router.post('/symptom-checker', authenticate, authorizeRoles('doctor', 'patient'), [
  body('symptoms').isArray(),
  body('age').isInt({ min: 0 }),
  body('gender').isIn(['male', 'female', 'other']),
  body('medicalHistory').optional().isString(),
], symptomChecker);

// Prescription Explanation
/**
 * @swagger
 * /ai/prescription-explanation:
 *   post:
 *     summary: Prescription Explanation (AI)
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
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
 *               urdu:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: AI prescription explanation
 *       400:
 *         description: Validation error
 */
router.post('/prescription-explanation', authenticate, authorizeRoles('doctor', 'patient'), [
  body('diagnosis').notEmpty(),
  body('medicines').isArray(),
  body('instructions').optional().isString(),
  body('urdu').optional().isBoolean(),
], explainPrescription);

export default router;
