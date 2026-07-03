const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

const AuthService = {
    register: async (username, email, password) => {
        const hashedPassword = await bcrypt.hash(password, 10);
        return await UserModel.create(username, email, hashedPassword);
    },
    login: async (email, password) => {
        const user = await UserModel.findByEmail(email);
        if (!user) throw new Error('User tidak ditemukan');

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) throw new Error('Password salah');

        const token = jwt.sign(
            { id_user: user.id_user, username: user.username }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );
        return { token, username: user.username };
    }
};

module.exports = AuthService;