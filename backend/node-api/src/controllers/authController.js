const authService = require('../services/authService');

const registerUser = async (req, res, next) => {
    try {
        const user = await authService.registerUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        if (error.message === 'User already exists') {
            res.status(400);
        }
        next(error);
    }
};

const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await authService.loginUser(email, password);
        res.json(user);
    } catch (error) {
        if (error.message === 'Invalid email or password') {
            res.status(401);
        }
        next(error);
    }
};

module.exports = { registerUser, loginUser };
