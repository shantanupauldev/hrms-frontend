import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const setWeekends = createServerFn({
  method: "POST",
})
  .validator((data: { days: string[] }) => {
    if (!data?.days || !Array.isArray(data.days) || data.days.length === 0) {
      throw new Error("Weekend days are required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const token = getAuthToken(headers.get("cookie"));
      if (!token) {
        throw new Error("Authentication required");
      }
      const res = await api.post("/weekends", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to set weekends",
      );
    }
  });

export const getWeekends = createServerFn({
  method: "GET",
}).handler(async () => {
  try {
    const headers = getRequestHeaders();
    const token = getAuthToken(headers.get("cookie"));
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await api.get("/weekends", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        error?.message ||
        "Failed to fetch weekends",
    );
  }
});
