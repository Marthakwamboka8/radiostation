import axios from "axios";

// Attach the admin token to every request that goes to our own API
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  const apiUrl = process.env.REACT_APP_API_URL;

  if (token && apiUrl && config.url && config.url.startsWith(apiUrl)) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// If the admin token expires or is rejected, send the admin back to sign-in
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || "";

    if (
      error.response?.status === 401 &&
      localStorage.getItem("adminToken") &&
      !url.includes("/api/auth/login")
    ) {
      localStorage.removeItem("admin");
      localStorage.removeItem("adminToken");
      window.location.href = "/signin";
    }

    return Promise.reject(error);
  }
);
