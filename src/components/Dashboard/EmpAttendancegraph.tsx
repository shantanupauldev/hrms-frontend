import { useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

import { useEmployeeAttendanceGraph } from "@/hooks/useAttendance";
import { useSelfEmpDetails } from "@/hooks/useEmp";

import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";

import { BiUser, BiCalendar, BiChevronDown, BiTimeFive } from "react-icons/bi";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const STATUS_COLORS: Record<string, string> = {
  PRESENT: "#10b981",
  HALF_DAY: "#f59e0b",
  ABSENT: "#ef4444",
  WEEK_OFF: "#6366f1",
  LEAVE: "#f97316",
  HOLIDAY: "#a855f7",
  WORK_FROM_HOME: "#0891b2",
};

const EmpAttendancegraph = () => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(
    currentDate.getMonth() + 1,
  );
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const { data: selfData } = useSelfEmpDetails();
  const employeeId = selfData?.employee?.id;

  const { data, isLoading, isError } = useEmployeeAttendanceGraph(
    employeeId,
    selectedMonth,
    selectedYear,
  );

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    return <ErrorState />;
  }

  const graphData = data?.graph || [];
  const summary = data?.summary;

  const chartData = {
    labels: graphData.map((e: any) => e.label),
    datasets: [
      {
        label: "Hours",
        data: graphData.map((e: any) => e.hours),
        backgroundColor: graphData.map(
          (e: any) => STATUS_COLORS[e.status] ?? "#94a3b8",
        ),
        borderRadius: 4,
      },
    ],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1e293b",
        cornerRadius: 6,
        padding: 12,
        titleFont: { size: 12, weight: "bold" },
        bodyFont: { size: 11 },
        callbacks: {
          title: (context: any) => {
            const entry = graphData[context[0].dataIndex];
            return `Day ${entry.label} — ${entry.date}`;
          },
          label: (context: any) => {
            const entry = graphData[context.dataIndex];
            return `${entry.formattedHours}  (${entry.status.replace("_", " ")})`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: "#64748b",
          font: { size: 10, weight: "bold" },
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: "#f1f5f9" },
        border: { display: false },
        ticks: {
          color: "#94a3b8",
          font: { size: 10 },
          stepSize: 2,
          callback: (val: number) => `${val}h`,
        },
      },
    },
  };

  return (
    <div className="@container bg-white border border-slate-200 rounded-xl flex flex-col h-full overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-600 rounded-lg text-white">
            <BiUser size={20} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              My Attendance
            </h3>
            <p className="text-xs text-slate-500">
              {data?.employeeName ?? "Monthly attendance overview"}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="relative">
            <select
              className="appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-1.5 text-xs font-medium text-slate-600 cursor-pointer outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={i + 1}>
                  {new Date(0, i).toLocaleString("default", { month: "short" })}
                </option>
              ))}
            </select>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
          </div>

          <div className="relative">
            <select
              className="appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-1.5 text-xs font-medium text-slate-600 cursor-pointer outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
            >
              {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
          </div>
        </div>
      </div>

      <div className="px-5 py-3 flex flex-wrap gap-6 border-b border-slate-100">
        <LegendItem color="bg-emerald-500" label="Present" />
        <LegendItem color="bg-amber-500" label="Half Day" />
        <LegendItem color="bg-rose-500" label="Absent" />
        <LegendItem color="bg-indigo-500" label="Week Off" />
      </div>

      <div className="grid grid-cols-2 @sm:grid-cols-4 gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/60">
        <SummaryCard
          title="Present"
          value={summary?.presentDays ?? 0}
          color="text-emerald-600"
        />
        <SummaryCard
          title="Half Days"
          value={summary?.halfDays ?? 0}
          color="text-amber-600"
        />
        <SummaryCard
          title="Absent"
          value={summary?.absentDays ?? 0}
          color="text-rose-600"
        />
        <SummaryCard
          title="Total Hours"
          value={summary?.formattedTotalHours ?? "—"}
          color="text-indigo-600"
        />
      </div>

      <div className="p-5 flex-1 min-h-0">
        {graphData.length > 0 ? (
          <div className="relative h-full min-h-50 w-full overflow-x-auto custom-scrollbar">
            <div
              style={{
                minWidth:
                  graphData.length > 15 ? `${graphData.length * 40}px` : "100%",
              }}
              className="h-full"
            >
              <Bar data={chartData} options={options} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-300">
            <BiCalendar size={42} className="mb-3 opacity-20" />
            <p className="text-sm text-slate-400">No data found</p>
            <p className="text-xs mt-1 text-slate-300">
              No attendance data for this period
            </p>
          </div>
        )}
      </div>

      <div className="px-5 py-3 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
          <BiTimeFive size={14} />
          Monthly attendance
        </div>
        <div className="text-[11px] font-medium text-emerald-600">
          {data?.month}/{data?.year}
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-2">
    <span className={`w-2 h-2 rounded-full ${color}`} />
    <span className="text-[11px] font-medium text-slate-500">{label}</span>
  </div>
);

const SummaryCard = ({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) => (
  <div className="bg-white border border-slate-200 rounded-lg px-3 py-2">
    <p className="text-[10px] uppercase font-semibold tracking-wide text-slate-400">
      {title}
    </p>
    <p className={`text-sm font-semibold mt-1 ${color}`}>{value}</p>
  </div>
);

export default EmpAttendancegraph;
