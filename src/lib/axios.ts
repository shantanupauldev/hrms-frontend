import axios from "axios";
import Cookies from "js-cookie";
import { SERVER_SIDR_API } from "@/config";
import { useAuthStore } from "@/components/store/auth.store";

export const axiosApi = axios.create({
  baseURL: SERVER_SIDR_API,
});

axiosApi.interceptors.request.use((config) => {
  const token = Cookies.get("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      Cookies.remove("auth_token");
      useAuthStore.getState().clearAuth();
      window.location.replace("/auth/login");
    }
    return Promise.reject(error);
  }
);
