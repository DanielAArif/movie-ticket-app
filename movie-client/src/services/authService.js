import API from './api';

export const authLogin = async (data) => {
    const response = await API.post('/auth/login', data);
    return response.data;
};

export const authRegister = async (data) => {
    const response = await API.post('/auth/register', data);
    return response.data;
};