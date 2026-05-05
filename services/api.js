import axios from 'axios';

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

/**
 * Analyzes a resume against a target job title using the Google Gemini AI API.
 * 
 * @param {string} resumeText - The full text content of the candidate's resume.
 * @param {string} [jobTitle] - The target job title for context (optional).
 * @returns {Promise<{score: number, strengths: string[], weaknesses: string[], suggestions: string[]}>} 
 *          A promise that resolves to the structured JSON analysis object.
 * @throws {Error} Throws an error if the API key is missing or if the network request fails.
 */
export const analyzeResume = async (resumeText, jobTitle) => {
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
    throw new Error("Missing Gemini API Key in .env file");
  }

  const prompt = `
You are an expert ATS and technical recruiter. Please analyze the following resume against the target job title if provided.

Target Job Title: ${jobTitle || 'General Application'}

Resume Text:
${resumeText}

You must return ONLY a JSON response without any markdown wrapping, in the exact following structure:
{
  "score": <number between 0 and 100 representing ATS match>,
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "suggestions": ["string", "string"]
}
  `;

  try {
    const response = await axios.post(
      GEMINI_API_URL,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          responseMimeType: "application/json",
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30s timeout
      }
    );

    const dataText = response.data.candidates[0].content.parts[0].text;
    
    // Safely extract JSON in case Gemini wraps it in markdown backticks
    const jsonMatch = dataText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      return JSON.parse(dataText);
    }
  } catch (error) {
    console.error("AI API Error:", error.response?.data || error.message);
    throw new Error("Failed to analyze resume. Please verify your API key and network.");
  }
};
