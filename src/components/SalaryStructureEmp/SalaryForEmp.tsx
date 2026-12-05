import { useState } from "react";
import { useGetMySalaryEmpOnly } from "@/hooks/usePayroll";
import { useDownloadSalarySlip } from "@/hooks/useClientPayroll";
import Spinner from "@/components/ui/Spinner";
import { Wallet, Download, Calendar, FileText, Clock, IndianRupee } from "lucide-react";

const SalaryForEmp = () => {
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const { data, isPending } = useGetMySalaryEmpOnly();
  const { mutate: downloadSlip } = useDownloadSalarySlip();

  const salaryList = Array.isArray(data) ? data : [];

  const handleDownload = (salary: any) => {
    setDownloadingId(salary.id);
    downloadSlip(
      { salaryId: salary.id, month: salary.month, year: salary.year },
      { onSettled: () => setDownloadingId(null) },
    );
  };

  if (isPending) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }

  if (salaryList.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl py-16 text-center">
        <Clock className="mx-auto text-slate-300 mb-3" size={28} />
        <p className="text-sm font-medium text-slate-500">
          No salary records found — contact HR
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Wallet size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              My salary ledger
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Personal earnings and payslip history
            </p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium text-slate-500 bg-slate-100 border border-slate-200">
          {salaryList.length} records
        </span>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {["Period", "Basic", "Net pay", "Generated on"].map((h) => (
                <th
                  key={h}
                  className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                >
                  {h}
                </th>
              ))}
              <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                Statement
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {salaryList.map((salary: any) => (
              <tr
                key={salary.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Calendar size={16} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">
                        {salary.month}
                      </p>
                      <p className="text-xs text-slate-400">{salary.year}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-3 text-sm font-medium text-slate-700">
                  ₹{Number(salary.basic).toLocaleString("en-IN")}
                </td>
                <td className="px-6 py-3">
                  <p className="text-sm font-semibold text-emerald-600">
                    ₹{Number(salary.netPay).toLocaleString("en-IN")}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Take-home
                  </p>
                </td>
                <td className="px-6 py-3 text-sm text-slate-500">
                  {new Date(salary.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-3 text-right">
                  <button
                    disabled={downloadingId === salary.id}
                    onClick={() => handleDownload(salary)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition cursor-pointer"
                  >
                    <Download size={13} />
                    {downloadingId === salary.id ? "Preparing…" : "Payslip"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden p-4 space-y-3">
        {salaryList.map((salary: any) => (
          <div
            key={salary.id}
            className="bg-white border border-slate-200 rounded-xl p-4"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <IndianRupee size={16} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {salary.month} {salary.year}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    #{String(salary.id).slice(-4)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-emerald-600">
                  ₹{Number(salary.netPay).toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  Net pay
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex justify-between items-center mb-3">
              <span className="text-xs font-medium text-slate-500">Basic</span>
              <span className="text-sm font-semibold text-slate-700">
                ₹{Number(salary.basic).toLocaleString("en-IN")}
              </span>
            </div>

            <button
              disabled={downloadingId === salary.id}
              onClick={() => handleDownload(salary)}
              className="w-full h-10 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition cursor-pointer"
            >
              <Download size={14} />
              {downloadingId === salary.id ? "Preparing…" : "Get payslip PDF"}
            </button>
          </div>
        ))}
      </div>

      <div className="px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex items-center justify-center gap-2">
        <FileText size={13} className="text-slate-400" />
        <p className="text-xs text-slate-500">
          Statements are digitally signed and verified
        </p>
      </div>
    </div>
  );
};

export default SalaryForEmp;
