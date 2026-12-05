import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const getHolidayCalendar = createServerFn({ method: "GET" })
    .validator((data: { year: number }) => {
        if (!data.year) throw new Error("Year required");
        return data;
    })
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            const res = await api.get(`/holidays/calendar/${data.year}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            return res.data;
        } catch (error: any) {
            throw new Error(error?.message || "Failed to fetch calendar");
        }
    });

export const getHolidayStats = createServerFn({ method: "GET" })
    .validator((data: { year: number }) => data)
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            const res = await api.get(`/holidays/stats/${data.year}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            return res.data;
        } catch (error: any) {
            throw new Error(error?.message || "Failed to fetch stats");
        }
    });

export const getHolidaySummary = createServerFn({ method: "GET" })
    .validator((data: { year: number }) => data)
    .handler(async ({ data }) => {
        try {
            const headers = getRequestHeaders();
            const token = getAuthToken(headers.get("cookie"));

            const res = await api.get(`/holidays/summary/${data.year}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            return res.data;
        } catch (error: any) {
            throw new Error(error?.message || "Failed to fetch summary");
        }
    });