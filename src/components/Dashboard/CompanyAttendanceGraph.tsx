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

import { useCompanyAttendanceAnalytics } from "@/hooks/useAttendance";

import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";

import { BiGroup, BiCalendar, BiChevronDown, BiTimeFive } from "react-icons/bi";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const CompanyAttendanceGraph = () => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();

  const [selectedMonth, setSelectedMonth] = useState(
    currentDate.getMonth() + 1,
  );

  const [selectedYear, setSelectedYear] = useState(currentYear);

  const { data, isLoading, isError } = useCompanyAttendanceAnalytics(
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

  const analyticsData = data?.data || [];

  const chartData = {
    labels: analyticsData.map((e: any) => e.employeeName),

    datasets: [
      {
        label: "Present",

        data: analyticsData.map((e: any) => e.presentDays),

        backgroundColor: "#10b981",

        borderRadius: 4,
      },

      {
        label: "Half Day",

        data: analyticsData.map((e: any) => e.halfDayCount),

        backgroundColor: "#f59e0b",

        borderRadius: 4,
      },

      {
        label: "Absent",

        data: analyticsData.map((e: any) => e.absentDays),

        backgroundColor: "#ef4444",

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

        titleFont: {
          size: 12,
          weight: "bold",
        },

        bodyFont: {
          size: 11,
        },

        callbacks: {
          afterBody: function (context: any) {
            const employee = analyticsData[context[0].dataIndex];

            return [`Total Hours: ${employee.formattedTotalHours}`];
          },
        },
      },
    },

    scales: {
      x: {
        stacked: true,

        grid: {
          display: false,
        },

        border: {
          display: false,
        },

        ticks: {
          color: "#64748b",

          font: {
            size: 10,
            weight: "bold",
          },
        },
      },

      y: {
        stacked: true,

        beginAtZero: true,

        grid: {
          color: "#f1f5f9",
        },

        border: {
          display: false,
        },

        ticks: {
          color: "#94a3b8",

          font: {
            size: 10,
          },

          stepSize: 2,
        },
      },
    },
  };

  const totalPresent = analyticsData.reduce(
    (acc: number, item: any) => acc + item.presentDays,
    0,
  );

  const totalHalfDay = analyticsData.reduce(
    (acc: number, item: any) => acc + item.halfDayCount,
    0,
  );

  const totalAbsent = analyticsData.reduce(
    (acc: number, item: any) => acc + item.absentDays,
    0,
  );

  return (
    <div className="@container bg-white border border-slate-200 rounded-xl flex flex-col h-full overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg text-white">
            <BiGroup size={20} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Workforce Presence
            </h3>

            <p className="text-xs text-slate-500">
              Company-wide attendance insights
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
                  {new Date(0, i).toLocaleString("default", {
                    month: "short",
                  })}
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
      </div>

      <div className="grid grid-cols-2 @sm:grid-cols-4 gap-3 px-5 py-4 border-b border-slate-100 bg-slate-50/60">
        <SummaryCard
          title="Employees"
          value={analyticsData.length}
          color="text-indigo-600"
        />

        <SummaryCard
          title="Present"
          value={totalPresent}
          color="text-emerald-600"
        />

        <SummaryCard
          title="Half Day"
          value={totalHalfDay}
          color="text-amber-600"
        />

        <SummaryCard title="Absent" value={totalAbsent} color="text-rose-600" />
      </div>

      <div className="p-5 flex-1 min-h-0">
        {analyticsData.length > 0 ? (
          <div className="relative h-full min-h-50 w-full overflow-x-auto custom-scrollbar">
            <div
              style={{
                minWidth:
                  analyticsData.length > 8
                    ? `${analyticsData.length * 90}px`
                    : "100%",
              }}
              className="h-full"
            >
              <Bar data={chartData} options={options} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-300">
            <BiCalendar size={42} className="mb-3 opacity-20" />

            <p className="text-sm text-slate-400">No analytics found</p>

            <p className="text-xs mt-1 text-slate-300">
              No attendance data available
            </p>
          </div>
        )}
      </div>

      <div className="px-5 py-3 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
          <BiTimeFive size={14} />
          Updated monthly
        </div>

        <div className="text-[11px] font-medium text-indigo-600">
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

export default CompanyAttendanceGraph;
