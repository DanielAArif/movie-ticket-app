const OrderModel = require('../models/orderModel');

const OrderService = {
    bookTicket: async (id_user, id_movie, quantity) => {
        const qty = parseInt(quantity) || 1;
        const basePricePerTicket = 35000;
        
        const subTotal = basePricePerTicket * qty;
        const tax = (10 / 100) * subTotal; 
        const totalPrice = subTotal + tax; 

        return await OrderModel.create(id_user, id_movie, qty, totalPrice);
    },
    getHistory: async (id_user) => {
        return await OrderModel.getHistoryByUserId(id_user);
    },
    cancelOrder: async (id_order, id_user) => {
        return await OrderModel.softDelete(id_order, id_user);
    }
};

module.exports = OrderService;