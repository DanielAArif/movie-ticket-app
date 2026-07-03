import API from './api';

export const createOrder = async (idMovie, quantity) => {
    const response = await API.post('/orders', { id_movie: idMovie, quantity });
    return response.data;
};

export const getOrderHistory = async () => {
    const response = await API.get('/orders/history');
    return response.data;
};

export const cancelOrder = async (idOrder) => {
    const response = await API.delete(`/orders/${idOrder}`);
    return response.data;
};