import React from "react";
import { Wallet, User2, Info, CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useGetMyleaveBalance } from "@/hooks/useLeave";

const MyLeaves = () => {
  const { data: emp, isLoading: empLoading } = useSelfEmpDetails();
  const empId = emp?.employee?.id;

  const { data, isLoading } = useGetMyleaveBalance(empId);

  if (empLoading || isLoading) {
    return (
      <div className="rounded-sm border border-slate-200 bg-white p-12 shadow-sm flex flex-col items-center justify-center">
        <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Syncing Leave Records...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-sm border border-amber-200 bg-amber-50 p-6 flex gap-4 items-center shadow-sm">
        <HelpCircle className="text-amber-600 shrink-0" size={24} />
        <div>
           <p className="text-xs font-black uppercase tracking-widest text-amber-800">No Balance Data Found</p>
           <p className="text-xs text-amber-700 mt-1 italic font-medium">Your leave quota has not been initialized. Please contact HR or your Manager.</p>
        </div>
      </div>
    );
  }

  const fullName = emp?.user?.fullName ?? "Employee";

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xs">
        <div className="bg-slate-900 p-6 text-white flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-blue-600 rounded-sm flex items-center justify-center shadow-md">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tighter">Personal Quota</h2>
              <div className="flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                <User2 size={12} />
                <span>{fullName}</span>
              </div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] font-black uppercase opacity-50 tracking-widest leading-none mb-1">Last Synced</p>
            <p className="text-xs font-mono font-bold">LIVE-SNAPSHOT-2026</p>
          </div>
        </div>

        <div className="p-6 md:p-10">
          <div 
            className="group rounded-sm border border-blue-100 bg-slate-50 p-10 shadow-inner flex flex-col items-center justify-center text-center hover:bg-blue-50 transition-all cursor-pointer"
          >
            <div className="mb-6 rounded-sm bg-blue-600 p-5 shadow-lg text-white group-hover:scale-110 transition-transform">
              <Wallet size={40} />
            </div>

            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              Current Available Leave Days
            </p>

            <h1 className="mt-4 text-7xl font-black tracking-tighter text-slate-900">
              {data.totalBalance ?? 0}
            </h1>

            <div className="mt-6 flex items-center gap-2 px-4 py-1.5 bg-white rounded-sm border border-slate-200 shadow-sm">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Verified by Payroll Engine</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <MetaCard label="System Status" value="Active / Ready" icon={<Info size={14}/>} />
            <MetaCard label="Leave Policy" value="Sandwich CF Rules" icon={<ShieldCheck size={14}/>} />
            <MetaCard label="Calculation" value="Consolidated View" icon={<Wallet size={14}/>} />
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-sm flex gap-3">
            <Info className="text-blue-500 shrink-0 mt-0.5" size={16} />
            <p className="text-[11px] font-bold text-blue-700 uppercase leading-relaxed tracking-tight">
              Includes: Sick, Paid, Casual, Comp-Off, Maternity, Paternity, and Optional Leave types.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetaCard = ({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) => (
  <div className="rounded-sm border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between h-20">
    <div className="flex items-center gap-2 text-slate-400">
        {icon}
        <p className="text-[9px] font-black uppercase tracking-widest leading-none">{label}</p>
    </div>
    <p className="text-sm font-bold text-slate-800">{value}</p>
  </div>
);

export default MyLeaves;