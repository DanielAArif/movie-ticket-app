export const getAuthToken = () => localStorage.getItem('token');
export const getUsername = () => localStorage.getItem('username');

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = '/';
};