import axios from 'axios';

const client = axios.create({
    baseURL: 'https://dummyjson.com',
});

client.interceptors.request.use(
    (config) => {
        const url = config.url || '';

        const skipHeader = config.headers && (config.headers['Skip-Auth'] === 'true' || config.headers['Skip-Auth'] === true);
        if (skipHeader || url.includes('/auth/login')) {
            return config;
        }
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: unknown) => Promise.reject(error)
);

export default client;
