import axios from 'axios';

// Smart Symptom Checker
export const smartSymptomChecker = async ({ symptoms, age, gender, medicalHistory }) => {
  try {
    // Gemini API call
    const prompt = `Patient: Age ${age}, Gender ${gender}, Symptoms: ${symptoms.join(', ')}, History: ${medicalHistory}.\nSuggest possible conditions, risk level, and tests.`;
    const response = await axios.post('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent', {
      contents: [{ parts: [{ text: prompt }] }],
    }, {
      headers: { 'Content-Type': 'application/json' },
      params: { key: process.env.GEMINI_API_KEY },
    });
    // Parse response
    return response.data.candidates?.[0]?.content?.parts?.[0]?.text || response.data;
  } catch (err) {
    // Fallback response
    return {
      possibleConditions: [],
      riskLevel: 'unknown',
      suggestedTests: [],
      error: 'AI service unavailable',
    };
  }
};

// Prescription Explanation
export const prescriptionExplanation = async ({ diagnosis, medicines, instructions, urdu = false }) => {
  try {
    const prompt = `Diagnosis: ${diagnosis}\nMedicines: ${medicines.map(m => `${m.name} (${m.dosage}, ${m.duration})`).join(', ')}\nInstructions: ${instructions}\nExplain for patient in simple terms${urdu ? ' in Urdu' : ''}. Include lifestyle and preventive advice.`;
    const response = await axios.post('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent', {
      contents: [{ parts: [{ text: prompt }] }],
    }, {
      headers: { 'Content-Type': 'application/json' },
      params: { key: process.env.GEMINI_API_KEY },
    });
    return response.data.candidates?.[0]?.content?.parts?.[0]?.text || response.data;
  } catch (err) {
    return {
      explanation: 'Service unavailable',
      lifestyle: [],
      preventiveAdvice: [],
      error: 'AI service unavailable',
    };
  }
};
