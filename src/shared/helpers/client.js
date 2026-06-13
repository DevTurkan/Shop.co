import axios from 'axios';

const Client = axios.create({
  baseURL: 'https://dummyjson.com/',
  headers: {
    'Content-Type': 'application/json',
  },
  // timeout: 5000,
});

export default Client;

Client.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error),
);

Client.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);
