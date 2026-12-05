import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getHolidayList } from "@/serverActions/holidayAction";
import { createHoliday } from "@/serverActions/holidayAction";
import { notify } from "@/lib/notify";

export const useHolidayList = (year: number) => {
  const fetchHolidayList = useServerFn(getHolidayList);

  return useQuery({
    queryKey: ["holidaylist", "year", year],
    queryFn: () => fetchHolidayList({ data: { year } }),
    enabled: !!year,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useCreateHoliday = (year: number) => {
  const queryClient = useQueryClient();
  const createHolidayFn = useServerFn(createHoliday);

  return useMutation({
    mutationFn: (payload: {
      date: string;
      day: string;
      name: string;
      type: "H" | "O";
    }) =>
      createHolidayFn({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Holiday created successfully");

      // 🔄 refresh holiday list for the year
      queryClient.invalidateQueries({
        queryKey: ["holidaylist", "year", year],
      });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to create holiday");
    },
  });
};

