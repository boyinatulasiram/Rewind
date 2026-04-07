const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const { getDashboardStats, refreshData } = require('../controllers/dashboardController');
const { getAiAnalysis } = require('../controllers/aiController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// Public Routes (Auth)
router.post('/user', registerUser);
router.post('/login', loginUser);

// Protected Routes (Dashboard & Insights)
router.get('/dashboard/:userId', protect, getDashboardStats);
router.post('/refresh/:userId', protect, refreshData);
router.get('/ai-analysis/:userId', protect, getAiAnalysis);

module.exports = router;
