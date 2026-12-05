import { useEffect, useState } from "react";

import Spinner from "../ui/Spinner";
import { useNavigate } from "@tanstack/react-router";
import ErrorState from "../ui/ErrorState";

import { useEmpActiveList } from "@/hooks/useEmployees";

import {
  Search,
  User,
  CreditCard,
  History as HistoryIcon,
  MapPin,
  Briefcase,
} from "lucide-react";

const CurrentAndHistoryPayroll = () => {
  const navigate = useNavigate();

  const [status, setStatus] =
    useState("Active");

  const [searchInput, setSearchInput] =
    useState("");

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
    }, 500);

    return () =>
      clearTimeout(timer);
  }, [searchInput]);

  const {
    data,
    isLoading,
    isError,
  } = useEmpActiveList({
    status,
    search,
  });

  if (isLoading) return <Spinner />;

  if (isError) return <ErrorState />;

  const employees = data?.data || [];

  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-slate-800">
              Payroll Directory
            </h3>

            <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest mt-1">
              Employee Financial Records
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
            {[
              "Active",
              "Inactive",
              "All",
            ].map((item) => (
              <button
                key={item}
                onClick={() =>
                  setStatus(item)
                }
                className={`shrink-0 px-4 py-2 rounded-lg text-[10px] font-semibold uppercase tracking-wide transition-all cursor-pointer ${
                  status === item
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-slate-200 text-slate-500 hover:bg-slate-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={16}
          />

          <input
            type="text"
            placeholder="Search employee..."
            value={searchInput}
            onChange={(e) =>
              setSearchInput(
                e.target.value,
              )
            }
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-sm outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
          />
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100/50 text-[11px] font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200">
              <th className="p-4 pl-6">
                Code
              </th>

              <th className="p-4">
                Employee
              </th>

              <th className="p-4">
                Designation
              </th>

              <th className="p-4">
                Status
              </th>

              <th className="p-4 pr-6 text-center">
                Payroll Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {employees.map(
              (emp: any) => (
                <tr
                  key={emp.id}
                  className="hover:bg-blue-50/30 transition-colors"
                >
                  <td className="p-4 pl-6 font-mono font-bold text-blue-600">
                    {emp.employeeCode}
                  </td>

                  <td className="p-4">
                    <div className="font-bold text-slate-800">
                      {
                        emp.user
                          ?.fullName
                      }
                    </div>

                    <div className="text-[11px] text-slate-500">
                      {
                        emp.officialEmail
                      }
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="text-slate-700 font-medium">
                      {
                        emp.designation
                      }
                    </div>

                    <div className="text-[10px] font-bold text-indigo-500 uppercase">
                      {
                        emp.department
                      }
                    </div>
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-semibold uppercase rounded-lg border ${
                        emp.employmentStatus ===
                        "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : "bg-rose-50 text-rose-700 border-rose-100"
                      }`}
                    >
                      {
                        emp.employmentStatus
                      }
                    </span>
                  </td>

                  <td className="p-4 pr-6">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() =>
                          navigate({
                            to: `/emp/current-salary/${emp.id}`,
                          })
                        }
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:border-blue-600 hover:text-blue-600 transition-all cursor-pointer"
                      >
                        <CreditCard
                          size={14}
                        />
                        Current
                      </button>

                      <button
                        onClick={() =>
                          navigate({
                            to: `/emp/salary-history/${emp.id}`,
                          })
                        }
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer"
                      >
                        <HistoryIcon
                          size={14}
                        />
                        History
                      </button>
                    </div>
                  </td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>

      <div className="lg:hidden p-4 space-y-4">
        {employees.map((emp: any) => (
          <div
            key={emp.id}
            className="border border-slate-200 rounded-lg bg-white overflow-hidden shadow-xs"
          >
            <div className="p-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                  <User size={20} />
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm truncate">
                    {emp.user?.fullName}
                  </h4>

                  <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mt-1">
                    {emp.employeeCode}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 px-2 py-1 text-[9px] font-semibold uppercase rounded-lg border ${
                  emp.employmentStatus ===
                  "Active"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                    : "bg-rose-50 text-rose-700 border-rose-100"
                }`}
              >
                {emp.employmentStatus}
              </span>
            </div>

            <div className="px-4 pb-4 space-y-3">
              <div className="grid grid-cols-1 gap-2 text-[11px]">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Briefcase
                    size={14}
                    className="text-slate-400"
                  />

                  <span>
                    {emp.designation}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <MapPin
                    size={14}
                    className="text-slate-400"
                  />

                  <span>
                    {emp.location ||
                      "No Location"}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
                  Official Email
                </p>

                <p className="text-xs font-semibold text-slate-700 break-all">
                  {emp.officialEmail}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() =>
                    navigate({
                      to: `/emp/current-salary/${emp.id}`,
                    })
                  }
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 active:bg-slate-50 cursor-pointer"
                >
                  <CreditCard
                    size={14}
                  />
                  Current
                </button>

                <button
                  onClick={() =>
                    navigate({
                      to: `/emp/salary-history/${emp.id}`,
                    })
                  }
                  className="flex items-center justify-center gap-2 py-3 bg-blue-600 rounded-lg text-xs font-bold text-white active:bg-blue-700 cursor-pointer"
                >
                  <HistoryIcon
                    size={14}
                  />
                  History
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
          Total Headcount:{" "}
          <span className="text-slate-800">
            {data?.total}
          </span>
        </p>

        <p className="text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
          Showing:{" "}
          <span className="text-slate-800">
            {employees?.length}
          </span>
        </p>
      </div>
    </div>
  );
};

export default CurrentAndHistoryPayroll;