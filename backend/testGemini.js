require('dotenv').config({ path: '../../.env' });
const { analyzeWithGemini } = require('./geminiService');

async function test() {
  try {
    const result = await analyzeWithGemini("Sample resume text here", "Software Engineer", "");
    console.log("Success:", result);
  } catch (error) {
    console.error("Caught Error:", error);
  }
}

test();
