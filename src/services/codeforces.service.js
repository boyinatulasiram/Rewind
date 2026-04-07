const axios = require('axios');

/**
 * Fetch user data from Codeforces API.
 * @param {string} username
 * @returns {Promise<Object>}
 */
const fetchCodeforcesData = async (username) => {
  try {
    const response = await axios.get(`https://codeforces.com/api/user.info?handles=${username}`);
    
    if (response.data.status !== 'OK' || !response.data.result || response.data.result.length === 0) {
      throw new Error('Codeforces user not found or API error');
    }
    
    const user = response.data.result[0];
    
    return {
      rating: user.rating || 0,
      maxRating: user.maxRating || 0,
      rank: user.rank || 'unrated',
    };
  } catch (error) {
    if (error.response && error.response.status === 400) {
      throw new Error('Codeforces username does not exist');
    }
    throw new Error(`Failed to fetch Codeforces data: ${error.message}`);
  }
};

module.exports = { fetchCodeforcesData };
