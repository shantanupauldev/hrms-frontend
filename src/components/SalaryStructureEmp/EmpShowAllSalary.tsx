import { useState } from "react";
import { Calendar, Download, IndianRupee, Receipt, Clock } from "lucide-react";

import Spinner from "@/components/ui/Spinner";

import { useGetMySalaryEmpOnlyV2 } from "@/hooks/usePayroll";
import { useDownloadSalarySlipV2 } from "@/hooks/useClientPayroll";

const currency = (value: string | number) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const EmpShowAllSalary = () => {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const { data, isPending } = useGetMySalaryEmpOnlyV2();
  const { mutate: downloadSlip } = useDownloadSalarySlipV2();

  if (isPending) return <Spinner />;

  const years = data?.years || [];

  const handleDownload = (salary: any) => {
    setDownloadingId(salary.id);
    downloadSlip(
      { salaryId: salary.id, month: salary.month, year: salary.year },
      { onSettled: () => setDownloadingId(null) },
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <Receipt size={18} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            My salary slips
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            View and download your salary slips
          </p>
        </div>
      </div>

      {!years.length && (
        <div className="bg-white border border-slate-200 rounded-xl py-16 text-center">
          <Clock className="mx-auto text-slate-300 mb-3" size={28} />
          <p className="text-sm font-medium text-slate-500">
            No salary records found
          </p>
        </div>
      )}

      {years.map((yearData: any) => (
        <div
          key={yearData.year}
          className="bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 flex items-center gap-2">
            <Calendar size={15} className="text-blue-600" />
            <h3 className="text-sm font-semibold text-slate-900">
              Salary records — {yearData.year}
            </h3>
          </div>

          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {["Month", "Basic", "HRA", "Flexi", "EPF"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right first:text-left"
                    >
                      {h}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                    Net pay
                  </th>
                  <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {yearData.salaries.map((salary: any) => (
                  <tr
                    key={salary.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="px-6 py-3">
                      <p className="font-semibold text-slate-800 text-sm">
                        {salary.month}
                      </p>
                      <p className="text-xs text-slate-400">{salary.year}</p>
                    </td>
                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700">
                      {currency(salary.basic)}
                    </td>
                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700">
                      {currency(salary.hra)}
                    </td>
                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700">
                      {currency(salary.flexiAllowance)}
                    </td>
                    <td className="px-6 py-3 text-right text-sm font-medium text-slate-700">
                      {currency(salary.epfEmployee)}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600">
                        <IndianRupee size={13} />
                        {Number(salary.netPay).toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button
                        disabled={downloadingId === salary.id}
                        onClick={() => handleDownload(salary)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition cursor-pointer"
                      >
                        <Download size={13} />
                        {downloadingId === salary.id ? "Preparing…" : "PDF"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden p-4 space-y-3">
            {yearData.salaries.map((salary: any) => (
              <div
                key={salary.id}
                className="border border-slate-200 rounded-xl p-4 bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">
                      {salary.month}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {salary.year}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-emerald-600">
                      {currency(salary.netPay)}
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium">
                      Net pay
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                    <p className="text-[10px] text-slate-400 font-medium">
                      Basic
                    </p>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                      {currency(salary.basic)}
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                    <p className="text-[10px] text-slate-400 font-medium">
                      HRA
                    </p>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                      {currency(salary.hra)}
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                    <p className="text-[10px] text-slate-400 font-medium">
                      Flexi
                    </p>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                      {currency(salary.flexiAllowance)}
                    </p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                    <p className="text-[10px] text-slate-400 font-medium">
                      EPF
                    </p>
                    <p className="text-sm font-semibold text-slate-700 mt-0.5">
                      {currency(salary.epfEmployee)}
                    </p>
                  </div>
                </div>

                <button
                  disabled={downloadingId === salary.id}
                  onClick={() => handleDownload(salary)}
                  className="w-full h-10 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition cursor-pointer"
                >
                  <Download size={14} />
                  {downloadingId === salary.id ? "Preparing…" : "Download PDF"}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmpShowAllSalary;
