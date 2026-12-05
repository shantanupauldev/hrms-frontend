import { notify } from "@/lib/notify";
import { EmpService } from "@/services/EmpService";
import { HolidayService } from "@/services/HolidayService";
import { PayrollService } from "@/services/PayrollServices";
import { AttendanceService } from "@/services/AttendanceService";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteHoliday = (year: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: HolidayService.deleteHolidayById,

    onSuccess: () => {
      notify.success("Holiday deleted successfully");

      queryClient.invalidateQueries({
        queryKey: ["holidaylist", "year", year],
      });
    },

    onError: () => {
      notify.error("Failed to delete holiday");
    },
  });
};

export const useUploadHolidayExcel = (year: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: HolidayService.uploadHolidayExcel,

    onSuccess: () => {
      notify.success("Excel uploaded successfully");

      queryClient.invalidateQueries({
        queryKey: ["holidaylist", "year", year],
      });
    },

    onError: () => {
      notify.error("Failed to upload Excel");
    },
  });
};

export const useUpdateHoliday = (year: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: {
        date?: string;
        day?: string;
        name?: string;
        type?: "H" | "O";
      };
    }) => HolidayService.updateHolidaybyId(id, payload),

    onSuccess: () => {
      notify.success("Holiday updated successfully");

      queryClient.invalidateQueries({
        queryKey: ["holidaylist", "year", year],
      });
    },

    onError: () => {
      notify.error("Failed to update holiday");
    },
  });
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: any }) =>
      EmpService.update(id, payload),

    onSuccess: () => {
      notify.success("Employee updated successfully");

      queryClient.invalidateQueries({
        queryKey: ["emp-list"],
      });

      queryClient.invalidateQueries({
        queryKey: ["employees-by-id"],
        exact: false,
      });
       queryClient.invalidateQueries({
        queryKey: ["template-list"],
      });
       queryClient.invalidateQueries({
        queryKey: ["employees-list"],
      });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to update employee");
    },
  });
};

type DownloadSalaryPdfInput = {
  empId: number;
  empName: string;
  month: string;
  year: number;
};

export const useDownloadSalaryPdf = () => {
  return useMutation({
    mutationFn: ({ empId }: DownloadSalaryPdfInput) =>
      PayrollService.downloadSalaryPdf(empId),

    onSuccess: (blob, variables: DownloadSalaryPdfInput) => {
      const { empName, month, year } = variables;

      const safeName = empName.replace(/\s+/g, "_");

      const fileName = `Salary_Slip_${safeName}_${month}_${year}.pdf`;

      const url = window.URL.createObjectURL(
        new Blob([blob], { type: "application/pdf" })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      notify.success("Salary slip downloaded successfully");
    },

    onError: () => {
      notify.error("Failed to download salary slip");
    },
  });
};

export const useDeleteSalaryById = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => PayrollService.deleteSalaryById(id),

    onSuccess: (_, id) => {
      notify.success(`Salary record deleted successfully`);

      queryClient.invalidateQueries({
        queryKey: ["payroll"],
      });
    },

    onError: () => {
      notify.error("Failed to delete salary record");
    },
  });
};

export const useDeleteSalaryByIdV2 = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => PayrollService.deleteSalaryByIdV2(id),

    onSuccess: (_, id) => {
      notify.success(`Salary record deleted successfully`);
      queryClient.invalidateQueries({
        queryKey: ["payroll"],
      });
    },

    onError: () => {
      notify.error("Failed to delete salary record");
    },
  });
};

export const useDownloadSalaryPdfV2 = () => {
  return useMutation({
    mutationFn: ({ empId }: DownloadSalaryPdfInput) =>
      PayrollService.downloadSalaryPdfV2(empId),

    onSuccess: (blob, variables: DownloadSalaryPdfInput) => {
      const { empName, month, year } = variables;

      const safeName = empName.replace(/\s+/g, "_");

      const fileName = `Salary_Slip_${safeName}_${month}_${year}.pdf`;

      const url = window.URL.createObjectURL(
        new Blob([blob], { type: "application/pdf" })
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      notify.success("Salary slip downloaded successfully");
    },

    onError: () => {
      notify.error("Failed to download salary slip");
    },
  });
};

export const useDownloadMonthlyAttendanceReport = () => {
  return useMutation({
    mutationFn: (variables: {
      month: number;
      year: number;
      format: "excel" | "pdf";
      employeeId?: number;
      employeeName?: string;
    }) =>
      AttendanceService.downloadMonthlyReport({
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
      const fileName = `Attendance_Report_${safeName}Monthly_${year}_${month}.${ext}`;

      const url = window.URL.createObjectURL(new Blob([blob], { type: mimeType }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Monthly attendance report downloaded successfully");
    },
    onError: () => {
      notify.error("Failed to download monthly attendance report");
    },
  });
};

export const useDownloadYearlyAttendanceReport = () => {
  return useMutation({
    mutationFn: (variables: {
      year: number;
      format: "excel" | "pdf";
      employeeId?: number;
      employeeName?: string;
    }) =>
      AttendanceService.downloadYearlyReport({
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
      const fileName = `Attendance_Report_${safeName}Yearly_${year}.${ext}`;

      const url = window.URL.createObjectURL(new Blob([blob], { type: mimeType }));
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Yearly attendance report downloaded successfully");
    },
    onError: () => {
      notify.error("Failed to download yearly attendance report");
    },
  });
};

export const useDownloadMonthlyGridExcel = () => {
  return useMutation({
    mutationFn: (variables: {
      month?: number;
      year?: number;
      startDate?: string;
      endDate?: string;
      employeeId?: number;
      employeeName?: string;
    }) =>
      AttendanceService.downloadMonthlyGridExcel({
        month: variables.month,
        year: variables.year,
        startDate: variables.startDate,
        endDate: variables.endDate,
        employeeId: variables.employeeId,
      }),
    onSuccess: (blob, variables) => {
      const { month, year, startDate, endDate, employeeName } = variables;
      const label = startDate && endDate
        ? `${startDate}_to_${endDate}`
        : month && year
          ? `${month}_${year}`
          : `${year}`;
      const safeName = employeeName ? `_${employeeName.replace(/\s+/g, "_")}` : "";
      const url = window.URL.createObjectURL(
        new Blob([blob], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = `Attendance_Register${safeName}_${label}.xlsx`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      notify.success("Attendance register downloaded successfully");
    },
    onError: () => {
      notify.error("Failed to download the attendance register");
    },
  });
};