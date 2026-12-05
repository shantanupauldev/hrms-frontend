import { useMutation } from "@tanstack/react-query";
import { notify } from "@/lib/notify";
import { PayrollService } from "@/services/PayrollServices";

export const useDownloadSalarySlip = () => {
  return useMutation({
    mutationFn: ({
      salaryId,
      month,
      year,
    }: {
      salaryId: number;
      month: string;
      year: number;
    }) => PayrollService.downloadMySalarySlip(salaryId),

    onSuccess: (blob, variables) => {
      const { salaryId, month, year } = variables;

      const url = window.URL.createObjectURL(
        new Blob([blob], { type: "application/pdf" }),
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = `salary-slip-${month}-${year}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Salary slip downloaded");
    },

    onError: () => {
      notify.error("Failed to download salary slip");
    },
  });
};

export const useDownloadSalarySlipV2 = () => {
  return useMutation({
    mutationFn: ({
      salaryId,
      month,
      year,
    }: {
      salaryId: number;
      month: string;
      year: number;
    }) => PayrollService.downloadMySalarySlipV2(salaryId),

    onSuccess: (blob, variables) => {
      const { salaryId, month, year } = variables;

      const url = window.URL.createObjectURL(
        new Blob([blob], { type: "application/pdf" }),
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = `salary-slip-${month}-${year}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Salary slip downloaded");
    },

    onError: () => {
      notify.error("Failed to download salary slip");
    },
  });
};
