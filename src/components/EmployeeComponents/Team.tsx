import { getRouteApi, useNavigate } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useTeam } from "@/hooks/useEmployees";
import {
  Users,
  MapPin,
  Mail,
  ChevronRight,
  ShieldCheck,
  ArrowLeft,
  Briefcase,
} from "lucide-react";

const routeApi = getRouteApi("/team/$teamId");

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600 border-emerald-100",
  Inactive: "bg-rose-50 text-rose-600 border-rose-100",
};

const Team = () => {
  const teamId = routeApi.useLoaderData();
  const { data, isLoading, isError } = useTeam(teamId);
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const manager = data?.manager;
  const team = Array.isArray(data?.team) ? data.team : [];
  const initials = manager?.user?.fullName
    ?.split(" ")
    .map((p: string) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="max-w-5xl space-y-4">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
        <div className="h-20 bg-gradient-to-r from-blue-600 to-indigo-600" />
        <div className="px-4 pb-5 -mt-10 flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="h-20 w-20 rounded-full bg-blue-100 text-blue-700 border-4 border-white flex items-center justify-center text-xl font-bold shrink-0">
            {initials}
          </div>
          <div className="pb-1 min-w-0">
            <h1 className="text-xl font-bold text-slate-900">
              {manager?.user?.fullName}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <Briefcase size={13} className="text-slate-400" />
                {manager?.designation}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <ShieldCheck size={13} className="text-slate-400" />
                {manager?.department}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-slate-500">
                <Mail size={13} className="text-slate-400" />
                {manager?.officialEmail}
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 py-3 bg-slate-50/60 border-t border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-500">
            <Users size={14} />
            <span className="text-xs font-medium">
              {team.length} direct report{team.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-900">
            Team roster
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Everyone reporting to {manager?.user?.fullName}
          </p>
        </div>

        {team.length === 0 ? (
          <div className="py-16 text-center text-sm font-medium text-slate-500">
            No direct reports found
          </div>
        ) : (
          <>
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    {["Code", "Employee", "Designation", "Location", "Status"].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400"
                        >
                          {h}
                        </th>
                      ),
                    )}
                    <th className="px-6 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400 text-right">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {team.map((emp: any) => (
                    <tr
                      key={emp.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="px-6 py-3 text-xs text-slate-500">
                        {emp.employeeCode}
                      </td>

                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                            {emp.user?.fullName?.charAt(0) || "?"}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 text-sm">
                              {emp.user.fullName}
                            </div>
                            <div className="text-xs text-slate-400">
                              {emp.officialEmail}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-3 text-sm text-slate-600">
                        {emp.designation}
                      </td>

                      <td className="px-6 py-3">
                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                          <MapPin size={13} className="text-slate-400" />{" "}
                          {emp.location}
                        </div>
                      </td>

                      <td className="px-6 py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                            STATUS_STYLES[emp.employmentStatus] ??
                            "bg-slate-100 text-slate-500 border-slate-200"
                          }`}
                        >
                          {emp.employmentStatus}
                        </span>
                      </td>

                      <td className="px-6 py-3 text-right">
                        <button
                          onClick={() => navigate({ to: `/emp/${emp.id}` })}
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-200 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition cursor-pointer"
                        >
                          View profile <ChevronRight size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:hidden divide-y divide-slate-100">
              {team.map((emp: any) => (
                <div
                  key={emp.id}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors cursor-pointer"
                  onClick={() => navigate({ to: `/emp/${emp.id}` })}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold uppercase shrink-0">
                      {emp.user?.fullName?.charAt(0) || "?"}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-800 truncate">
                        {emp.user.fullName}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {emp.employeeCode} · {emp.designation}
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 shrink-0" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Team;
