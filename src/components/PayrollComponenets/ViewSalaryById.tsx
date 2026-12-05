import { useSalaryById } from "@/hooks/usePayroll";
import { getRouteApi } from "@tanstack/react-router";
import Spinner from "../ui/Spinner";

const routeApi = getRouteApi("/_pathlessPayroll/view-salary-v1/$salaryId");

const ViewSalaryById = () => {
  const salaryId = routeApi.useLoaderData();
  const { data, isLoading, isError } = useSalaryById(salaryId);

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
    basic,
    gratuity,
    tds,
    unpaidLeaveAmount,
    netPay,
    payableDays,
    totalLeaves,
    leavesTaken,
    carryForwardLeaves,
  } = data;

  return (
    <div className="bg-white text-sm">
      <div className="text-center py-4 text-lg font-semibold text-blue-700">
        Pay Slip - {month} {year}
      </div>

      <Divider />

      <div className="bg-blue-800 text-white px-4 py-2 font-semibold">
        Employee Details
      </div>

      <table className="w-full border-collapse text-sm">
        <tbody>
          <tr>
            <td className="border p-2 font-semibold w-1/4">Emp Code:</td>
            <td className="border p-2 w-1/4">{employee.employeeCode}</td>
            <td className="border p-2 font-semibold w-1/4">Name:</td>
            <td className="border p-2 w-1/4">{employee.user.fullName}</td>
          </tr>

          <tr>
            <td className="border p-2 font-semibold">Department:</td>
            <td className="border p-2">{employee.department}</td>
            <td className="border p-2 font-semibold">Designation:</td>
            <td className="border p-2">{employee.designation}</td>
          </tr>

          <tr>
            <td className="border p-2 font-semibold">Location:</td>
            <td className="border p-2">{employee.location}</td>
            <td className="border p-2 font-semibold">Payable Days:</td>
            <td className="border p-2">{payableDays}</td>
          </tr>

          <tr>
            <td className="border p-2 font-semibold">Official Email:</td>
            <td className="border p-2">{employee.officialEmail}</td>
            <td className="border p-2 font-semibold">Phone:</td>
            <td className="border p-2">{employee.user.phone}</td>
          </tr>

          <tr>
            <td className="border p-2 font-semibold">Date of Joining:</td>
            <td className="border p-2">{employee.dateOfJoining}</td>
            <td className="border p-2 font-semibold">Employee Type:</td>
            <td className="border p-2">{employee.employeeType}</td>
          </tr>
        </tbody>
      </table>

      <SectionHeader title="Earnings & Deductions" />

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-50 text-blue-700 font-semibold">
            <th className="border p-2 text-left">Earnings</th>
            <th className="border p-2 text-right">Amount (₹)</th>
            <th className="border p-2 text-left">Deductions</th>
            <th className="border p-2 text-right">Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border p-2">Basic Salary</td>
            <td className="border p-2 text-right">₹{basic}</td>
            <td className="border p-2">Gratuity</td>
            <td className="border p-2 text-right">₹{gratuity}</td>
          </tr>

          <tr>
            <td className="border p-2"></td>
            <td className="border p-2"></td>
            <td className="border p-2">TDS</td>
            <td className="border p-2 text-right">₹{tds}</td>
          </tr>

          <tr>
            <td className="border p-2"></td>
            <td className="border p-2"></td>
            <td className="border p-2">Unpaid Leave</td>
            <td className="border p-2 text-right">₹{unpaidLeaveAmount}</td>
          </tr>

          <tr className="bg-blue-50 font-semibold">
            <td className="border p-2">Total Earnings: ₹{basic}</td>
            <td className="border p-2"></td>
            <td className="border p-2">
              Total Deductions: ₹
              {Number(gratuity) + Number(tds) + Number(unpaidLeaveAmount)}
            </td>
            <td className="border p-2"></td>
          </tr>
        </tbody>
      </table>

      <div className="bg-blue-700 text-white text-center py-4 font-semibold text-lg">
        Net Pay: ₹{netPay} 
      </div>

      <SectionHeader title="Leave Summary" />

      <table className="w-full border-collapse">
        <tbody>
          <tr>
            <td className="border p-3">Total Leaves: {totalLeaves}</td>
            <td className="border p-3">Leaves Taken: {leavesTaken}</td>
            <td className="border p-3">Carry Forward: {carryForwardLeaves}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ViewSalaryById;

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-blue-800 text-white px-4 py-2 font-semibold mt-4">
      {title}
    </div>
  );
}

function Divider() {
  return <div className="h-0.5 bg-blue-300 mx-6" />;
}
