import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getShifts } from "@/serverActions/shiftAction";
import type { ShiftInput } from "@/serverActions/shiftAction";
import { ShiftService } from "@/services/shiftService";
import { notify } from "@/lib/notify";

export const useShifts = () => {
  const fetchFn = useServerFn(getShifts);

  return useQuery({
    queryKey: ["shifts"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useCreateShift = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ShiftInput) => ShiftService.create(data),
    onSuccess: () => {
      notify.success("Shift created successfully");
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
    onError: (error: any) => {
      notify.error(error?.response?.data?.message || error?.message || "Failed to create shift");
    },
  });
};

export const useUpdateShift = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<ShiftInput> }) =>
      ShiftService.update(id, data),
    onSuccess: () => {
      notify.success("Shift updated successfully");
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
    onError: (error: any) => {
      notify.error(error?.response?.data?.message || error?.message || "Failed to update shift");
    },
  });
};

export const useDeleteShift = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => ShiftService.delete(id),
    onSuccess: () => {
      notify.success("Shift deleted");
      queryClient.invalidateQueries({ queryKey: ["shifts"] });
    },
    onError: (error: any) => {
      notify.error(error?.response?.data?.message || error?.message || "Failed to delete shift");
    },
  });
};
