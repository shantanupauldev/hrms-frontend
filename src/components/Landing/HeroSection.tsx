import { ChevronDown, Mail, Sparkles } from "lucide-react";

const marqueeItems = [
  "Attendance Tracking",
  "Leave Management",
  "Payroll & Salaries",
  "Task Assignment",
  "HR Letters",
  "Role-Based Access",
  "Document Vault",
  "Employee Profiles",
  "Holiday Calendar",
  "Time Tracker",
  "System Audit Logs",
  "Monthly Reports",
];

const MockDashboard = () => (
  <div className="relative w-full max-w-120 mx-auto lg:ml-auto">
    <div className="absolute -inset-4 bg-linear-to-r from-blue-500/20 to-violet-500/20 rounded-3xl blur-2xl pointer-events-none" />
    <div className="absolute -inset-1 bg-linear-to-r from-blue-400/10 to-violet-400/10 rounded-2xl pointer-events-none" />

    <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden">
      <div className="bg-linear-to-r from-slate-800 to-slate-900 px-4 py-3 flex items-center gap-3">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 bg-slate-700/60 rounded-md text-slate-400 text-[10px] px-3 py-1 font-mono tracking-tight truncate">
          e2xhub.e2xinfotech.in — HR Space
        </div>
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
      </div>

      <div className="p-4 bg-slate-50/80">

        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {[
            { label: "Present", value: "48", sub: "of 52", bg: "from-blue-500 to-blue-600", icon: "✓" },
            { label: "On Leave", value: "3",  sub: "pending", bg: "from-amber-400 to-orange-500", icon: "◷" },
            { label: "Tasks Due", value: "12", sub: "this week", bg: "from-violet-500 to-purple-600", icon: "◈" },
          ].map((s) => (
            <div key={s.label} className={`bg-linear-to-br ${s.bg} rounded-xl p-3 text-white shadow-sm`}>
              <div className="text-lg font-black leading-none">{s.value}</div>
              <div className="text-[9px] font-bold opacity-80 mt-0.5 leading-tight">{s.label}</div>
              <div className="text-[9px] opacity-60 mt-0.5">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-3 shadow-sm">
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Live Attendance</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-bold text-green-600">Live</span>
            </div>
          </div>
          {[
            { name: "Rahul Kumar",  role: "Developer",  status: "In",     time: "9:02", dot: "bg-green-500" },
            { name: "Priya Singh",  role: "HR",         status: "Leave",  time: "—",    dot: "bg-amber-400" },
            { name: "Amit Sharma",  role: "Manager",    status: "In",     time: "8:58", dot: "bg-green-500" },
            { name: "Deepa Roy",    role: "Designer",   status: "In",     time: "9:15", dot: "bg-green-500" },
          ].map((emp) => (
            <div key={emp.name} className="px-3 py-2 flex items-center justify-between border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
              <div className="flex items-center gap-2.5">
                <div className={`w-2 h-2 rounded-full ${emp.dot} shrink-0`} />
                <div>
                  <div className="text-[11px] font-bold text-slate-800 leading-none">{emp.name}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{emp.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] text-slate-400 font-mono">{emp.time}</span>
                <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${emp.status === "Leave" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>
                  {emp.status === "Leave" ? "On Leave" : "Clocked In"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 px-3 py-2.5 mb-3 shadow-sm">
          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">This Week — Attendance</div>
          <div className="flex items-end gap-1.5 h-10">
            {[85, 92, 78, 96, 88, 94, 48].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-blue-500/20 relative overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-blue-600 to-blue-400 rounded-sm transition-all"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {["M","T","W","T","F","S","T"].map((d, i) => (
              <span key={i} className="flex-1 text-center text-[8px] text-slate-400 font-bold">{d}</span>
            ))}
          </div>
        </div>

        <button className="w-full bg-linear-to-r from-blue-600 to-violet-600 text-white text-[11px] font-black rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md shadow-blue-200">
          <span>Generate Monthly Payslips</span>
          <span className="opacity-70">→</span>
        </button>
      </div>
    </div>

    <div className="absolute -top-4 -right-4 bg-white border border-slate-200 rounded-xl shadow-xl px-3 py-2 flex items-center gap-2">
      <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xs">✓</div>
      <div>
        <div className="text-[10px] font-black text-slate-800">Leave Approved</div>
        <div className="text-[9px] text-slate-400">Just now</div>
      </div>
    </div>
    <div className="absolute -bottom-4 -left-4 bg-white border border-slate-200 rounded-xl shadow-xl px-3 py-2 flex items-center gap-2">
      <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xs">$</div>
      <div>
        <div className="text-[10px] font-black text-slate-800">Payslips Sent</div>
        <div className="text-[9px] text-slate-400">52 employees</div>
      </div>
    </div>
  </div>
);

const HeroSection = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="absolute inset-0 landing-mesh-bg pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#475569 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-0">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          <div className="pb-16 sm:pb-24">
            <div className="inline-flex items-center gap-2 bg-linear-to-r from-blue-50 to-violet-50 border border-blue-100 rounded-full px-4 py-2 mb-8 shadow-sm">
              <Sparkles size={12} className="text-violet-500" />
              <span className="text-[11px] font-black uppercase tracking-widest text-blue-700">Built for E2X Infotech</span>
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.03] mb-6">
              <span className="text-slate-900">HR that</span>
              <br />
              <span className="landing-gradient-text">runs itself.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-500 font-medium leading-relaxed mb-10 max-w-lg">
              Attendance, payroll, leaves, tasks, letters — everything your HR team
              does every day, now automated and done in minutes.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="mailto:e2xinfotech@gmail.com"
                className="h-12 px-8 bg-linear-to-r from-blue-600 to-violet-600 text-white text-sm font-black uppercase tracking-wider rounded-xl hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-blue-200 flex items-center gap-2"
              >
                <Mail size={15} />
                Contact Us
              </a>
              <a
                href="#features"
                className="h-12 px-8 bg-slate-100 text-slate-700 text-sm font-black uppercase tracking-wider rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2"
              >
                Explore Features
                <ChevronDown size={15} />
              </a>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {["No spreadsheets", "No paper forms", "No follow-up emails", "One login for everything"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-slate-500 font-semibold">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block pb-8">
            <MockDashboard />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border-t border-slate-800 py-3 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="animate-marquee flex gap-0 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-5">
              <div className="w-1 h-1 bg-blue-500 rounded-full shrink-0" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest shrink-0">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
