import { ShieldAlert } from "lucide-react";

const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center p-20 text-center">
    <div className="bg-rose-50 p-8 rounded-sm border border-rose-100 max-w-sm">
      <ShieldAlert size={40} className="text-rose-500 mx-auto mb-4" />
      <h3 className="text-xs font-black uppercase tracking-widest text-rose-700">Access Restricted</h3>
      <p className="text-[10px] text-slate-500 mt-2 font-medium leading-relaxed">
        You do not have the required permissions to access this specific work area. Please contact your manager for clearance.
      </p>
    </div>
  </div>
);

export default Unauthorized;