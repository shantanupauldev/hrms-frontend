import {
  getEmployeesByTeam,
  getManagers,
  getSelfProfile,
  type ManagersFilter,
} from "@/serverActions/userActions";
import { userList } from "@/serverActions/userActions";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createEmployee,
  getEmployeesById,
  getEmployeesList,
  getManagersList,
  userEmployees,
  userEmployeesActive,
  type EmployeesListFilter,
} from "@/serverActions/empAction";
import { notify } from "@/lib/notify";

export const useTeam = (teamId: any) => {
  const fetchEmployees = useServerFn(getEmployeesByTeam);

  return useQuery({
    queryKey: ["employees", "team", teamId],
    queryFn: () => fetchEmployees({ data: { teamId } }),
    enabled: !!teamId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useAllUserList = (filters: {
  page: number;
  limit: number;
  search?: string;
  role?: string;
  bloodGroup?: string;
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
}) => {
  const getUsers = useServerFn(userList);

  return useQuery({
    queryKey: ["users", filters],
    queryFn: () => getUsers({ data: filters }),
    placeholderData: (prev) => prev,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

export const useSelfProfile = () => {
  const getProfile = useServerFn(getSelfProfile);
  return useQuery({
    queryKey: ["profile"],
    queryFn: () => getProfile(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useManagersProfile = (filters?: ManagersFilter) => {
  const getManagersProfile = useServerFn(getManagers);
  return useQuery({
    queryKey: ["manager-profile", filters],
    queryFn: () => getManagersProfile({ data: filters ?? {} }),
    staleTime: 1000 * 60 * 5,
    retry: 1,
    placeholderData: (prev) => prev,
  });
};

export const useEmpList = () => {
  const getEmpList = useServerFn(userEmployees);
  return useQuery({
    queryKey: ["emp-list"],
    queryFn: () => getEmpList(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useEmployeesList = (
  filters?: EmployeesListFilter,
  options?: { enabled?: boolean },
) => {
  const fetchList = useServerFn(getEmployeesList);
  return useQuery({
    queryKey: ["employees-list", filters],
    queryFn: () => fetchList({ data: filters ?? {} }),
    enabled: options?.enabled ?? true,
    staleTime: 1000 * 60 * 5,
    retry: 1,
    placeholderData: (prev) => prev,
  });
};

export const useEmpActiveList = ({
  status = "Active",
  search = "",
}: {
  status?: string;
  search?: string;
} = {}) => {
  const getEmpListActive = useServerFn(userEmployeesActive);

  return useQuery({
    queryKey: ["emp-list-active", status, search],

    queryFn: () =>
      getEmpListActive({
        data: {
          status,
          search,
        },
      }),

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};

export const useEmpById = (empid: any) => {
  const fetchEmployeesNyId = useServerFn(getEmployeesById);

  return useQuery({
    queryKey: ["employees-by-id", "empid", empid],
    queryFn: () => fetchEmployeesNyId({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useManagersList = () => {
  const fetchManagers = useServerFn(getManagersList);
  return useQuery({
    queryKey: ["managers-list"],
    queryFn: () => fetchManagers(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();
  const createEmployeeFn = useServerFn(createEmployee);

  return useMutation({
    mutationFn: (payload: any) =>
      createEmployeeFn({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Employee created successfully");
      queryClient.invalidateQueries({
        queryKey: ["emp-list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["employees-list"],
      });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to create employee");
    },
  });
};
