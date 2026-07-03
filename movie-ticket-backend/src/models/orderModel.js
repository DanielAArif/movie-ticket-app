const db = require('../config/db');

const OrderModel = {
    create: async (id_user, id_movie, quantity, total_price) => {
        return await db.query(
            'INSERT INTO orders (id_user, id_movie, quantity, total_price) VALUES (?, ?, ?, ?)', 
            [id_user, id_movie, quantity, total_price]
        );
    },
    
    getHistoryByUserId: async (id_user) => {
        const [rows] = await db.query(
            `SELECT o.id_order, m.movie_name, o.quantity, o.total_price, m.watch_at, o.created_at 
             FROM orders o 
             JOIN movies m ON o.id_movie = m.id_movie 
             WHERE o.id_user = ? AND o.deleted_at IS NULL`, 
            [id_user]
        );
        return rows;
    },
    softDelete: async (id_order, id_user) => {
        return await db.query('UPDATE orders SET deleted_at = NOW() WHERE id_order = ? AND id_user = ?', [id_order, id_user]);
    }
};

module.exports = OrderModel;