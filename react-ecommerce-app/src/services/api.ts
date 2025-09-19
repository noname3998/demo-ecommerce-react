import axios from 'axios';

const API_URL = 'http://localhost:5000';
export const fetchProducts = async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
};

export const fetchProductById = async (id: string) => {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
};

export const loginUser = async (credentials: { email: string; password: string }) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    return response.data;
};

export const registerUser = async (userData: { username: string; email: string; password: string }) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData);
    return response.data;
};

export const bookProduct = async (bookingData: { productId: string; userId: string; date: string }) => {
    const response = await axios.post(`${API_URL}/bookings`, bookingData);
    return response.data;
};