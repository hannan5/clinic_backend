import Prescription from '../models/Prescription.js';
import { validationResult } from 'express-validator';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

// Add prescription
export const addPrescription = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { patientId, doctorId, diagnosis, medicines, instructions } = req.body;
    const prescription = new Prescription({ patientId, doctorId, diagnosis, medicines, instructions });
    await prescription.save();
    // Generate PDF
    const pdfPath = path.join('uploads', `prescription_${prescription._id}.pdf`);
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(pdfPath));
    doc.fontSize(18).text('Prescription', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Diagnosis: ${diagnosis}`);
    doc.text(`Instructions: ${instructions}`);
    doc.text('Medicines:');
    medicines.forEach(med => {
      doc.text(`- ${med.name}, Dosage: ${med.dosage}, Duration: ${med.duration}`);
    });
    doc.end();
    prescription.pdfUrl = pdfPath;
    await prescription.save();
    res.status(201).json({ message: 'Prescription added', prescription });
  } catch (err) {
    next(err);
  }
};

// Get patient prescriptions
export const getPrescriptions = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const prescriptions = await Prescription.find({ patientId });
    res.json(prescriptions);
  } catch (err) {
    next(err);
  }
};
