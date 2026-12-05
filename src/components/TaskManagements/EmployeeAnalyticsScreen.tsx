import { useState, useMemo } from "react";
import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useUsers } from "@/hooks/useTask";
import EmployeeAnalyticsChart from "./EmployeeAnalyticsChart";
import { 
  Users, 
  Search, 
  BarChart3, 
  User2, 
  ChevronRight, 
  Database,
  Fingerprint
} from "lucide-react";

const EmployeeAnalyticsScreen = () => {
  const { data, isLoading, isError } = useUsers();
  const [selectedEmp, setSelectedEmp] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const employees = useMemo(() => {
    return (
      data?.data?.filter(
        (u: any) =>
          u.roles?.includes("EMPLOYEE") &&
          u.fullName
            ?.toLowerCase()
            .includes(
              searchTerm.toLowerCase(),
            ),
      ) || []
    );
  }, [data, searchTerm]);

  if (isLoading) return <Spinner />;
  if (isError) return <ErrorState />;

  return (
    <div className="grid grid-cols-12 gap-6 lg:min-h-175">
      
      <div className="col-span-12 lg:col-span-4 flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
            <Users size={18} className="text-blue-600" />
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-800">
              Personnel Directory
            </h3>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input
              type="text"
              placeholder="Search by name..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {employees.length === 0 ? (
            <div className="p-10 text-center text-[10px] font-semibold uppercase text-slate-400 tracking-widest">
              No matching records
            </div>
          ) : (
            employees.map((emp: any) => (
              <button
                key={emp.id}
                onClick={() => setSelectedEmp(emp)}
                className={`w-full text-left p-4 flex items-center justify-between group transition-all cursor-pointer ${
                  selectedEmp?.id === emp.id
                    ? "bg-blue-600 text-white"
                    : "bg-white hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                    selectedEmp?.id === emp.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                  }`}>
                    {emp.fullName.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-tight leading-none">
                      {emp.fullName}
                    </div>
                    <p className={`text-[9px] font-medium mt-1 ${selectedEmp?.id === emp.id ? "text-blue-100" : "text-slate-400"}`}>
                      SYSTEM_USER_ID: #{String(emp.id).padStart(4, '0')}
                    </p>
                  </div>
                </div>
                <ChevronRight size={14} className={selectedEmp?.id === emp.id ? "text-white" : "text-slate-300 opacity-0 group-hover:opacity-100"} />
              </button>
            ))
          )}
        </div>
      </div>

      <div className="col-span-12 lg:col-span-8 flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <BarChart3 size={18} />
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                Performance Analytics
              </h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                Statistical Workforce Evaluation
              </p>
            </div>
          </div>
          {selectedEmp && (
            <div className="text-right hidden md:block">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide block leading-none mb-1">Status</span>
              <span className="text-[9px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-lg uppercase">Active Trace</span>
            </div>
          )}
        </div>

        <div className="flex-1 p-6 md:p-8">
          {selectedEmp ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex items-center gap-4">
                <div className="h-10 w-10 bg-white border border-blue-200 rounded-lg flex items-center justify-center text-blue-600 shadow-sm font-semibold italic">
                  <User2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 uppercase leading-none">{selectedEmp.fullName}</p>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">Personnel Subject under Review</p>
                </div>
              </div>

              <div className="min-h-100 w-full">
                 <EmployeeAnalyticsChart employeeId={selectedEmp.id} />
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 border border-dashed border-slate-200 rounded-lg bg-slate-50/50">
              <Fingerprint size={48} className="mb-4 opacity-10" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em]">Select a subject to view statistical data</p>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center opacity-40">
           <div className="flex items-center gap-2 text-slate-500">
              <Database size={12} />
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">BI-DATASET-2026</span>
           </div>
           <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-slate-400">System Trace Active</span>
        </div>
      </div>
    </div>
  );
};

export default EmployeeAnalyticsScreen;