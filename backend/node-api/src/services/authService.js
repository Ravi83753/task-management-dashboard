const userRepository = require('../repositories/userRepository');
const jwt = require('jsonwebtoken');

class AuthService {
    async registerUser(userData) {
        const { email, password, role } = userData;

        const userExists = await userRepository.findUserByEmail(email);

        if (userExists) {
            throw new Error('User already exists');
        }

        const user = await userRepository.createUser({ email, password, role });

        return {
            _id: user._id,
            email: user.email,
            role: user.role,
            token: this.generateToken(user._id),
        };
    }

    async loginUser(email, password) {
        const user = await userRepository.findUserByEmail(email);

        if (user && (await user.matchPassword(password))) {
            return {
                _id: user._id,
                email: user.email,
                role: user.role,
                token: this.generateToken(user._id),
            };
        } else {
            throw new Error('Invalid email or password');
        }
    }

    generateToken(id) {
        return jwt.sign({ id }, process.env.JWT_SECRET, {
            expiresIn: '30d',
        });
    }
}

module.exports = new AuthService();
