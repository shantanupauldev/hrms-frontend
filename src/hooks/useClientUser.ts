import { notify } from "@/lib/notify";
import { UserServices } from "@/services/UserService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useUpdateUserRoles = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, roles }: { id: number; roles: any }) =>
      UserServices.updateRoles(id, roles),

    onSuccess: () => {
      notify.success("Roles updated successfully");

      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["user"] });
    },

    onError: () => notify.error("Failed to update roles"),
  });
};

export const useResetDiviceId = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id}: { id: number}) =>
      UserServices.resetDiviceId(id),

    onSuccess: () => {
      notify.success("Divice Id reset successfully");

      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["user"] });
    },

    onError: () => notify.error("Failed to reset divice id"),
  });
};

export const useUpdateSelf = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: any) => UserServices.updateSelf(data),

    onSuccess: () => {
      notify.success("Profile updated");
      qc.invalidateQueries({ queryKey: ["profile", "self"] });
       qc.invalidateQueries({ queryKey: ["profile"] });
    },

    onError: () => notify.error("Failed to update profile"),
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (payload: any) => UserServices.updatePassword(payload),

    onSuccess: () => notify.success("Password updated"),
    onError: () => notify.error("Failed to change password"),
  });
};

// UPDATE USER PASSWORD (ADMIN / HR / SUPER ADMIN)
export const useUpdatePasswordByAdmin = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: { newPassword: string };
    }) => UserServices.updatePasswordByAdmin(payload, id),

    onSuccess: () => {
      notify.success("Password updated successfully");

      qc.invalidateQueries({ queryKey: ["users"] });
      qc.invalidateQueries({ queryKey: ["user"] });
    },

    onError: () => notify.error("Failed to update password"),
  });
};

export const useUserDevices = (userId: number | null) =>
  useQuery({
    queryKey: ["user-devices", userId],
    queryFn: () => UserServices.getDevices(userId as number),
    enabled: userId !== null,
  });

export const useResetUserDevice = (userId: number) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (deviceRowId: number) =>
      UserServices.resetDevice(userId, deviceRowId),
    onSuccess: () => {
      notify.success("Device reset successfully");
      qc.invalidateQueries({ queryKey: ["user-devices", userId] });
    },
    onError: () => notify.error("Failed to reset device"),
  });
};
