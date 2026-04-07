const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Get AI analysis using Gemini.
 * @param {Object} userStats Contains easy, medium, hard, rating
 * @returns {Promise<Object>} { strengths, weakAreas, improvementPlan }
 */
const getGeminiAnalysis = async (userStats) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    // Using gemini-1.5-flash which is the standard model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
      You are an expert competitive programming coach. I will provide you with a user's stats:
      - LeetCode Easy solved: ${userStats.easy}
      - LeetCode Medium solved: ${userStats.medium}
      - LeetCode Hard solved: ${userStats.hard}
      - Codeforces Rating: ${userStats.rating}

      Based on these stats, provide a JSON response summarizing their profile. Provide exactly this structure, with no markdown codeblocks, just the JSON string:
      {
        "strengths": ["string", "string"],
        "weakAreas": ["string", "string"],
        "improvementPlan": ["string", "string"]
      }
    `;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();
    
    // Clean up markdown markers if Gemini ignores the prompt instruction
    if (text.startsWith('```json')) {
      text = text.replace(/^```json/, '').replace(/```$/, '').trim();
    } else if (text.startsWith('```')) {
      text = text.replace(/^```/, '').replace(/```$/, '').trim();
    }

    const parsedResponse = JSON.parse(text);

    return {
      strengths: parsedResponse.strengths || [],
      weakAreas: parsedResponse.weakAreas || [],
      improvementPlan: parsedResponse.improvementPlan || []
    };
  } catch (error) {
    console.error('Gemini AI error:', error);
    throw new Error('Failed to generate AI analysis');
  }
};

module.exports = { getGeminiAnalysis };
