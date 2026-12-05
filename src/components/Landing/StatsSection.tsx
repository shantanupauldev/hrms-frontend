import { Layers, ShieldCheck, TrendingDown, Zap } from "lucide-react";

const stats = [
  { icon: Layers,       number: "15+",   label: "HR Modules",          sub: "Every task covered",           gradient: "from-blue-500 to-blue-700" },
  { icon: ShieldCheck,  number: "5",     label: "Access Roles",         sub: "Right access for everyone",    gradient: "from-violet-500 to-purple-700" },
  { icon: TrendingDown, number: "0",     label: "Spreadsheets Needed",  sub: "Everything is automated",      gradient: "from-emerald-500 to-teal-700" },
  { icon: Zap,          number: "1",     label: "Login for Everything", sub: "One platform, full control",   gradient: "from-amber-500 to-orange-600" },
];

const StatsSection = () => {
  return (
    <section className="bg-slate-950 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-center text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-10">
          By the Numbers
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="group relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 sm:p-8 text-center overflow-hidden hover:bg-white/[0.06] transition-colors"
              >
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${s.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className={`w-10 h-10 bg-gradient-to-br ${s.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg opacity-90 group-hover:opacity-100 transition-opacity`}>
                  <Icon size={18} className="text-white" />
                </div>

                <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-1">{s.number}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</div>
                <div className="text-xs text-slate-600 font-medium">{s.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
