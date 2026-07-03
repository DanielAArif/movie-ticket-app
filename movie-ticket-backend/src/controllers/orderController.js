const OrderService = require('../services/orderService');

const OrderController = {
    store: async (req, res) => {
        try {
            const { id_movie, quantity } = req.body;
            
            if (!id_movie || quantity < 1) {
                return res.status(400).json({ message: 'Input tidak valid' });
            }

            await OrderService.bookTicket(req.user.id_user, id_movie, quantity);
            res.status(201).json({ message: 'Tiket berhasil dipesan' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    history: async (req, res) => {
        try {
            const history = await OrderService.getHistory(req.user.id_user);
            res.json(history);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    delete: async (req, res) => {
        try {
            await OrderService.cancelOrder(req.params.id, req.user.id_user);
            res.json({ message: 'Pesanan berhasil dibatalkan' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
};

module.exports = OrderController;