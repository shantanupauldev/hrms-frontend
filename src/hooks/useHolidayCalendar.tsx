import { useQuery } from "@tanstack/react-query";
import {
    getHolidayCalendar,
    getHolidayStats,
    getHolidaySummary,
} from "@/serverActions/holiday";

export const useHolidayCalendar = (year: number) =>
    useQuery({
        queryKey: ["holiday-calendar", year],
        queryFn: () => getHolidayCalendar({ data: { year } }),
    });

export const useHolidayStats = (year: number) =>
    useQuery({
        queryKey: ["holiday-stats", year],
        queryFn: () => getHolidayStats({ data: { year } }),
    });

export const useHolidaySummary = (year: number) =>
    useQuery({
        queryKey: ["holiday-summary", year],
        queryFn: () => getHolidaySummary({ data: { year } }),
    });