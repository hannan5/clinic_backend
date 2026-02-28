import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';

// Total patients
export const totalPatients = async (req, res, next) => {
  try {
    const count = await Patient.countDocuments();
    res.json({ totalPatients: count });
  } catch (err) {
    next(err);
  }
};

// Total appointments
export const totalAppointments = async (req, res, next) => {
  try {
    const count = await Appointment.countDocuments();
    res.json({ totalAppointments: count });
  } catch (err) {
    next(err);
  }
};

// Monthly appointments count
export const monthlyAppointments = async (req, res, next) => {
  try {
    const data = await Appointment.aggregate([
      {
        $group: {
          _id: { month: { $month: '$date' }, year: { $year: '$date' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
    ]);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

// Doctor prescription count
export const doctorPrescriptionCount = async (req, res, next) => {
  try {
    const { doctorId } = req.params;
    const count = await Prescription.countDocuments({ doctorId });
    res.json({ doctorId, prescriptionCount: count });
  } catch (err) {
    next(err);
  }
};
