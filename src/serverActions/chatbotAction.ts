import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const sendChatbotMessage = createServerFn({ method: "POST" })
  .validator((data: { message: string }) => {
    if (!data?.message?.trim()) {
      throw new Error("Message is required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await api.post(
        "/chatbot/query",
        { message: data.message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to reach the assistant",
      );
    }
  });
