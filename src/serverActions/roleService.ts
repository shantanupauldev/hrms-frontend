import api from "@/lib/api";

export const RoleService = {
  createRole: async (payload: { name: string; description: string }) => {
    const res = await api.post("/access-control/roles", payload);
    return res.data;
  },
  createPermission: async (payload: {
    key: string;
    module: string;
    description: string;
  }) => {
    const res = await api.post("/access-control/permissions", payload);
    return res.data;
  },
  getRoles: async () => {
    const res = await api.get("/access-control/roles");
    return res.data;
  },
  getPermission: async () => {
    const res = await api.get("/access-control/permissions");
    return res.data;
  },
  assignPermissions: async (payload: {
    roleId: number;
    permissionIds: number[];
  }) => {
    const res = await api.post("/access-control/assign-permissions", payload);
    return res.data;
  },
  assignUserRoles: async (payload: {
    userId: number;
    roleIds: number[];
  }) => {
    const res = await api.post(
      "/access-control/assign-user-roles",
      payload
    );
    return res.data;
  },
  getRolePermissions: async (roleId: number) => {
    const res = await api.get(`/access-control/role/${roleId}/permissions`);
    return res.data;
  },
  getUserPermissions: async (userId: number) => {
    const res = await api.get(`/access-control/user-permissions/${userId}`);
    return res.data;
  },
  updatePermission: async ({
    id,
    payload,
  }: {
    id: number;
    payload: {
      key: string;
      module: string;
      description: string;
    };
  }) => {
    const res = await api.patch(
      `/access-control/permissions/${id}`,
      payload,
    );

    return res.data;
  },
  deletePermission: async (id: number) => {
    const res = await api.delete(
      `/access-control/permissions/${id}`,
    );

    return res.data;
  },
  updateRole: async ({
    roleId,
    payload,
  }: {
    roleId: number;
    payload: {
      name: string;
      description: string;
    };
  }) => {
    const { data } = await api.patch(
      `/access-control/roles/${roleId}`,
      payload,
    );
    return data;
  },
  deleteRole: async (roleId: number) => {
    const { data } = await api.delete(
      `/access-control/roles/${roleId}`,
    );
    return data;
  },
};
