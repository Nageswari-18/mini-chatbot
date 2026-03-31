const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

// 1. Verify API Key exists
if (!process.env.GEMINI_API_KEY) {
  console.error('CRITICAL ERROR: GEMINI_API_KEY is missing from .env file!');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // 2. Use the most stable model name string
    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

    // 3. Set a timeout for the request
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });
  } catch (error) {
    console.error('--- NETWORK ERROR DETAILS ---');
    console.error('Message:', error.message);
    console.error('Stack:', error.stack);

    // If it's a fetch failed error, it's usually the user's internet/firewall
    if (error.message.includes('fetch failed')) {
      res.status(500).json({
        error:
          'Network connection failed. Please check if your internet is working or if a firewall is blocking Node.js.',
      });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
