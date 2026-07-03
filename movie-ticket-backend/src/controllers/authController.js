const AuthService = require('../services/authService');

const AuthController = {
    register: async (req, res) => {
        try {
            const { username, email, password } = req.body;
            await AuthService.register(username, email, password);
            res.status(201).json({ message: 'Registrasi berhasil' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    login: async (req, res) => {
        try {
            const { email, password } = req.body;
            const data = await AuthService.login(email, password);
            res.json(data);
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }
};

module.exports = AuthController;