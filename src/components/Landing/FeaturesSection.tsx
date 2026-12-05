import { Clock, CalendarCheck, Wallet, CheckSquare, Users, FolderOpen, FileText, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "Attendance Without Phone Calls",
    badge: "Attendance",
    description: "Your team clocks in from their phone — you see it instantly. GPS location and IP address captured automatically at every check-in. No registers, no calls, no confusion.",
    points: ["Single-click clock in/out", "Live company-wide attendance view", "Monthly reports auto-generated", "Admin drills into any employee record"],
    wide: true,
    gradient: "from-blue-600 to-blue-800",
    light: "bg-blue-50",
    iconBg: "bg-blue-100 text-blue-600",
    badgeBg: "bg-blue-600",
    dot: "bg-blue-500",
    glow: "shadow-blue-100",
  },
  {
    icon: CalendarCheck,
    title: "Leave Approvals in Minutes",
    badge: "Leaves",
    description: "Apply in 30 seconds. Approve in one click. Leave balance always visible. No emails, no paper, no follow-ups.",
    points: ["All leave types covered", "One-click approve/reject", "Balance always visible"],
    wide: false,
    gradient: "from-violet-600 to-purple-700",
    light: "bg-violet-50",
    iconBg: "bg-violet-100 text-violet-600",
    badgeBg: "bg-violet-600",
    dot: "bg-violet-500",
    glow: "shadow-violet-100",
  },
  {
    icon: Wallet,
    title: "Payslips Without Excel",
    badge: "Payroll",
    description: "Build salary structures once. Generate PDF payslips every month. Email them directly — all from one screen.",
    points: ["Custom salary components", "PDF payslips instantly", "Email dispatch built in"],
    wide: false,
    gradient: "from-emerald-600 to-teal-700",
    light: "bg-emerald-50",
    iconBg: "bg-emerald-100 text-emerald-600",
    badgeBg: "bg-emerald-600",
    dot: "bg-emerald-500",
    glow: "shadow-emerald-100",
  },
  {
    icon: CheckSquare,
    title: "Assign Work, See It Done",
    badge: "Tasks",
    description: "Create tasks with deadlines and priorities. Track progress in real time. Review and give feedback — without a single status meeting.",
    points: ["Deadlines and priority levels", "Subtasks and comments thread"],
    wide: false,
    gradient: "from-amber-500 to-orange-600",
    light: "bg-amber-50",
    iconBg: "bg-amber-100 text-amber-600",
    badgeBg: "bg-amber-500",
    dot: "bg-amber-500",
    glow: "shadow-amber-100",
  },
  {
    icon: Users,
    title: "Every Employee, One Profile",
    badge: "Employees",
    description: "Every employee's joining date, department, bank info, and manager — in one clean, always-updated profile.",
    points: ["Complete digital profiles", "Fast onboarding form"],
    wide: false,
    gradient: "from-sky-500 to-cyan-600",
    light: "bg-sky-50",
    iconBg: "bg-sky-100 text-sky-600",
    badgeBg: "bg-sky-600",
    dot: "bg-sky-500",
    glow: "shadow-sky-100",
  },
  {
    icon: FolderOpen,
    title: "Documents in a Vault, Not a Drawer",
    badge: "Documents",
    description: "Employees upload and manage their own files. HR sees everything centrally. Profile photos sync across the entire app. Zero physical filing.",
    points: ["Self-managed document vault", "HR sees all files in one view", "Profile photos auto-synced", "Any file type, stored securely"],
    wide: true,
    gradient: "from-rose-600 to-pink-700",
    light: "bg-rose-50",
    iconBg: "bg-rose-100 text-rose-600",
    badgeBg: "bg-rose-600",
    dot: "bg-rose-500",
    glow: "shadow-rose-100",
  },
  {
    icon: FileText,
    title: "HR Letters in Seconds",
    badge: "Letters",
    description: "Pick a template, generate the letter, sign digitally, and send. No Word docs, no copy-pasting, no reformatting.",
    points: ["Reusable letter templates", "Digital signature built in"],
    wide: false,
    gradient: "from-indigo-600 to-indigo-800",
    light: "bg-indigo-50",
    iconBg: "bg-indigo-100 text-indigo-600",
    badgeBg: "bg-indigo-600",
    dot: "bg-indigo-500",
    glow: "shadow-indigo-100",
  },
  {
    icon: ShieldCheck,
    title: "Everyone Sees Only What They Should",
    badge: "Role Access",
    description: "Five roles, precise permissions. HR can't see payroll without admin rights. Every button, every menu — enforced automatically.",
    points: ["5 built-in roles", "Fine-grained custom permissions"],
    wide: false,
    gradient: "from-teal-600 to-teal-800",
    light: "bg-teal-50",
    iconBg: "bg-teal-100 text-teal-600",
    badgeBg: "bg-teal-600",
    dot: "bg-teal-500",
    glow: "shadow-teal-100",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-black text-blue-600 uppercase tracking-[0.25em]">What HR Space Does</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mt-3 mb-4">
            Every HR task,{" "}
            <span className="landing-gradient-text">finally automated.</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed font-medium">
            No jargon. No complicated setup. Just tools that work the way your team already thinks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto">
          {features.map((f) => {
            const Icon = f.icon;
            const isWide = f.wide;

            return (
              <div
                key={f.badge}
                className={`group relative bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${f.glow} ${isWide ? "sm:col-span-2" : ""}`}
              >
                <div className={`h-1 bg-gradient-to-r ${f.gradient}`} />

                <div className={`p-6 ${isWide ? "sm:flex sm:gap-8" : ""}`}>
                  <div className={`${isWide ? "sm:shrink-0" : ""}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${f.iconBg}`}>
                        <Icon size={20} />
                      </div>
                      <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg text-white ${f.badgeBg}`}>
                        {f.badge}
                      </span>
                    </div>

                    <h3 className={`font-black text-slate-900 tracking-tight mb-2 leading-snug ${isWide ? "text-xl sm:text-2xl" : "text-base"}`}>
                      {f.title}
                    </h3>

                    <p className="text-slate-500 text-sm leading-relaxed">
                      {f.description}
                    </p>
                  </div>

                  <ul className={`space-y-2 ${isWide ? "sm:border-l sm:border-slate-100 sm:pl-8 sm:min-w-[200px] mt-4 sm:mt-0 sm:flex sm:flex-col sm:justify-center" : "mt-4"}`}>
                    {f.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${f.dot}`} />
                        <span className="text-slate-700 font-semibold">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
