import { useMonthlySummaryStore } from "@/components/store/monthlySummaryView.store";
import { useTriggerSend } from "@/hooks/useMonthlySummary";
import { useEmpActiveList } from "@/hooks/useEmployees";
import { MonthlySummaryService } from "@/services/monthlySummaryService";
import { notify } from "@/lib/notify";
import { useMemo, useRef, useState } from "react";
import {
  FiEye,
  FiUser,
  FiUsers,
  FiAlertTriangle,
  FiLoader,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { BiChevronDown } from "react-icons/bi";

const EmployeePicker = ({
  employees,
  value,
  onChange,
}: {
  employees: any[];
  value: string;
  onChange: (id: string) => void;
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = employees.find((e) => String(e.id) === value);

  const filtered = useMemo(() => {
    if (!query.trim()) return employees;
    const q = query.toLowerCase();
    return employees.filter((e) => {
      const name = e.user?.fullName ?? e.fullName ?? e.name ?? "";
      return (
        name.toLowerCase().includes(q) ||
        e.department?.toLowerCase().includes(q) ||
        String(e.id).includes(q)
      );
    });
  }, [employees, query]);

  const handleSelect = (id: string) => {
    onChange(id);
    setOpen(false);
    setQuery("");
  };

  return (
    <div className="relative flex-1" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between bg-white border border-slate-300 rounded-lg pl-3 pr-2 py-2 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
      >
        <span className={`truncate min-w-0 text-left ${selected ? "text-slate-700 font-medium" : "text-slate-400"}`}>
          {selected
            ? `#${selected.id} — ${selected.user?.fullName ?? selected.fullName ?? selected.name}`
            : "Choose an employee (optional)"}
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {selected && (
            <span
              role="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelect("");
              }}
              className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500 cursor-pointer"
            >
              <FiX size={13} />
            </span>
          )}
          <BiChevronDown className="text-slate-400" />
        </div>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute z-20 mt-1.5 w-full bg-white border border-slate-300 rounded-lg shadow-lg overflow-hidden">
            <div className="p-2 border-b border-slate-100">
              <div className="relative">
                <FiSearch size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, department, or ID"
                  className="w-full pl-8 pr-2 py-1.5 text-sm border border-slate-300 rounded-md outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div className="max-h-56 overflow-y-auto">
              {filtered.length === 0 ? (
                <p className="px-3 py-4 text-sm text-slate-400 text-center">No employees match</p>
              ) : (
                filtered.map((emp) => {
                  const name = emp.user?.fullName ?? emp.fullName ?? emp.name ?? `#${emp.id}`;
                  return (
                    <button
                      type="button"
                      key={emp.id}
                      onClick={() => handleSelect(String(emp.id))}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-blue-50 transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="font-medium text-slate-700">{name}</span>
                      <span className="text-xs text-slate-400">
                        #{emp.id}{emp.department ? ` · ${emp.department}` : ""}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const currentYear = new Date().getFullYear();
const YEARS = [currentYear - 1, currentYear, currentYear + 1];

const SendPreviewTab = () => {
  const {
    triggerMonth,
    triggerYear,
    triggerEmployeeId,
    triggerForce,
    setTriggerMonth,
    setTriggerYear,
    setTriggerEmployeeId,
    setTriggerForce,
  } = useMonthlySummaryStore();

  const { mutate: trigger, isPending } = useTriggerSend();
  const { data: empData } = useEmpActiveList();
  const employees: any[] = empData?.data ?? empData ?? [];
  const [previewing, setPreviewing] = useState(false);

  const empId = triggerEmployeeId ? Number(triggerEmployeeId) : undefined;
  const selectedEmp = employees.find((e) => String(e.id) === triggerEmployeeId);

  const handlePreview = async () => {
    if (!empId) {
      notify.error("Enter an Employee ID to preview");
      return;
    }
    setPreviewing(true);
    try {
      const blob = await MonthlySummaryService.previewEmail(
        empId,
        triggerMonth,
        triggerYear,
      );
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch {
      notify.error("Failed to load preview");
    } finally {
      setPreviewing(false);
    }
  };

  const handleTriggerOne = () => {
    if (!empId) {
      notify.error("Enter an Employee ID to send to one employee");
      return;
    }
    trigger({
      employeeId: empId,
      month: triggerMonth,
      year: triggerYear,
      force: triggerForce || undefined,
    });
  };

  const handleTriggerAll = () => {
    trigger({ month: triggerMonth, year: triggerYear });
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-semibold text-slate-900">
          Which month do you want to send for?
        </h4>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <select
              className="w-full appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-sm font-medium text-slate-600 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              value={triggerMonth}
              onChange={(e) => setTriggerMonth(Number(e.target.value))}
            >
              {MONTHS.map((m, i) => (
                <option key={m} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
          </div>

          <div className="relative flex-1">
            <select
              className="w-full appearance-none bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-sm font-medium text-slate-600 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              value={triggerYear}
              onChange={(e) => setTriggerYear(Number(e.target.value))}
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <BiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
          <FiUser size={13} className="text-blue-600" /> Send to a specific employee (optional)
        </h4>
        <div className="flex gap-2">
          <EmployeePicker
            employees={employees}
            value={triggerEmployeeId}
            onChange={setTriggerEmployeeId}
          />
          <button
            onClick={handlePreview}
            disabled={previewing || !triggerEmployeeId}
            className="flex items-center gap-1.5 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-50 transition-colors disabled:opacity-40 cursor-pointer"
          >
            {previewing ? (
              <FiLoader size={13} className="animate-spin" />
            ) : (
              <FiEye size={13} />
            )}
            Preview
          </button>
        </div>

        {selectedEmp && (() => {
          const name = selectedEmp.user?.fullName ?? selectedEmp.fullName ?? selectedEmp.name ?? `#${selectedEmp.id}`;
          const initials = name.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase();
          return (
            <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-3 py-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-blue-800 truncate">{name}</p>
                <p className="text-xs text-blue-500 truncate">
                  #{selectedEmp.id}
                  {selectedEmp.department ? ` · ${selectedEmp.department}` : ""}
                  {selectedEmp.designation ? ` · ${selectedEmp.designation}` : ""}
                </p>
              </div>
            </div>
          );
        })()}

        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={triggerForce}
            onChange={(e) => setTriggerForce(e.target.checked)}
            className="w-3.5 h-3.5 accent-amber-500 cursor-pointer"
          />
          <span className="text-sm text-slate-600 font-medium">
            Send again even if already sent this month
          </span>
        </label>

        {triggerForce && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5">
            <FiAlertTriangle
              size={13}
              className="text-amber-600 mt-0.5 shrink-0"
            />
            <p className="text-xs text-amber-700 font-medium">
              This employee will get the email again, even if one was already
              sent for this month.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleTriggerOne}
          disabled={isPending || !triggerEmployeeId}
          className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
        >
          {isPending ? <FiLoader size={14} className="animate-spin" /> : <FiUser size={14} />}
          {isPending ? "Sending…" : "Send to This Employee"}
        </button>

        <button
          onClick={handleTriggerAll}
          disabled={isPending}
          className="flex-1 flex items-center justify-center gap-2 bg-slate-700 text-white py-3 rounded-lg text-sm font-semibold hover:bg-slate-900 transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
        >
          {isPending ? <FiLoader size={14} className="animate-spin" /> : <FiUsers size={14} />}
          {isPending ? "Sending…" : "Send to Everyone"}
        </button>
      </div>
    </div>
  );
};

export default SendPreviewTab;
