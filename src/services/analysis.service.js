/**
 * Analyze user's competitive programming data to identify weak areas.
 * @param {Object} leetcodeData { easy, medium, hard }
 * @param {Object} codeforcesData { rating, maxRating, rank }
 * @returns {Array<string>} List of weak areas
 */
const analyzeUserData = (leetcodeData, codeforcesData) => {
  const weakAreas = [];

  const { easy, medium, hard } = leetcodeData || { easy: 0, medium: 0, hard: 0 };
  const { rating } = codeforcesData || { rating: 0 };

  // Heuristics based on requirements
  if (hard < 20) {
    weakAreas.push('Weak in advanced problem solving (Low proportion of hard problems solved)');
  }
  
  if (medium < 50) {
    weakAreas.push('Weak in intermediate level problems (Needs more practice on medium concepts)');
  }

  // Adding some basic Codeforces logic to enrich the analysis
  if (rating < 1200) {
    weakAreas.push('Needs to improve competitive programming speed and foundational algorithms (CF Rating < 1200)');
  } else if (rating >= 1200 && rating < 1400 && hard < 10) {
    weakAreas.push('Good foundations, but needs to tackle harder mathematical/algorithmic CF problems');
  }

  return weakAreas;
};

module.exports = { analyzeUserData };
