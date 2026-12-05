import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const getTodayBirthday = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/birthdays/today", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch today birthday";

      throw new Error(message);
    }
  }
);

export interface BirthdayTemplate {
  id: number;
  subject: string;
  messageBody: string;
  updatedAt: string;
}

export interface UpdateBirthdayTemplateInput {
  subject?: string;
  messageBody?: string;
}

export const getBirthdayTemplate = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const res = await api.get("/birthdays/template", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as BirthdayTemplate;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch birthday template",
      );
    }
  },
);

export const updateBirthdayTemplate = createServerFn({ method: "POST" })
  .validator((data: UpdateBirthdayTemplateInput) => data)
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const res = await api.patch("/birthdays/template", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as BirthdayTemplate;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to update birthday template",
      );
    }
  });

export interface SendTestBirthdayWishResult {
  success: boolean;
  message: string;
  to: string;
  accepted: string[];
  rejected: string[];
  smtpResponse: string | null;
}

export const sendTestBirthdayWish = createServerFn({ method: "POST" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const res = await api.post(
        "/birthdays/template/test",
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      );
      return res.data as SendTestBirthdayWishResult;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to send test birthday email",
      );
    }
  },
);

export const getUpcomingBirthday = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/birthdays/upcoming", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch upcoming birthday";

      throw new Error(message);
    }
  }
);
