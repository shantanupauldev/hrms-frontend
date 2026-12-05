import axios from "axios";
import Cookies from "js-cookie";
import { redirect } from "@tanstack/react-router";
import { SERVER_SIDR_API } from "@/config";

const api = axios.create({
  baseURL: SERVER_SIDR_API,
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    const token = Cookies.get("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      throw redirect({ to: "/auth/login" });
    }
    return Promise.reject(error);
  }
);

export default api;
