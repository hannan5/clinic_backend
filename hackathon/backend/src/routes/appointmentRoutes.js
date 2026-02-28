import express from 'express';
import { bookAppointment, updateStatus, cancelAppointment, doctorSchedule } from '../controllers/appointmentController.js';
import { authenticate, authorizeRoles } from '../middlewares/auth.js';
import { body } from 'express-validator';

const router = express.Router();

// Book appointment
/**
 * @swagger
 * /appointments:
 *   post:
 *     summary: Book an appointment
 *     tags: [Appointments]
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
 *               date:
 *                 type: string
 *                 format: date-time
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Appointment booked
 *       400:
 *         description: Validation error
 */
router.post('/', authenticate, authorizeRoles('receptionist', 'doctor', 'patient'), [
  body('patientId').notEmpty(),
  body('doctorId').notEmpty(),
  body('date').isISO8601(),
], bookAppointment);

// Update status
/**
 * @swagger
 * /appointments/{id}/status:
 *   put:
 *     summary: Update appointment status
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, confirmed, completed, cancelled]
 *     responses:
 *       200:
 *         description: Status updated
 *       404:
 *         description: Appointment not found
 */
router.put('/:id/status', authenticate, authorizeRoles('doctor', 'receptionist'), [
  body('status').isIn(['pending', 'confirmed', 'completed', 'cancelled']),
], updateStatus);

// Cancel appointment
/**
 * @swagger
 * /appointments/{id}/cancel:
 *   put:
 *     summary: Cancel appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Appointment ID
 *     responses:
 *       200:
 *         description: Appointment cancelled
 *       404:
 *         description: Appointment not found
 */
router.put('/:id/cancel', authenticate, authorizeRoles('doctor', 'receptionist', 'patient'), cancelAppointment);

// Doctor schedule view
/**
 * @swagger
 * /appointments/doctor/{doctorId}:
 *   get:
 *     summary: Get doctor's schedule
 *     tags: [Appointments]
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
 *         description: List of appointments
 */
router.get('/doctor/:doctorId', authenticate, authorizeRoles('doctor'), doctorSchedule);

export default router;
