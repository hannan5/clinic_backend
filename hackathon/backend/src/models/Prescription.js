import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
  name: String,
  dosage: String,
  duration: String,
}, { _id: false });

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  diagnosis: { type: String, required: true },
  medicines: [medicineSchema],
  instructions: { type: String },
  pdfUrl: { type: String },
}, { timestamps: { createdAt: true, updatedAt: false } });

export default mongoose.model('Prescription', prescriptionSchema);
