import { ArrowLeft } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useSalaryByIdV2 } from "@/hooks/usePayroll";
import { getRouteApi } from "@tanstack/react-router";

import Spinner from "@/components/ui/Spinner";

const routeApi = getRouteApi("/_pathlessPayroll/view-salary/$salaryId");

const currency = (value: any) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

const ViewSalaryByIdV2 = () => {
  const salaryId = routeApi.useLoaderData();

  const navigate = useNavigate();

  const { data, isLoading, isError } = useSalaryByIdV2(salaryId);

  if (isLoading) return <Spinner />;

  if (isError || !data) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded">
        Failed to load payslip
      </div>
    );
  }

  const {
    employee,

    month,
    year,

    grossSalary,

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

    payableDays,
    unpaidLeaveDays,

    totalLeaves,
    leavesTaken,
    carryForwardLeaves,

    unpaidLeaveAmount,
    netPay,

    remarks,
  } = data;

  const totalEarnings =
  Number(basic || 0) +
  Number(includeHra ? hra : 0) +
  Number(includeFlexiAllowance ? flexiAllowance : 0) +
  Number(epfEmployer || 0);

  const totalDeductions =
    Number(includeEpf ? epfEmployee : 0) +
    Number(includeBondSecurityMoney ? bondSecurityMoney : 0) +
    Number(includeTds ? tds : 0) +
    Number(unpaidLeaveAmount || 0);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="bg-blue-700 text-white p-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold uppercase tracking-wider">
            Salary Slip
          </h2>

          <p className="text-sm font-medium mt-1 text-blue-100">
            {month} {year}
          </p>
        </div>

        <button
          onClick={() => navigate({ to: "/payroll-managements" })}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back
        </button>
      </div>

      <SectionHeader title="Employee Details" />

      <table className="w-full border-collapse text-sm">
        <tbody>
          <tr>
            <TableLabel title="Employee Code" />
            <TableValue value={employee.employeeCode} />

            <TableLabel title="Full Name" />
            <TableValue value={employee.user.fullName} />
          </tr>

          <tr>
            <TableLabel title="Department" />
            <TableValue value={employee.department} />

            <TableLabel title="Designation" />
            <TableValue value={employee.designation} />
          </tr>

          <tr>
            <TableLabel title="Official Email" />
            <TableValue value={employee.officialEmail} />

            <TableLabel title="Phone Number" />
            <TableValue value={employee.user.phone} />
          </tr>

          <tr>
            <TableLabel title="Joining Date" />
            <TableValue value={employee.dateOfJoining} />

            <TableLabel title="Employee Type" />
            <TableValue value={employee.employeeType} />
          </tr>

          <tr>
            <TableLabel title="Payable Days" />
            <TableValue value={payableDays} />

            <TableLabel title="Unpaid Leaves" />
            <TableValue value={unpaidLeaveDays} />
          </tr>
        </tbody>
      </table>

      <SectionHeader title="Earnings & Deductions" />

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th className="border p-3 text-left uppercase text-[11px] tracking-widest">
              Earnings
            </th>

            <th className="border p-3 text-right uppercase text-[11px] tracking-widest">
              Amount
            </th>

            <th className="border p-3 text-left uppercase text-[11px] tracking-widest">
              Deductions
            </th>

            <th className="border p-3 text-right uppercase text-[11px] tracking-widest">
              Amount
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <TableCell value="Basic Salary" />
            <TableAmount value={currency(basic)} />

            <TableCell value="EPF Employee" />
            <TableAmount value={currency(includeEpf ? epfEmployee : 0)} />
          </tr>

          <tr>
            <TableCell value="HRA" />
            <TableAmount value={currency(includeHra ? hra : 0)} />

            <TableCell value="Bond Security" />
            <TableAmount
              value={currency(includeBondSecurityMoney ? bondSecurityMoney : 0)}
            />
          </tr>

          <tr>
  <TableCell value="Flexi Allowance" />
  <TableAmount
    value={currency(
      includeFlexiAllowance
        ? Number(flexiAllowance) + Number(epfEmployer || 0)
        : 0,
    )}
  />

  <TableCell value="TDS" />
  <TableAmount value={currency(includeTds ? tds : 0)} />
</tr>

          <tr>
            <TableCell value="" />
            <TableAmount value="" />

            <TableCell value="Unpaid Leave" />
            <TableAmount value={currency(unpaidLeaveAmount)} />
          </tr>

          <tr className="bg-blue-50 font-semibold">
            <td className="border p-3">Total Earnings</td>

            <td className="border p-3 text-right text-emerald-700">
              {currency(totalEarnings)}
            </td>

            <td className="border p-3">Total Deductions</td>

            <td className="border p-3 text-right text-rose-600">
              {currency(totalDeductions)}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="bg-emerald-600 text-white text-center py-5">
        <p className="text-xs uppercase tracking-[0.25em] font-bold">
          Final Net Salary
        </p>

        <h2 className="text-3xl font-semibold mt-1">{currency(netPay)}</h2>
      </div>

      <SectionHeader title="Leave Summary" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
        <LeaveCard title="Total Leaves" value={totalLeaves} />

        <LeaveCard title="Leaves Taken" value={leavesTaken} />

        <LeaveCard title="Carry Forward" value={carryForwardLeaves} />
      </div>

      {remarks && (
        <>
          <SectionHeader title="Remarks" />

          <div className="p-6 text-sm text-slate-700 bg-slate-50">
            {remarks}
          </div>
        </>
      )}
    </div>
  );
};

export default ViewSalaryByIdV2;

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-slate-800 text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em]">
      {title}
    </div>
  );
}

function TableLabel({ title }: { title: string }) {
  return (
    <td className="border p-3 bg-slate-50 font-bold text-slate-600 w-1/4">
      {title}
    </td>
  );
}

function TableValue({ value }: { value: any }) {
  return (
    <td className="border p-3 text-slate-800 font-semibold w-1/4">
      {value || "-"}
    </td>
  );
}

function TableCell({ value }: { value: string }) {
  return <td className="border p-3 text-slate-700">{value}</td>;
}

function TableAmount({ value }: { value: string }) {
  return (
    <td className="border p-3 text-right font-bold text-slate-800">{value}</td>
  );
}

function SummaryCard({
  title,
  value,
  highlight = false,
}: {
  title: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`border rounded-lg p-5 ${
        highlight
          ? "bg-emerald-50 border-emerald-200"
          : "bg-white border-slate-200"
      }`}
    >
      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-slate-400">
        {title}
      </p>

      <h3
        className={`mt-2 text-xl font-bold ${
          highlight ? "text-emerald-600" : "text-slate-800"
        }`}
      >
        {value}
      </h3>
    </div>
  );
}

function LeaveCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="border border-slate-200 rounded-lg p-5 bg-slate-50">
      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
    </div>
  );
}
