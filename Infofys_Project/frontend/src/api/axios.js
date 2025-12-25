import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["X-Auth-Token"] = token;
  }
  return config;
});


// 🔥 RESPONSE INTERCEPTOR (IMPORTANT)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.clear();
      window.location.href = "/auth"; // redirect to login page
    }
    return Promise.reject(error);
  }
);

export default api;
