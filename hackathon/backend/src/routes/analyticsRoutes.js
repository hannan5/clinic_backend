import express from 'express';
import { totalPatients, totalAppointments, monthlyAppointments, doctorPrescriptionCount } from '../controllers/analyticsController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';

const router = express.Router();

router.get('/patients', authenticate, authorizeRoles('admin', 'doctor'), totalPatients);
/**
 * @swagger
 * /analytics/patients:
 *   get:
 *     summary: Get total patients count
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Total patients count
 */
router.get('/appointments', authenticate, authorizeRoles('admin', 'doctor'), totalAppointments);
/**
 * @swagger
 * /analytics/appointments:
 *   get:
 *     summary: Get total appointments count
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Total appointments count
 */
router.get('/appointments/monthly', authenticate, authorizeRoles('admin', 'doctor'), monthlyAppointments);
/**
 * @swagger
 * /analytics/appointments/monthly:
 *   get:
 *     summary: Get monthly appointments count
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Monthly appointments count
 */
router.get('/prescriptions/:doctorId', authenticate, authorizeRoles('admin', 'doctor'), doctorPrescriptionCount);
/**
 * @swagger
 * /analytics/prescriptions/{doctorId}:
 *   get:
 *     summary: Get doctor prescription count
 *     tags: [Analytics]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *     responses:
 *       200:
 *         description: Doctor prescription count
 */

export default router;
