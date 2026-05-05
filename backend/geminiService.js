const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini SDK
// Note: EXPO_PUBLIC_GEMINI_API_KEY will be injected by the server.js via dotenv
const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY });

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    overallScore: { type: "INTEGER", description: "Overall resume quality score 0-100" },
    atsScore: { type: "INTEGER", description: "ATS compatibility score 0-100" },
    jobMatchScore: { type: "INTEGER", description: "Match percentage against job description. Use 0 if no JD provided.", nullable: true },
    strengths: { type: "ARRAY", items: { type: "STRING" }, description: "2-5 identified strengths" },
    weaknesses: { type: "ARRAY", items: { type: "STRING" }, description: "2-5 identified weaknesses" },
    suggestions: { type: "ARRAY", items: { type: "STRING" }, description: "3-7 actionable improvement tips" },
    foundSkills: { type: "ARRAY", items: { type: "STRING" }, description: "Skills present in the resume" },
    missingSkills: { type: "ARRAY", items: { type: "STRING" }, description: "Skills absent for the target role/JD" },
    keywordSuggestions: { type: "ARRAY", items: { type: "STRING" }, description: "5-10 high-impact keywords to add" },
    sectionScores: {
      type: "OBJECT",
      properties: {
        experience: { type: "INTEGER" },
        education: { type: "INTEGER" },
        skills: { type: "INTEGER" },
        formatting: { type: "INTEGER" }
      }
    }
  },
  required: [
    "overallScore", "atsScore", "jobMatchScore", "strengths", "weaknesses", 
    "suggestions", "foundSkills", "missingSkills", "keywordSuggestions", "sectionScores"
  ]
};

async function analyzeWithGemini(resumeText, jobTitle, jobDescription) {
  const prompt = `
You are an expert career coach and ATS (Applicant Tracking System) specialist. 
Please analyze the following resume for the role of: ${jobTitle}.

${jobDescription ? `Compare it against this Job Description:\n${jobDescription}\n` : 'No specific job description was provided. Evaluate based on general industry standards for the role.\n'}

Here is the Resume Text:
"""
${resumeText}
"""

Evaluate the resume thoroughly.
Provide the output strictly matching the requested JSON schema.
If no job description is provided, set jobMatchScore to null or 0, and provide general missing skills for the job title.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2,
      }
    });

    const jsonText = response.text;
    const result = JSON.parse(jsonText);
    
    // Fix null issue if model returns 0 instead of null when no JD
    if (!jobDescription && result.jobMatchScore === 0) {
      result.jobMatchScore = null;
    }

    return result;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze resume with AI.");
  }
}

module.exports = { analyzeWithGemini };
