import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const getAlltemplate = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/internship-templates", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res?.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Unauthorized";

      throw new Error(message);
    }
  }
);