import { queryClient } from "@/lib/react-query";
import { RoleService } from "@/serverActions/roleService";
import { useMutation, useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useCreateRole = () => {
  return useMutation({
    mutationFn: RoleService.createRole,

    onSuccess: () => {
      toast.success("Role created successfully");
      queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },

    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create role");
    },
  });
};

export const useCreatePermission = () => {
  return useMutation({
    mutationFn: RoleService.createPermission,

    onSuccess: () => {
      toast.success("Permission created successfully");
      queryClient.invalidateQueries({
        queryKey: ["permissions"],
        exact: false,
      });
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || "Failed to create permission",
      );
    },
  });
};

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: RoleService.getRoles,
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetPermission = () => {
  return useQuery({
    queryKey: ["permissions"],
    queryFn: RoleService.getPermission,
    staleTime: 1000 * 60 * 5,
  });
};

export const useAssignPermissions = () => {
  return useMutation({
    mutationFn: RoleService.assignPermissions,

    onSuccess: (_res, variables) => {
      toast.success("Permissions assigned successfully");
      queryClient.invalidateQueries({
        queryKey: ["role-permissions", variables.roleId],
      });

      queryClient.invalidateQueries({
        queryKey: ["user-permissions"],
        exact: false,
      });

      queryClient.invalidateQueries({
        queryKey: ["permissions"],
      });

      queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to assign permissions",
      );
    },
  });
};

export const useAssignUserRoles = () => {
  return useMutation({
    mutationFn: RoleService.assignUserRoles,

    onSuccess: (_res, variables) => {
      toast.success("Roles assigned successfully");

      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      queryClient.invalidateQueries({
        queryKey: ["user-permissions", variables.userId],
      });

      // OPTIONAL → refresh all permission viewers everywhere
      queryClient.invalidateQueries({
        queryKey: ["user-permissions"],
        exact: false,
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
        "Failed to assign roles",
      );
    },
  });
};

export const useRolePermissions = (roleId?: number) => {
  return useQuery({
    queryKey: ["role-permissions", roleId],
    queryFn: () => RoleService.getRolePermissions(roleId!),
    enabled: !!roleId,
  });
};

export const useUserPermissions = (userId?: number) => {
  return useQuery({
    queryKey: ["user-permissions", userId],
    queryFn: () => RoleService.getUserPermissions(userId!),
    enabled: !!userId,
    staleTime: 1000 * 60 * 10,
  });
};

export const useUpdatePermission = () => {
  return useMutation({
    mutationFn: RoleService.updatePermission,

    onSuccess: () => {
      toast.success("Permission updated");

      queryClient.invalidateQueries({
        queryKey: ["permissions"],
      });
    },

    onError: () => toast.error("Update failed"),
  });
};

export const useDeletePermission = () => {
  return useMutation({
    mutationFn: RoleService.deletePermission,

    onSuccess: () => {
      toast.success("Permission deleted");

      queryClient.invalidateQueries({
        queryKey: ["permissions"],
      });
    },

    onError: () => toast.error("Delete failed"),
  });
};

export const useUpdateRole = () => {
  return useMutation({
    mutationFn: RoleService.updateRole,

    onSuccess: () => {
      toast.success("Role updated");
      queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },

    onError: () => {
      toast.error("Failed to update role");
    },
  });
};

export const useDeleteRole = () => {
  return useMutation({
    mutationFn: RoleService.deleteRole,

    onSuccess: () => {
      toast.success("Role deleted");
      queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },

    onError: () => {
      toast.error("Failed to delete role");
    },
  });
};