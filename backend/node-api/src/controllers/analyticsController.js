const analyticsService = require('../services/analyticsService');

const getUserStats = async (req, res, next) => {
    try {
        const stats = await analyticsService.getUserStats(req.user.id);
        res.json(stats);
    } catch (error) {
        if (error.message === 'Analytics service unavailable') {
            res.status(503).json({ message: 'Analytics service currently unavailable' });
        } else {
            next(error);
        }
    }
};

const getProductivityAnalysis = async (req, res, next) => {
    try {
        const analysis = await analyticsService.getProductivityAnalysis(req.user.id);
        res.json(analysis);
    } catch (error) {
        if (error.message === 'Analytics service unavailable') {
            res.status(503).json({ message: 'Analytics service currently unavailable' });
        } else {
            next(error);
        }
    }
};

module.exports = {
    getUserStats,
    getProductivityAnalysis,
};
