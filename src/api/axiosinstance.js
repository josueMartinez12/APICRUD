
import axios from 'axios';


const axiosInstance = axios.create({
    baseURL: 'https://6980ce1d6570ee87d5106932.mockapi.io',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});
export default axiosInstance;