const express = require('express');
const router = express.Router();

const AuthController = require('../controllers/authController');
const MovieController = require('../controllers/movieController');
const OrderController = require('../controllers/orderController');
const { authenticateToken } = require('../middlewares/authMiddleware');

// Auth Routes
router.post('/auth/register', AuthController.register);
router.post('/auth/login', AuthController.login);

// Movie Routes
router.get('/movies', MovieController.index);

// Order Routes
router.post('/orders', authenticateToken, OrderController.store);
router.get('/orders/history', authenticateToken, OrderController.history);
router.delete('/orders/:id', authenticateToken, OrderController.delete);

module.exports = router;