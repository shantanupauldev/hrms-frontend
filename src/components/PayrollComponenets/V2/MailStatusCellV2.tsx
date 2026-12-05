import {useGetMailStatusV2 } from "@/hooks/usePayroll";

const MailStatusCellV2 = ({ salaryId }: { salaryId: number }) => {
  const { data, isLoading } = useGetMailStatusV2(salaryId);

  if (isLoading) {
    return <span className="text-xs text-slate-400 italic">Checking…</span>;
  }

  if (!data?.status) {
    return <span className="text-xs text-slate-400">—</span>;
  }

  const isSent = data.status === "Sent";

  const statusColor = isSent
    ? "text-emerald-700 bg-emerald-100"
    : "text-amber-700 bg-amber-100";

  const sentDate =
    data.payslipEmailSentAt &&
    new Date(data.payslipEmailSentAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="flex flex-col items-end gap-1">
      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
      >
        {data.status}
      </span>

      {isSent && sentDate && (
        <span className="text-[10px] text-slate-500">{sentDate}</span>
      )}
    </div>
  );
};

export default MailStatusCellV2;
