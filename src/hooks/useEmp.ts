import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { EmpService } from "@/services/EmpService";
import { notify } from "@/lib/notify";
import { getUserById } from "@/serverActions/userActions";
import { useServerFn } from "@tanstack/react-start";
import { GetUserSelfEmployees } from "@/serverActions/empAction";

export const useCreateEmp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: EmpService.createEmployee,

    onSuccess: () => {
      notify.success("Employee created successfully");
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["managers"] });
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Failed to create employee";

      notify.error(message);
    },
  });
};

export const useUserById = (userId: any) => {
  const fetchUserById = useServerFn(getUserById);
  return useQuery({
    queryKey: ["user-by-id", "user", userId],
    queryFn: () => fetchUserById({ data: { userId } }),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export type SelfEmployeeResponse = {
  user: {
    id: number;
    fullName: string;
    email: string;
  };

  employee: {
    id: number;
    employeeCode: string;
    department: string;
    designation: string;
    employeeType: string;
    employmentStatus: string;
    dateOfJoining: string;
    dateOfBirthday: string;
    relievingDate: string | null;
    officialEmail: string;
    location: string;
    bankName: string;
    bankAccount: string;
    pfId: string;
    panCard: string;
    aadharNo: string;

    user: {
      phone: string;
      address: string;
      bloodGroup: string;
      updatedAt: string;
    };

    createdAt: string;
  };

  roles: string[];
};

// EMP ONLY
export const useSelfEmpDetails = () => {
  const fetchSelfEmpDetails = useServerFn(GetUserSelfEmployees);
  return useQuery<SelfEmployeeResponse>({
    queryKey: ["fetchSelfEmpDetails",],
    queryFn: () => fetchSelfEmpDetails(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

