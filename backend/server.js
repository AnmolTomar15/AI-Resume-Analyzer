require('dotenv').config({ path: '../.env' }); // Load env vars from parent directory

const express = require('express');
const cors = require('cors');
const { parseDocument } = require('./parseResume');
const { analyzeWithGemini } = require('./geminiService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/', (req, res) => res.send('AI Resume Analyzer Backend is running.'));

// Analyze Endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { base64, mimeType, jobTitle, jobDescription, userId, fileName } = req.body;

    if (!base64 || !mimeType || !jobTitle) {
      return res.status(400).json({ error: 'Missing required fields: base64, mimeType, and jobTitle are required.' });
    }

    console.log(`[${new Date().toISOString()}] User ${userId} requested analysis for ${fileName || 'document'}`);

    // Step 1: Parse Document
    let resumeText;
    try {
      resumeText = await parseDocument(base64, mimeType);
    } catch (parseError) {
      console.error('Parse Error:', parseError.message);
      return res.status(422).json({ error: parseError.message });
    }

    // Step 2: Truncate text if too long (PRD says ~8000 chars)
    if (resumeText.length > 8000) {
      resumeText = resumeText.substring(0, 8000);
    }

    // Step 3: Analyze with AI
    const analysisResult = await analyzeWithGemini(resumeText, jobTitle, jobDescription);

    // Step 4: Return response
    return res.json(analysisResult);

  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ error: 'An unexpected error occurred during analysis.' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend Server running on http://0.0.0.0:${PORT}`);
  if (!process.env.EXPO_PUBLIC_GEMINI_API_KEY) {
    console.warn('⚠️ WARNING: EXPO_PUBLIC_GEMINI_API_KEY is not set in the .env file!');
  }
});
