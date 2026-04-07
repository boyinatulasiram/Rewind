const User = require('../models/User');
const { getGeminiAnalysis } = require('../services/gemini.service');

/**
 * @desc    Get AI analysis of user's stats
 * @route   GET /ai-analysis/:userId
 * @access  Public
 */
const getAiAnalysis = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { leetcodeData, codeforcesData } = user;
    const userStats = {
      easy: leetcodeData.easy,
      medium: leetcodeData.medium,
      hard: leetcodeData.hard,
      rating: codeforcesData.rating
    };

    const aiResponse = await getGeminiAnalysis(userStats);

    res.status(200).json(aiResponse);
  } catch (error) {
    console.error('AI Analysis Error:', error.message);
    res.status(500).json({ error: 'Server error while fetching AI analysis' });
  }
};

module.exports = { getAiAnalysis };
