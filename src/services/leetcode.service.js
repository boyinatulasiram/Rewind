const axios = require('axios');

/**
 * Fetch user data from LeetCode GraphQL API.
 * @param {string} username
 * @returns {Promise<Object>}
 */
const fetchLeetCodeData = async (username) => {
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const response = await axios.post('https://leetcode.com/graphql', {
      query,
      variables: { username }
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Referer': 'https://leetcode.com'
      }
    });

    if (response.data.errors || !response.data.data.matchedUser) {
      throw new Error('LeetCode username does not exist');
    }

    const stats = response.data.data.matchedUser.submitStats.acSubmissionNum;
    
    const easyCount = stats.find(s => s.difficulty === 'Easy')?.count || 0;
    const mediumCount = stats.find(s => s.difficulty === 'Medium')?.count || 0;
    const hardCount = stats.find(s => s.difficulty === 'Hard')?.count || 0;

    return {
      easy: easyCount,
      medium: mediumCount,
      hard: hardCount
    };
  } catch (error) {
    throw new Error(`Failed to fetch LeetCode data: ${error.message}`);
  }
};

module.exports = { fetchLeetCodeData };
