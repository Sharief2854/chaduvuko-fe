import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "https://sharief-lms.codegnan.app/api";

const API = axios.create({
    baseURL,
    withCredentials: true,
});

// Request Interceptor
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
API.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                const response = await axios.post(
                    `${baseURL}/auth/refresh-token`,
                    {},
                    {
                        withCredentials: true,
                    }
                );

                const newAccessToken =
                    response.data.accessToken;

                localStorage.setItem(
                    "token",
                    newAccessToken
                );

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return API(originalRequest);
            } catch (refreshError) {
                localStorage.removeItem("token");

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default API;