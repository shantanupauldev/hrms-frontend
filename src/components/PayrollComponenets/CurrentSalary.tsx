import React from "react";
import { useCurrentSalary } from "@/hooks/usePayroll";
import { getRouteApi } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";

import {
  User,
  IndianRupee,
  ShieldCheck,
  Calendar,
  Info,
  CheckCircle2,
  XCircle,
  Briefcase,
  History,
  Wallet,
} from "lucide-react";

const routeApi = getRouteApi(
  "/_pathlessPayroll/emp/current-salary/$empId"
);

const CurrentSalary = () => {
  const empId = routeApi.useLoaderData();

  const { data, isLoading, isError } =
    useCurrentSalary(empId);

  if (isLoading) return <Spinner />;

  if (isError || !data) {
    return (
      <div className="p-8 text-center bg-rose-50 border border-rose-100 rounded-lg m-6">
        <p className="text-rose-600 font-bold uppercase text-xs tracking-widest">
          Failed to load salary structure
        </p>
      </div>
    );
  }

  const {
    employee,

    basic,
    hra,
    flexiAllowance,

    epfEmployee,
    epfEmployer,

    bondSecurityMoney,
    tds,

    includeHra,
    includeFlexiAllowance,
    includeEpf,
    includeBondSecurityMoney,
    includeTds,

    effectiveFrom,
    effectiveTo,

    remarks,
    updatedAt,
  } = data;

  const monthlyCTC =
    Number(basic || 0) +
    Number(hra || 0) +
    Number(flexiAllowance || 0) +
    Number(epfEmployer || 0);

  const annualCTC = monthlyCTC * 12;

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-lg border border-slate-200 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-md">
            <IndianRupee size={28} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">
              Active Salary Structure
            </h2>

            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase text-slate-400 tracking-widest mt-1">
              <Calendar size={12} />

              Effective: {effectiveFrom} —{" "}
              {effectiveTo ?? "PRESENT"}
            </div>
          </div>
        </div>

        <span className="w-fit px-4 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wide bg-emerald-100 text-emerald-700 border border-emerald-200">
          Current Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Section
            title="Employee Profile"
            icon={<User size={16} />}
          >
            <div className="space-y-4">
              <Attribute
                label="Full Name"
                value={employee.user.fullName}
              />

              <Attribute
                label="Employee Code"
                value={employee.employeeCode}
                font="mono"
              />

              <Attribute
                label="Department"
                value={employee.department}
              />

              <Attribute
                label="Designation"
                value={employee.designation}
              />
            </div>
          </Section>

          <Section
            title="Salary Summary"
            icon={<Wallet size={16} />}
          >
            <div className="space-y-4">
              <Attribute
                label="Monthly CTC"
                value={`₹${monthlyCTC.toLocaleString()}`}
                highlight
                color="text-blue-600"
              />

              <Attribute
                label="Annual CTC"
                value={`₹${annualCTC.toLocaleString()}`}
                highlight
                color="text-emerald-600"
              />
            </div>
          </Section>

          <Section
            title="System Audit"
            icon={<History size={16} />}
          >
            <div className="space-y-4">
              <Attribute
                label="Last Updated"
                value={new Date(
                  updatedAt
                ).toLocaleString()}
              />

              <Attribute
                label="Record Status"
                value="Verified"
                color="text-blue-600"
              />
            </div>
          </Section>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Section
              title="Earnings Breakdown"
              icon={<Briefcase size={16} />}
            >
              <div className="space-y-4">
                <Attribute
                  label="Basic Salary"
                  value={`₹${Number(
                    basic || 0
                  ).toLocaleString()}`}
                  highlight
                />

                <Attribute
                  label="HRA"
                  value={`₹${Number(
                    hra || 0
                  ).toLocaleString()}`}
                  color="text-blue-600"
                />

                <Attribute
                  label="Flexi Allowance"
                  value={`₹${Number(
                    flexiAllowance || 0
                  ).toLocaleString()}`}
                  color="text-indigo-600"
                />

                <div className="pt-2 border-t border-slate-100 space-y-4">
                  <Attribute
                    label="EPF Employee"
                    value={`₹${Number(
                      epfEmployee || 0
                    ).toLocaleString()}`}
                    color="text-emerald-600"
                  />

                  <Attribute
                    label="EPF Employer"
                    value={`₹${Number(
                      epfEmployer || 0
                    ).toLocaleString()}`}
                    color="text-emerald-600"
                  />
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-4">
                  <Attribute
                    label="Bond Security"
                    value={`₹${Number(
                      bondSecurityMoney || 0
                    ).toLocaleString()}`}
                    color="text-amber-600"
                  />

                  <Attribute
                    label="TDS"
                    value={`₹${Number(
                      tds || 0
                    ).toLocaleString()}`}
                    color="text-rose-600"
                  />
                </div>
              </div>
            </Section>

            <Section
              title="Salary Configurations"
              icon={<ShieldCheck size={16} />}
            >
              <div className="space-y-4">
                <Flag
                  label="Include HRA"
                  active={includeHra}
                />

                <Flag
                  label="Flexi Allowance"
                  active={includeFlexiAllowance}
                />

                <Flag
                  label="Include EPF"
                  active={includeEpf}
                />

                <Flag
                  label="Bond Security"
                  active={
                    includeBondSecurityMoney
                  }
                />

                <Flag
                  label="TDS Deduction"
                  active={includeTds}
                />
              </div>
            </Section>
          </div>

          {remarks && (
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-lg flex gap-4">
              <div className="shrink-0 text-blue-500">
                <Info size={20} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase text-blue-400 tracking-widest mb-1">
                  Administrative Remarks
                </p>

                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  {remarks}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Section = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="bg-white border border-slate-200 rounded-lg shadow-xs overflow-hidden">
    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
      <span className="text-slate-400">
        {icon}
      </span>

      <h3 className="text-[11px] font-semibold uppercase text-slate-500 tracking-widest">
        {title}
      </h3>
    </div>

    <div className="p-5">{children}</div>
  </div>
);

const Attribute = ({
  label,
  value,
  font = "sans",
  highlight = false,
  color = "text-slate-800",
}: any) => (
  <div className="flex justify-between items-center text-sm gap-3">
    <span className="text-slate-500 font-medium">
      {label}
    </span>

    <span
      className={`font-${font} ${
        highlight
          ? "text-base font-semibold"
          : "font-bold"
      } ${color}`}
    >
      {value}
    </span>
  </div>
);

const Flag = ({
  label,
  active,
}: {
  label: string;
  active: boolean;
}) => (
  <div className="flex justify-between items-center bg-slate-50 p-2 px-3 rounded-lg border border-slate-100">
    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">
      {label}
    </span>

    {active ? (
      <div className="flex items-center gap-1.5 text-emerald-600 font-semibold text-[10px] uppercase tracking-widest">
        <CheckCircle2 size={14} />
        Enabled
      </div>
    ) : (
      <div className="flex items-center gap-1.5 text-slate-300 font-semibold text-[10px] uppercase tracking-widest">
        <XCircle size={14} />
        Disabled
      </div>
    )}
  </div>
);

export default CurrentSalary;