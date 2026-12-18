import axios from "axios";

// Create a pre-configured Axios instance
// Using JSONPlaceholder as a free mock REST API so you can test immediately
const axiosClient = axios.create({
  baseURL: "https://typicode.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR: Runs before every API call leaves the browser
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// RESPONSE INTERCEPTOR: Runs whenever a response or error returns from the server
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired or invalid -> clear storage and redirect to login
      localStorage.removeItem("accessToken");
      // In Phase 3, we'll handle clean router redirects here
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
