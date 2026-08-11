import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Attaches whichever token is present (user or admin) to every request
api.interceptors.request.use((config) => {
  const userToken = localStorage.getItem("userToken");
  const adminToken = localStorage.getItem("adminToken");
  const token = config.asAdmin ? adminToken : userToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
