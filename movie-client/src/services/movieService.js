import API from './api';

export const getMovies = async () => {
    const response = await API.get('/movies');
    return response.data;
};