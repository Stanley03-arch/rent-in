import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refresh = localStorage.getItem('refreshToken');
                const response = await axios.post(`${API_URL}/auth/refresh/`, { refresh });
                localStorage.setItem('accessToken', response.data.access);
                api.defaults.headers.common['Authorization'] = `Bearer ${response.data.access}`;
                return api(originalRequest);
            } catch (refreshError) {
                console.error('Token refresh failed', refreshError);
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export const propertyService = {
    getAll: (params?: any) => api.get('/properties/', { params }),
    get: (id: number) => api.get(`/properties/${id}/`),
    create: (data: any) => api.post('/properties/', data),
    update: (id: number, data: any) => api.put(`/properties/${id}/`, data),
    delete: (id: number) => api.delete(`/properties/${id}/`),
};

export const bookingService = {
    getAll: () => api.get('/bookings/'),
    create: (data: any) => api.post('/bookings/', data),
    confirmPayment: (id: number, code: string) => api.post(`/bookings/${id}/confirm-payment/`, { mpesa_transaction_code: code }),
};

export default api;
