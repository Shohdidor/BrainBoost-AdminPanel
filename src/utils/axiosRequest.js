import axios from "axios";
import { ADMIN_URL } from "../apiURL/apiURL";


export const axiosRequest = axios.create ( { 
    baseURL : ADMIN_URL
})

axiosRequest.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("accessToken");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;  
    },
    (error) =>{ 
        return Promise.reject (error);
    }
)