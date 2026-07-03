import axios from 'axios';
import { getAuthToken } from '../utils/auth';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Otomatis menyuntikkan Bearer Token ke setiap request jika token tersedia
API.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;