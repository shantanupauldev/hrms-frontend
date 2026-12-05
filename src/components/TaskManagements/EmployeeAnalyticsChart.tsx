import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useEmployeeAnalytics } from "@/hooks/useTask";

const EmployeeAnalyticsChart = ({
  employeeId,
}: {
  employeeId: number;
}) => {
  const { data, isLoading, isError } =
    useEmployeeAnalytics(employeeId);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  const analytics = data || {
    completed: 0,
    delayed: 0,
    active: 0,
    avgMinutes: 0,
    ratingAvg: 0,
    productivityScore: 0,
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6">
      <h3 className="font-bold text-xl text-slate-700 mb-6">
        Performance Analytics
      </h3>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Completed" value={analytics.completed} />
        <Card title="Active" value={analytics.active} />
        <Card title="Delayed" value={analytics.delayed} />
        <Card title="Avg Minutes" value={analytics.avgMinutes} />
        <Card title="Rating" value={analytics.ratingAvg} />
        <Card
          title="Productivity"
          value={analytics.productivityScore}
        />
      </div>
    </div>
  );
};

export default EmployeeAnalyticsChart;

const Card = ({
  title,
  value,
}: {
  title: string;
  value: number;
}) => (
  <div className="bg-linear-to-br from-indigo-50 to-blue-50 rounded-lg p-4 text-center">
    <div className="text-sm text-slate-500">{title}</div>
    <div className="text-2xl font-bold text-indigo-600">
      {value}
    </div>
  </div>
);