const User = require('../models/User');
const { fetchCodeforcesData } = require('../services/codeforces.service');
const { fetchLeetCodeData } = require('../services/leetcode.service');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

/**
 * @desc    Validate usernames and register a new user
 * @route   POST /user
 * @access  Public
 */
const registerUser = async (req, res) => {
  const { codeforcesUsername, leetcodeUsername, password } = req.body;

  if (!codeforcesUsername || !leetcodeUsername || !password) {
    return res.status(400).json({ error: 'Please add all required fields' });
  }

  try {
    const existingUser = await User.findOne({ 
      $or: [{ codeforcesUsername }, { leetcodeUsername }]
    });

    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const [cfData, lcData] = await Promise.all([
      fetchCodeforcesData(codeforcesUsername),
      fetchLeetCodeData(leetcodeUsername)
    ]);

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      codeforcesUsername,
      leetcodeUsername,
      password: hashedPassword,
      codeforcesData: cfData,
      leetcodeData: lcData
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        codeforcesUsername: newUser.codeforcesUsername,
        leetcodeUsername: newUser.leetcodeUsername,
        token: generateToken(newUser._id)
      }
    });

  } catch (error) {
    console.error('Registration Error:', error.message);
    res.status(400).json({ error: error.message });
  }
};

/**
 * @desc    Authenticate user & get token
 * @route   POST /login
 * @access  Public
 */
const loginUser = async (req, res) => {
  const { identifier, password } = req.body;

  try {
    const user = await User.findOne({
      $or: [{ codeforcesUsername: identifier }, { leetcodeUsername: identifier }]
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        message: 'Login successful',
        user: {
          id: user._id,
          codeforcesUsername: user.codeforcesUsername,
          leetcodeUsername: user.leetcodeUsername,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error during login' });
  }
};

module.exports = { registerUser, loginUser };
