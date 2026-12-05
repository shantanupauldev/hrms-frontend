import { UserPlus, Smartphone, CheckCheck, BarChart3 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "HR sets up the team",
    description: "Add employees, assign roles, set up departments. Takes about 10 minutes for 50 people. After that, everything runs automatically.",
    who: "HR Admin",
    gradient: "from-blue-600 to-cyan-600",
    border: "border-blue-500/30",
  },
  {
    number: "02",
    icon: Smartphone,
    title: "Employees use it every day",
    description: "Clock in, apply for leaves, view payslips, and submit tasks — from one login. No training needed. Works like any modern app.",
    who: "Employees",
    gradient: "from-violet-600 to-purple-600",
    border: "border-violet-500/30",
  },
  {
    number: "03",
    icon: CheckCheck,
    title: "Managers stay in control",
    description: "Approve team leaves, assign and review tasks, check attendance — without calling HR for reports. Everything they need, in their view.",
    who: "Managers",
    gradient: "from-amber-500 to-orange-500",
    border: "border-amber-500/30",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "HR runs operations smoothly",
    description: "Process payroll, generate letters, track attendance, manage documents — from one clean dashboard. Zero spreadsheets, zero manual work.",
    who: "HR Team",
    gradient: "from-emerald-600 to-teal-600",
    border: "border-emerald-500/30",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="bg-slate-950 py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-black text-blue-500 uppercase tracking-[0.25em]">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight mt-3 mb-4">
            Simple for everyone.{" "}
            <span className="text-blue-400">Powerful for HR.</span>
          </h2>
          <p className="text-slate-400 text-lg font-medium leading-relaxed">
            Whether you are the HR admin or a new employee on day one — HR Space just works.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative group">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+10px)] z-10 text-slate-700">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}

                <div className={`h-full bg-white/[0.04] border ${step.border} rounded-2xl p-6 hover:bg-white/[0.08] transition-all hover:border-white/20`}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <span className="text-3xl font-black text-white/10 tracking-tight">{step.number}</span>
                  </div>

                  <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r ${step.gradient} bg-clip-text mb-3`}>
                    <span className="text-[9px] font-black uppercase tracking-widest text-transparent bg-gradient-to-r from-current to-current"
                      style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
                    </span>
                  </div>
                  <div className={`text-[9px] font-black uppercase tracking-widest mb-3 bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                    {step.who}
                  </div>

                  <h3 className="text-base font-black text-white tracking-tight mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
