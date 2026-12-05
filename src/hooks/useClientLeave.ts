import { notify } from "@/lib/notify";
import { LeaveService } from "@/services/LeaveService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateLeave = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: any }) =>
      LeaveService.updateLeave(id, payload),

    onSuccess: () => {
      notify.success("Leave updated successfully");

      queryClient.invalidateQueries({ queryKey: ["emp-list"] });
      queryClient.invalidateQueries({ queryKey: ["leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["emp-leave-balance"] });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to update leave");
    },
  });
};

export const useActionLeave = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: any }) =>
      LeaveService.ActionLeaves(id, payload),

    onSuccess: () => {
      notify.success("Leave action updated");
      queryClient.invalidateQueries({ queryKey: ["leaves-history"] });
      queryClient.invalidateQueries({ queryKey: ["all-my-leaves"] });
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to update leave action";

      notify.error(message);
    },
  });
};

export const useDownloadMonthlyLeaveReport = () => {
  return useMutation({
    mutationFn: (variables: {
      month: number;
      year: number;
      format: "excel" | "pdf";
      employeeId?: number;
      employeeName?: string;
    }) =>
      LeaveService.downloadMonthlyReport({
        month: variables.month,
        year: variables.year,
        format: variables.format,
        employeeId: variables.employeeId,
      }),
    onSuccess: (blob, variables) => {
      const { month, year, format, employeeName } = variables;
      const mimeType =
        format === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";
      const ext = format === "excel" ? "xlsx" : "pdf";
      const safeName = employeeName ? `${employeeName.replace(/\s+/g, "_")}_` : "";
      const fileName = `Leave_Report_${safeName}Monthly_${year}_${month}.${ext}`;

      const url = window.URL.createObjectURL(new Blob([blob], { type: mimeType }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Monthly leave report downloaded successfully");
    },
    onError: () => {
      notify.error("Failed to download monthly leave report");
    },
  });
};

export const useDownloadYearlyLeaveReport = () => {
  return useMutation({
    mutationFn: (variables: {
      year: number;
      format: "excel" | "pdf";
      employeeId?: number;
      employeeName?: string;
    }) =>
      LeaveService.downloadYearlyReport({
        year: variables.year,
        format: variables.format,
        employeeId: variables.employeeId,
      }),
    onSuccess: (blob, variables) => {
      const { year, format, employeeName } = variables;
      const mimeType =
        format === "excel"
          ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          : "application/pdf";
      const ext = format === "excel" ? "xlsx" : "pdf";
      const safeName = employeeName ? `${employeeName.replace(/\s+/g, "_")}_` : "";
      const fileName = `Leave_Report_${safeName}Yearly_${year}.${ext}`;

      const url = window.URL.createObjectURL(new Blob([blob], { type: mimeType }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Yearly leave report downloaded successfully");
    },
    onError: () => {
      notify.error("Failed to download yearly leave report");
    },
  });
};
