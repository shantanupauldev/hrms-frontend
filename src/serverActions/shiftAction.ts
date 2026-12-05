import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export interface Shift {
  id: number;
  name: string;
  clockInStart: number;
  punctualIn: number;
  halfDayCutoff: number;
  punctualOut: number;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShiftInput {
  name: string;
  clockInStart: number;
  punctualIn: number;
  halfDayCutoff: number;
  punctualOut: number;
  isDefault?: boolean;
  isActive?: boolean;
}

export const getShifts = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const token = getAuthToken(getRequestHeaders().get("cookie"));
    if (!token) throw new Error("Authentication required");

    const res = await api.get("/shifts", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data as Shift[];
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || error?.message || "Failed to fetch shifts",
    );
  }
});
