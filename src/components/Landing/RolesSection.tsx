import { Crown, Settings, Heart, UserCheck, Briefcase } from "lucide-react";

const roles = [
  {
    icon: Crown,
    role: "Super Admin",
    tagline: "Full control over everything.",
    perks: ["Full system access", "Manage all roles & users", "Company-wide reports", "Configure all permissions"],
    gradient: "from-violet-600 via-purple-600 to-indigo-700",
    glow: "shadow-violet-200",
    ring: "ring-violet-100",
  },
  {
    icon: Settings,
    role: "Admin",
    tagline: "Run day-to-day HR operations.",
    perks: ["Manage all employees", "Process payroll & slips", "Approve leaves & tasks", "Access all HR modules"],
    gradient: "from-blue-600 via-blue-600 to-cyan-600",
    glow: "shadow-blue-200",
    ring: "ring-blue-100",
  },
  {
    icon: Heart,
    role: "HR",
    tagline: "People operations, fully covered.",
    perks: ["Employee profile management", "Leaves & attendance", "Generate HR letters", "Manage roles & access"],
    gradient: "from-rose-500 via-pink-500 to-fuchsia-600",
    glow: "shadow-rose-200",
    ring: "ring-rose-100",
  },
  {
    icon: UserCheck,
    role: "Manager",
    tagline: "Own your team, independently.",
    perks: ["Approve team leaves", "Assign & review tasks", "Track team attendance", "Performance analytics"],
    gradient: "from-amber-500 via-orange-500 to-red-500",
    glow: "shadow-amber-200",
    ring: "ring-amber-100",
  },
  {
    icon: Briefcase,
    role: "Employee",
    tagline: "Everything you need, self-served.",
    perks: ["Clock in and out daily", "Apply & track leaves", "View payslips & salary", "Submit & track tasks"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    glow: "shadow-emerald-200",
    ring: "ring-emerald-100",
  },
];

const RolesSection = () => {
  return (
    <section id="roles" className="bg-slate-50 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-black text-blue-600 uppercase tracking-[0.25em]">Built for Every Role</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mt-3 mb-4">
            One platform.{" "}
            <span className="landing-gradient-text">Five experiences.</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium leading-relaxed">
            Every person sees exactly what they need — and nothing they don't.
            Access is automatic, based on their role.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {roles.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.role}
                className={`group relative bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ring-2 ring-transparent hover:${r.ring}`}
              >
                <div className={`bg-gradient-to-br ${r.gradient} p-5`}>
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3 border border-white/30">
                    <Icon size={19} className="text-white" />
                  </div>
                  <div className="text-[9px] font-black text-white/60 uppercase tracking-widest leading-none mb-1">Role</div>
                  <h3 className="text-lg font-black text-white tracking-tight leading-tight">{r.role}</h3>
                </div>

                <div className="p-5">
                  <p className="text-xs font-bold text-slate-400 mb-4 leading-snug">{r.tagline}</p>
                  <ul className="space-y-2">
                    {r.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2 text-[11px] text-slate-600 font-semibold">
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full shrink-0 group-hover:bg-slate-400 transition-colors" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-slate-400 font-medium mt-10 max-w-lg mx-auto">
          Roles are assigned by HR Admin. Permissions can be customised further at the individual user level.
        </p>
      </div>
    </section>
  );
};

export default RolesSection;
