import { useState } from "react";

import Spinner from "@/components/ui/Spinner";

import {
  useAllSalaryV2,
  useSendSalarySlipToMailIdV2,
} from "@/hooks/usePayroll";

import { useNavigate } from "@tanstack/react-router";

import {
  useDeleteSalaryByIdV2,
  useDownloadSalaryPdfV2,
} from "@/hooks/useClientHooks";

import {
  Download,
  Mail,
  Trash2,
  Eye,
  ChevronDown,
  Calendar,
  IndianRupee,
} from "lucide-react";
import MailStatusCellV2 from "./MailStatusCellV2";

const AllSalaryV2 = () => {
  const now = new Date();

  const navigate = useNavigate();

  const [sendingSalaryId, setSendingSalaryId] = useState<string | null>(null);

  const payrollDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [month, setMonth] = useState(
    payrollDate.toLocaleString("default", {
      month: "long",
    }),
  );

  const [year, setYear] = useState(payrollDate.getFullYear());

  const { data, isLoading, error } = useAllSalaryV2({
    month,
    year,
  });

  const { mutate: downloadPdf } = useDownloadSalaryPdfV2();

  const { mutate: deleteSalary } = useDeleteSalaryByIdV2();

  const { mutate: sendSalarySlip } = useSendSalarySlipToMailIdV2();

  if (isLoading) return <Spinner />;

  if (error) {
    return (
      <div className="p-8 text-center text-rose-600 bg-rose-50 border border-rose-100 rounded-lg">
        <p className="font-bold uppercase text-xs tracking-widest">
          Failed to load payroll records
        </p>
      </div>
    );
  }

  const rows = data?.data ?? [];

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-slate-200">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Salary Register</h3>

          <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
            {month} {year} Cycles
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            >
              {[
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December",
              ].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              size={16}
            />
          </div>

          <div className="relative">
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-24 pl-8 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            <Calendar
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
          </div>
        </div>
      </div>

      <div className="hidden xl:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-semibold uppercase tracking-wide text-slate-500 border-b border-slate-200">
              <th className="p-4 pl-6">Employee</th>

              <th className="p-4">Dept</th>

              <th className="p-4 text-right">Basic</th>

              <th className="p-4 text-right">HRA</th>

              <th className="p-4 text-right">Flexi</th>

              <th className="p-4 text-right">EPF</th>

              <th className="p-4 text-right">Net Pay</th>

              <th className="p-4 text-center">Actions</th>

              <th className="p-4 pr-6 text-center">Mail Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.map((row: any) => (
              <tr
                key={row.id}
                className="hover:bg-blue-50/30 transition-colors"
              >
                <td className="p-4 pl-6">
                  <div className="font-bold text-slate-800 text-sm">
                    {row.employee.user.fullName}
                  </div>

                  <div className="text-[10px] font-mono text-slate-500">
                    {row.employee.employeeCode}
                  </div>
                </td>

                <td className="p-4">
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold border border-slate-200">
                    {row.employee.department}
                  </span>
                </td>

                <td className="p-4 text-right text-xs font-medium text-slate-700">
                  ₹{Number(row.basic || 0).toLocaleString()}
                </td>

                <td className="p-4 text-right text-xs font-medium text-blue-600">
                  ₹{Number(row.hra || 0).toLocaleString()}
                </td>

                <td className="p-4 text-right text-xs font-medium text-indigo-600">
                  ₹{Number(row.flexiAllowance || 0).toLocaleString()}
                </td>

                <td className="p-4 text-right text-xs font-medium text-emerald-600">
                  ₹{Number(row.epfEmployee || 0).toLocaleString()}
                </td>

                <td className="p-4 text-right text-sm font-semibold text-indigo-700">
                  ₹{Number(row.netPay || 0).toLocaleString()}
                </td>

                <td className="p-4">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() =>
                        navigate({
                          to: `/view-salary/${row.id}`,
                        })
                      }
                      className="p-2 text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() =>
                        downloadPdf({
                          empId: row.id,
                          empName: row.employee.user.fullName,
                          month,
                          year,
                        })
                      }
                      className="p-2 text-slate-400 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      <Download size={16} />
                    </button>

                    <button
                      onClick={() => {
                        setSendingSalaryId(row.id);

                        sendSalarySlip(
                          {
                            salaryId: row.id,
                          },
                          {
                            onSettled: () => setSendingSalaryId(null),
                          },
                        );
                      }}
                      disabled={sendingSalaryId === row.id}
                      className="p-2 text-slate-400 hover:text-blue-600 disabled:opacity-30 cursor-pointer"
                    >
                      <Mail
                        size={16}
                        className={
                          sendingSalaryId === row.id ? "animate-bounce" : ""
                        }
                      />
                    </button>

                    <button
                      onClick={() =>
                        confirm("Delete this salary record?") &&
                        deleteSalary(row.id)
                      }
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>

                <td className="p-4 pr-6">
                  <MailStatusCellV2 salaryId={row.id} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="xl:hidden p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {rows.map((row: any) => {
          const totalEarning =
            Number(row.basic || 0) +
            Number(row.hra || 0) +
            Number(row.flexiAllowance || 0);

          return (
            <div
              key={row.id}
              className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                    <IndianRupee size={20} />
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 leading-none">
                      {row.employee.user.fullName}
                    </h4>

                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-tight">
                      {row.employee.employeeCode} · {row.employee.department}
                    </p>
                  </div>
                </div>

                <MailStatusCellV2 salaryId={row.id} />
              </div>

              <div className="grid grid-cols-2 gap-y-3 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wide">
                    Earnings
                  </span>

                  <span className="text-xs font-bold text-emerald-600">
                    ₹{totalEarning.toLocaleString()}
                  </span>
                </div>

                <div className="flex flex-col text-right">
                  <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wide">
                    EPF
                  </span>

                  <span className="text-xs font-bold text-rose-500">
                    ₹{Number(row.epfEmployee || 0).toLocaleString()}
                  </span>
                </div>

                <div className="col-span-2 pt-2 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-[10px] text-slate-700 font-semibold uppercase tracking-wide">
                    Take Home
                  </span>

                  <span className="text-sm font-semibold text-indigo-700">
                    ₹{Number(row.netPay || 0).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <button
                  onClick={() =>
                    navigate({
                      to: `/view-salary/${row.id}`,
                    })
                  }
                  className="flex items-center justify-center py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 cursor-pointer"
                >
                  <Eye size={16} />
                </button>

                <button
                  onClick={() =>
                    downloadPdf({
                      empId: row.id,
                      empName: row.employee.user.fullName,
                      month,
                      year,
                    })
                  }
                  className="flex items-center justify-center py-2 bg-slate-50 border border-slate-200 rounded-lg text-blue-600 cursor-pointer"
                >
                  <Download size={16} />
                </button>

                <button
                  onClick={() =>
                    sendSalarySlip({
                      salaryId: row.id,
                    })
                  }
                  className="flex items-center justify-center py-2 bg-slate-50 border border-slate-200 rounded-lg text-indigo-600 cursor-pointer"
                >
                  <Mail size={16} />
                </button>

                <button
                  onClick={() => deleteSalary(row.id)}
                  className="flex items-center justify-center py-2 bg-rose-50 border border-rose-100 rounded-lg text-rose-500 cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
        <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
          Total Records: <span className="text-slate-800">{data.total}</span>
        </p>

        <p className="text-[9px] font-bold text-slate-400 italic">
          Payroll Engine v2.0
        </p>
      </div>
    </div>
  );
};

export default AllSalaryV2;
