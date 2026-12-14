import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

axiosInstance.interceptors.request.use((config)=>{
    const token = sessionStorage.getItem("token");


    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});



axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const isLoginRequest = error.config?.url?.includes("/auth/login");
        const token = sessionStorage.getItem("token");

        if (
            error.response?.status === 401 &&
            token &&
            !isLoginRequest
        ) {
            sessionStorage.removeItem("token");
            window.location.href = "/login";
        }

        return Promise.reject(error);
    }
);


export default axiosInstance;