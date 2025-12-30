import axios from 'axios';

const client = axios.create({
    // baseURL: 'https://your-api-base-url.com',
    baseURL: 'https://dummyjson.com',
});

// Add a request interceptor
client.interceptors.request.use(
    (config) => {
        const url = config.url || '';
        const skipHeader = config.headers && (config.headers['Skip-Auth'] === 'true' || config.headers['Skip-Auth'] === true);
        if (skipHeader || url.includes('/auth/login')) {
            return config;
        }
        const token = localStorage.getItem('token');
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default client;
