import axios from "axios";
import { SERVER_SIDR_API } from "@/config";

const serverApi = axios.create({
  baseURL: SERVER_SIDR_API,
  timeout: 30000,
});

serverApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      return Promise.reject(Object.assign(new Error("AUTH_ERROR"), { isAuthError: true }));
    }
    return Promise.reject(error);
  }
);

export default serverApi;
