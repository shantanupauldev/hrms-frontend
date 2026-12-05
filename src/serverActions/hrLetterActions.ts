import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export type InitiateLetterInput = {
  employeeId: number;
  letterType: "EXPERIENCE" | "NOC";
  gender: "MALE" | "FEMALE";
  issueDate: string;
  customText?: string;
};

export type VerifySendInput = {
  otpId: number;
  otp: string;
};

export const initiateLetter = createServerFn({ method: "POST" })
  .validator((data: InitiateLetterInput) => {
    if (!data.employeeId) throw new Error("Employee ID is required");
    if (!data.letterType) throw new Error("Letter type is required");
    if (!data.gender) throw new Error("Gender is required");
    if (!data.issueDate) throw new Error("Issue date is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.post("/hr-letters/initiate", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });

export const verifySendLetter = createServerFn({ method: "POST" })
  .validator((data: VerifySendInput) => {
    if (!data.otpId) throw new Error("OTP ID is required");
    if (!data.otp) throw new Error("OTP is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.post("/hr-letters/verify-send", data, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });

export const getLetterHistory = createServerFn({ method: "GET" })
  .validator((data?: { employeeId?: number }) => data ?? {})
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/hr-letters/history", {
        headers: { Authorization: `Bearer ${token}` },
        params: data?.employeeId ? { employeeId: data.employeeId } : {},
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });

export const getSignature = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/hr-letters/signature", {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data as {
        exists: boolean;
        base64: string | null;
        mimeType: string | null;
        path: string | null;
      };
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  },
);

export const resendLetter = createServerFn({ method: "POST" })
  .validator((data: { id: number }) => {
    if (!data.id) throw new Error("Letter ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.post(`/hr-letters/resend/${data.id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });
