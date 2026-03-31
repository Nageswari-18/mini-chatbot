require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listModels() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // This is a direct call to see what your key can actually do
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );
    const data = await response.json();

    console.log('--- YOUR SUPPORTED MODELS ---');
    if (data.models) {
      data.models.forEach((m) => {
        if (m.supportedGenerationMethods.includes('generateContent')) {
          console.log('Model Name:', m.name);
        }
      });
    } else {
      console.log('No models found. Error details:', data);
    }
  } catch (err) {
    console.error('Connection Error:', err);
  }
}

listModels();
