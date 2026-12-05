import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const getHolidayList = createServerFn({ method: "GET" })
  .validator((data: { year: number }) => {
    if (!data?.year) {
      throw new Error("Year is required");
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

      const res = await api.get(`/holidays/year/${data.year}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unauthorized"
      );
    }
  });

export type CreateHolidayInput = {
  date: string;
  day: string;
  name: string;
  type: "H" | "O";
};

export const createHoliday = createServerFn({ method: "POST" })
  .validator((data: CreateHolidayInput) => {
    if (!data.date) throw new Error("Date is required");
    if (!data.day) throw new Error("Day is required");
    if (!data.name) throw new Error("Holiday name is required");
    if (!data.type) throw new Error("Holiday type is required");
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

      const res = await api.post("/holidays", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to create holiday"
      );
    }
  });
