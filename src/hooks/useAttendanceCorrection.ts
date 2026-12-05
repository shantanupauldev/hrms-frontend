import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { notify } from "@/lib/notify";
import type { CorrectionStatus, SubmitCorrectionInput, CorrectionActionInput } from "@/serverActions/attendanceCorrectionAction";
import {
  actionCorrectionRequest,
  deleteCorrectionRequest,
  getAllCorrectionRequests,
  getCorrectionPenalties,
  getMyCorrectionRequests,
  getTeamCorrectionRequests,
  submitCorrectionRequest,
} from "@/serverActions/attendanceCorrectionAction";
import type { UpdateCorrectionPolicyInput } from "@/serverActions/correctionPolicyAction";
import {
  getCorrectionEmployeeConfigs,
  getCorrectionPolicy,
  updateCorrectionPolicy,
} from "@/serverActions/correctionPolicyAction";
import { CorrectionPolicyService } from "@/services/correctionPolicyService";

export const useSubmitCorrection = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const submitFn = useServerFn(submitCorrectionRequest);

  return useMutation({
    mutationFn: (data: SubmitCorrectionInput) => submitFn({ data }),
    onSuccess: (data: any, variables) => {
      if (data?.penaltyApplied) {
        notify.error(
          `Correction submitted — you've exceeded your correction quota (${data.quota?.weeklyUsed}/${data.quota?.weeklyLimit} this week), a penalty has been added to your payroll.`,
        );
      } else {
        notify.success("Correction request submitted");
      }
      queryClient.invalidateQueries({ queryKey: ["my-corrections", variables.employeeId] });
      onSuccess?.();
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to submit correction request");
    },
  });
};

export const useCorrectionPolicy = () => {
  const fetchFn = useServerFn(getCorrectionPolicy);

  return useQuery({
    queryKey: ["correction-policy"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpdateCorrectionPolicy = () => {
  const queryClient = useQueryClient();
  const updateFn = useServerFn(updateCorrectionPolicy);

  return useMutation({
    mutationFn: (data: UpdateCorrectionPolicyInput) => updateFn({ data }),
    onSuccess: () => {
      notify.success("Correction policy updated");
      queryClient.invalidateQueries({ queryKey: ["correction-policy"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update correction policy");
    },
  });
};

export const useCorrectionEmployeeConfigs = () => {
  const fetchFn = useServerFn(getCorrectionEmployeeConfigs);

  return useQuery({
    queryKey: ["correction-employee-configs"],
    queryFn: () => fetchFn(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useToggleCorrectionEmployeeConfig = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ employeeId, enabled }: { employeeId: number; enabled: boolean }) =>
      CorrectionPolicyService.toggleEmployeeConfig(employeeId, enabled),
    onSuccess: (_, { enabled }) => {
      notify.success(`Correction throttling ${enabled ? "enabled" : "disabled"} for employee`);
      queryClient.invalidateQueries({ queryKey: ["correction-employee-configs"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to update employee config");
    },
  });
};

export const useMyCorrectionRequests = (
  employeeId: number | undefined,
  page = 1,
  limit = 10,
  status?: CorrectionStatus,
  search?: string,
) => {
  const fetchFn = useServerFn(getMyCorrectionRequests);

  return useQuery({
    queryKey: ["my-corrections", employeeId, page, limit, status, search],
    queryFn: () => fetchFn({ data: { employeeId: employeeId!, page, limit, status, search } }),
    enabled: !!employeeId,
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

export const useAllCorrectionRequests = (
  page = 1,
  limit = 10,
  status?: CorrectionStatus,
  employeeId?: number,
  search?: string,
) => {
  const fetchFn = useServerFn(getAllCorrectionRequests);

  return useQuery({
    queryKey: ["all-corrections", page, limit, status, employeeId, search],
    queryFn: () => fetchFn({ data: { page, limit, status, employeeId, search } }),
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

// ─── Admin: view penalty history (independent of payroll) ────────────────────

export const useCorrectionPenalties = (
  page = 1,
  limit = 10,
  employeeId?: number,
  search?: string,
  month?: number,
  year?: number,
) => {
  const fetchFn = useServerFn(getCorrectionPenalties);

  return useQuery({
    queryKey: ["correction-penalties", page, limit, employeeId, search, month, year],
    queryFn: () => fetchFn({ data: { page, limit, employeeId, search, month, year } }),
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

export const useTeamCorrectionRequests = (
  managerId: number | undefined,
  page = 1,
  limit = 10,
  status?: CorrectionStatus,
  search?: string,
) => {
  const fetchFn = useServerFn(getTeamCorrectionRequests);

  return useQuery({
    queryKey: ["team-corrections", managerId, page, limit, status, search],
    queryFn: () => fetchFn({ data: { managerId: managerId!, page, limit, status, search } }),
    enabled: !!managerId,
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

// ─── Delete (PENDING / REJECTED only) ────────────────────────────────────────

export const useDeleteCorrection = () => {
  const queryClient = useQueryClient();
  const deleteFn = useServerFn(deleteCorrectionRequest);

  return useMutation({
    mutationFn: (correctionId: number) => deleteFn({ data: { correctionId } }),
    onSuccess: () => {
      notify.success("Correction request deleted");
      queryClient.invalidateQueries({ queryKey: ["my-corrections"] });
      queryClient.invalidateQueries({ queryKey: ["all-corrections"] });
      queryClient.invalidateQueries({ queryKey: ["team-corrections"] });
    },
    onError: (error: any) => {
      notify.error(error?.message || "Failed to delete correction request");
    },
  });
};

export const useCorrectionAction = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();
  const actionFn = useServerFn(actionCorrectionRequest);

  return useMutation({
    mutationFn: (data: CorrectionActionInput) => actionFn({ data }),
    onSuccess: (_, variables) => {
      const label = variables.status === "APPROVED" ? "approved" : "rejected";
      notify.success(`Correction request ${label}`);
      queryClient.invalidateQueries({ queryKey: ["all-corrections"] });
      queryClient.invalidateQueries({ queryKey: ["team-corrections"] });
      queryClient.invalidateQueries({ queryKey: ["my-corrections"] });
      onSuccess?.();
    },
    onError: (error: any) => {
      notify.error(error?.message || "Action failed");
    },
  });
};
