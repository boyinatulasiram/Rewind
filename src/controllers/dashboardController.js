const User = require('../models/User');
const { analyzeUserData } = require('../services/analysis.service');
const { fetchCodeforcesData } = require('../services/codeforces.service');
const { fetchLeetCodeData } = require('../services/leetcode.service');

/**
 * @desc    Get dashboard statistics for a user
 * @route   GET /dashboard/:userId
 * @access  Public
 */
const getDashboardStats = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { leetcodeData, codeforcesData, lastUpdated } = user;
    const totalSolved = leetcodeData.easy + leetcodeData.medium + leetcodeData.hard;

    const weakAreas = analyzeUserData(leetcodeData, codeforcesData);

    res.status(200).json({
      totalSolved,
      easy: leetcodeData.easy,
      medium: leetcodeData.medium,
      hard: leetcodeData.hard,
      codeforcesRating: codeforcesData.rating,
      codeforcesMaxRating: codeforcesData.maxRating,
      weakAreas,
      lastUpdated
    });

  } catch (error) {
    console.error('Dashboard Error:', error.message);
    res.status(500).json({ error: 'Server error while fetching dashboard stats' });
  }
};

/**
 * @desc    Refresh user data from external APIs
 * @route   POST /refresh/:userId
 * @access  Public
 */
const refreshData = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Fetch latest data concurrently
    const [cfData, lcData] = await Promise.all([
      fetchCodeforcesData(user.codeforcesUsername),
      fetchLeetCodeData(user.leetcodeUsername)
    ]);

    // Update user document
    user.codeforcesData = cfData;
    user.leetcodeData = lcData;
    user.lastUpdated = Date.now();

    await user.save();

    res.status(200).json({
      message: 'User data refreshed successfully',
      lastUpdated: user.lastUpdated,
      codeforcesData: user.codeforcesData,
      leetcodeData: user.leetcodeData
    });

  } catch (error) {
    console.error('Refresh Error:', error.message);
    res.status(500).json({ error: `Server error during refresh: ${error.message}` });
  }
};

module.exports = { getDashboardStats, refreshData };
