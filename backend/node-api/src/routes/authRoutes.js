const express = require('express');
const { check } = require('express-validator');
const { registerUser, loginUser } = require('../controllers/authController');

const router = express.Router();

const validateRegistration = [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be 6 or more characters').isLength({
        min: 6,
    }),
];

router.post('/register', validateRegistration, registerUser);
router.post('/login', loginUser);

module.exports = router;
