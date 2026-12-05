import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getWeekends, setWeekends } from "@/serverActions/weekendAction";
import { notify } from "@/lib/notify";

export const useSetWeekends = () => {
  const queryClient = useQueryClient();
  const setWeekendsFn = useServerFn(setWeekends);
  return useMutation({
    mutationFn: (payload: { days: string[] }) =>
      setWeekendsFn({
        data: payload,
      }),
    onSuccess: async () => {
      notify.success("Weekend updated successfully");
      await queryClient.invalidateQueries({
        queryKey: ["weekends"],
      });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update weekends");
    },
  });
};

export const useWeekends = () => {
  const getWeekendsFn = useServerFn(getWeekends);

  return useQuery({
    queryKey: ["weekends"],
    queryFn: () => getWeekendsFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
