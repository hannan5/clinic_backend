import Appointment from '../models/Appointment.js';
import Prescription from '../models/Prescription.js';
import DiagnosisLog from '../models/DiagnosisLog.js';

// Merge medical history timeline
export const getMedicalHistoryTimeline = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const appointments = await Appointment.find({ patientId });
    const prescriptions = await Prescription.find({ patientId });
    const diagnosisLogs = await DiagnosisLog.find({ patientId });
    // Merge and sort by date
    const timeline = [
      ...appointments.map(a => ({ type: 'appointment', date: a.date, data: a })),
      ...prescriptions.map(p => ({ type: 'prescription', date: p.createdAt, data: p })),
      ...diagnosisLogs.map(d => ({ type: 'diagnosis', date: d.createdAt, data: d })),
    ].sort((a, b) => new Date(a.date) - new Date(b.date));
    res.json(timeline);
  } catch (err) {
    next(err);
  }
};
