// Export endpoints
// export * from "./Auth/endpoints";

import { BASE_URL } from "@/configs";
import axios from "axios";
import { getTokenFromCookie } from "@/utils/auth";

const apiService = axios.create({
  baseURL: BASE_URL,
});

// Add request interceptor to include token and dynamic content type
apiService.interceptors.request.use((config) => {
  const token = getTokenFromCookie();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Set dynamic Content-Type based on data type
  if (config.data instanceof FormData) {
    // For FormData, let axios set the Content-Type with boundary
    delete config.headers['Content-Type'];
  } else if (config.data && typeof config.data === 'object') {
    // For JSON data, set application/json
    config.headers['Content-Type'] = 'application/json';
  } else {
    // Default to application/json
    config.headers['Content-Type'] = 'application/json';
  }
  
  return config;
});

apiService.interceptors.response.use(
  (response) => response, // Return the response as is
  (error) => {
    return Promise.reject(error?.response?.data);
  }
);

export default apiService;
