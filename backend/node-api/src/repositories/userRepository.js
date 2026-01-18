const User = require('../models/User');

class UserRepository {
    async createUser(userData) {
        return await User.create(userData);
    }

    async findUserByEmail(email) {
        return await User.findOne({ email });
    }

    async findUserById(id) {
        return await User.findById(id).select('-password');
    }
}

module.exports = new UserRepository();
