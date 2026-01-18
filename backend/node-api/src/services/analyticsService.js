const axios = require('axios');

class AnalyticsService {
    constructor() {
        this.analyticsUrl = process.env.ANALYTICS_SERVICE_URL;
    }

    async getUserStats(userId) {
        try {
            const response = await axios.get(`${this.analyticsUrl}/user-stats`, {
                params: { user_id: userId },
            });
            return response.data;
        } catch (error) {
            // Handle connection errors or python service errors
            if (error.code === 'ECONNREFUSED') {
                throw new Error('Analytics service unavailable');
            }
            throw error;
        }
    }

    async getProductivityAnalysis(userId) {
        try {
            const response = await axios.get(`${this.analyticsUrl}/productivity-analysis`, {
                params: { user_id: userId },
            });
            return response.data;
        } catch (error) {
            if (error.code === 'ECONNREFUSED') {
                throw new Error('Analytics service unavailable');
            }
            throw error;
        }
    }
}

module.exports = new AnalyticsService();
