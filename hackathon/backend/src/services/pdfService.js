// PDF generation utility for prescriptions
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generatePrescriptionPDF = (prescription) => {
  const pdfPath = path.join('uploads', `prescription_${prescription._id}.pdf`);
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(pdfPath));
  doc.fontSize(18).text('Prescription', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Diagnosis: ${prescription.diagnosis}`);
  doc.text(`Instructions: ${prescription.instructions}`);
  doc.text('Medicines:');
  prescription.medicines.forEach(med => {
    doc.text(`- ${med.name}, Dosage: ${med.dosage}, Duration: ${med.duration}`);
  });
  doc.end();
  return pdfPath;
};
