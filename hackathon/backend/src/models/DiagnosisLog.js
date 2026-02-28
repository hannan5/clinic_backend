import mongoose from 'mongoose';

const diagnosisLogSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  symptoms: [String],
  diagnosis: String,
  riskLevel: String,
  suggestedTests: [String],
}, { timestamps: true });

export default mongoose.model('DiagnosisLog', diagnosisLogSchema);
