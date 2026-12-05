import { Link } from "@tanstack/react-router";
import { LogIn, Mail, MessageCircle, Phone } from "lucide-react";

const contactOptions = [
  {
    icon: Mail,
    label: "Email Us",
    value: "e2xinfotech@gmail.com",
    href: "mailto:e2xinfotech@gmail.com",
    description: "Send us a message anytime",
    gradient: "from-blue-600 to-blue-700",
    glow: "shadow-blue-500/30",
  },
  {
    icon: MessageCircle,
    label: "Get a Demo",
    value: "Schedule a walkthrough",
    href: "mailto:e2xinfotech@gmail.com?subject=HR Space Demo Request",
    description: "See HR Space live in 30 minutes",
    gradient: "from-violet-600 to-purple-700",
    glow: "shadow-violet-500/30",
  },
  {
    icon: Phone,
    label: "Talk to Us",
    value: "Request a call",
    href: "mailto:e2xinfotech@gmail.com?subject=Call Request - HR Space",
    description: "We'll reach out within 24 hours",
    gradient: "from-emerald-600 to-teal-700",
    glow: "shadow-emerald-500/30",
  },
];

const CTASection = () => {
  return (
    <section id="contact" className="relative bg-white overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 landing-mesh-bg pointer-events-none opacity-60" />
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(#475569 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
            <Mail size={12} className="text-blue-600" />
            <span className="text-[11px] font-black uppercase tracking-widest text-blue-700">Get in Touch</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-5">
            Ready to transform
            <br />
            <span className="landing-gradient-text">your HR operations?</span>
          </h2>

          <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xl mx-auto">
            Contact us and we'll show you how HR Space can save your team
            hours every single week — starting from day one.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mb-12">
          {contactOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <a
                key={opt.label}
                href={opt.href}
                className={`group relative bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-2xl ${opt.glow} hover:-translate-y-1.5 transition-all duration-300 block`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${opt.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{opt.label}</div>
                <div className="text-base font-black text-slate-900 mb-1">{opt.value}</div>
                <div className="text-sm text-slate-500 font-medium">{opt.description}</div>

                <div className="absolute top-5 right-5 w-7 h-7 bg-slate-50 group-hover:bg-blue-50 rounded-lg flex items-center justify-center text-slate-300 group-hover:text-blue-500 transition-all text-sm font-bold">
                  →
                </div>
              </a>
            );
          })}
        </div>

        <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 overflow-hidden text-center">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "24px 24px" }}
          />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-32 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative">
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-3">Direct Line</p>
            <a
              href="mailto:e2xinfotech@gmail.com"
              className="text-2xl sm:text-3xl font-black text-white hover:text-blue-400 transition-colors block mb-2"
            >
              e2xinfotech@gmail.com
            </a>
            <p className="text-slate-500 text-sm font-medium mb-8">We respond within 24 hours — usually much sooner.</p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:e2xinfotech@gmail.com?subject=HR Space Enquiry"
                className="inline-flex items-center gap-2 h-12 px-7 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-black uppercase tracking-wider rounded-xl hover:opacity-90 hover:scale-[1.02] transition-all shadow-xl shadow-blue-900/40"
              >
                <Mail size={15} />
                Send Us a Message
              </a>
              <Link
                to="/auth/login"
                className="inline-flex items-center gap-2 h-12 px-7 bg-white/10 border border-white/20 text-white text-sm font-black uppercase tracking-wider rounded-xl hover:bg-white/20 transition-all"
              >
                <LogIn size={15} />
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
