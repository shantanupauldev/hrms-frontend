import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import Cookies from "js-cookie";
import { notify } from "@/lib/notify";
import { ForgotPassword, logoutApi, ResetPassword } from "@/services/authService";
import { useAuthStore } from "@/components/store/auth.store";
import {
  getDevicePolicy,
  updateDevicePolicy,
  getDeviceUserConfigs,
  updateDeviceUserConfig,
  type UpdateDevicePolicyInput,
} from "@/serverActions/devicePolicyAction";

export const useLogout = () => {
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      Cookies.remove("auth_token");
      clearAuth();
      queryClient.clear();
      navigate({ to: "/auth/login" });
    },
    onError: () => {
      // Best-effort: clear local state and redirect even if the API call fails
      Cookies.remove("auth_token");
      clearAuth();
      queryClient.clear();
      navigate({ to: "/auth/login" });
    },
  });
};

export const useResetPassword = (onSuccessCallback?: () => void) => {
  return useMutation({
    mutationFn: ResetPassword,

    onSuccess: () => {
      notify.success("Password reset successfully");
      onSuccessCallback?.();
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to reset password";

      notify.error(message);
    },
  });
};

export const useForgotPassword = (
  onSuccessCallback?: () => void
) => {
  return useMutation({
    mutationFn: ForgotPassword,

    onSuccess: (data) => {
      notify.success(data?.message || "Reset link sent successfully");
      onSuccessCallback?.();
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to send reset link";

      notify.error(message);
    },
  });
};

export const useDevicePolicy = () => {
  const fetchFn = useServerFn(getDevicePolicy);

  return useQuery({
    queryKey: ["device-policy"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpdateDevicePolicy = () => {
  const queryClient = useQueryClient();
  const updateFn = useServerFn(updateDevicePolicy);

  return useMutation({
    mutationFn: (data: UpdateDevicePolicyInput) => updateFn({ data }),
    onSuccess: () => {
      notify.success("Device restriction policy updated");
      queryClient.invalidateQueries({ queryKey: ["device-policy"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update device policy");
    },
  });
};

export const useDeviceUserConfigs = () => {
  const fetchFn = useServerFn(getDeviceUserConfigs);

  return useQuery({
    queryKey: ["device-user-configs"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

export const useToggleDeviceUserConfig = () => {
  const queryClient = useQueryClient();
  const updateFn = useServerFn(updateDeviceUserConfig);

  return useMutation({
    mutationFn: ({ userId, enabled }: { userId: number; enabled: boolean }) =>
      updateFn({ data: { userId, enabled } }),
    onSuccess: (_, { enabled }) => {
      notify.success(`Device restriction ${enabled ? "enabled" : "disabled"} for user`);
      queryClient.invalidateQueries({ queryKey: ["device-user-configs"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update user device config");
    },
  });
};
