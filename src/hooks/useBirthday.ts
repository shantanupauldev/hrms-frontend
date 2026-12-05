import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { notify } from "@/lib/notify";
import {
  getBirthdayTemplate,
  getTodayBirthday,
  getUpcomingBirthday,
  sendTestBirthdayWish,
  updateBirthdayTemplate,
  type SendTestBirthdayWishResult,
  type UpdateBirthdayTemplateInput,
} from "@/serverActions/birthdayAction";

export const useTodayBirthday = () => {
  const fetchTodayBirthday = useServerFn(getTodayBirthday);

  return useQuery({
    queryKey: ["fetchTodayBirthday"],
    queryFn: () => fetchTodayBirthday(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpcomingBirthday = () => {
  const fetchUpcomingBirthday = useServerFn(getUpcomingBirthday);

  return useQuery({
    queryKey: ["fetchUpcomingBirthday"],
    queryFn: () => fetchUpcomingBirthday(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useBirthdayTemplate = () => {
  const fetchFn = useServerFn(getBirthdayTemplate);

  return useQuery({
    queryKey: ["birthday-template"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpdateBirthdayTemplate = () => {
  const queryClient = useQueryClient();
  const updateFn = useServerFn(updateBirthdayTemplate);

  return useMutation({
    mutationFn: (data: UpdateBirthdayTemplateInput) => updateFn({ data }),
    onSuccess: () => {
      notify.success("Birthday wish template updated");
      queryClient.invalidateQueries({ queryKey: ["birthday-template"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update birthday template");
    },
  });
};

export const useSendTestBirthdayWish = () => {
  const sendFn = useServerFn(sendTestBirthdayWish);

  return useMutation<SendTestBirthdayWishResult, Error, void>({
    mutationFn: () => sendFn(),
    onSuccess: (data) => {
      if (data.success) {
        notify.success(data.message);
      } else {
        notify.error(data.message);
      }
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to send test birthday email");
    },
  });
};
