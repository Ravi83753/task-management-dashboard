const express = require('express');
const router = express.Router();
const {
    getUserStats,
    getProductivityAnalysis,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/user-stats', getUserStats);
router.get('/productivity-analysis', getProductivityAnalysis);

module.exports = router;
