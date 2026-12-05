import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import FeaturesSection from "./FeaturesSection";
import RolesSection from "./RolesSection";
import HowItWorksSection from "./HowItWorksSection";
import CTASection from "./CTASection";
import { Mail } from "lucide-react";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <RolesSection />
      <HowItWorksSection />
      <CTASection />

      <footer className="bg-slate-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="grid sm:grid-cols-3 gap-8 mb-10">

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-900/40">
                  HS
                </div>
                <div>
                  <div className="text-sm font-black text-white tracking-tight">HR Space</div>
                  <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">E2X Infotech</div>
                </div>
              </div>
              <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xs">
                The all-in-one HR management platform built to automate every HR task from day one.
              </p>
            </div>

            <div>
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Navigation</div>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Features", href: "#features" },
                  { label: "Who It's For", href: "#roles" },
                  { label: "How It Works", href: "#how-it-works" },
                  { label: "Contact Us", href: "#contact" },
                ].map((l) => (
                  <a key={l.label} href={l.href} className="text-sm text-slate-500 font-semibold hover:text-white transition-colors w-fit">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Contact</div>
              <a
                href="mailto:e2xinfotech@gmail.com"
                className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-blue-400 transition-colors font-semibold mb-2 group"
              >
                <Mail size={14} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                e2xinfotech@gmail.com
              </a>
              <p className="text-xs text-slate-600 font-medium">E2X Infotech<br />Internal HR Platform</p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-600 font-medium">
              © 2025 E2X Infotech. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <a href="/privacy-policy" className="text-[11px] text-slate-500 font-bold hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-and-conditions" className="text-[11px] text-slate-500 font-bold hover:text-white transition-colors">
                Terms &amp; Conditions
              </a>
              <a href="/data-deletion" className="text-[11px] text-slate-500 font-bold hover:text-white transition-colors">
                Data Deletion
              </a>
            </div>
            <p className="text-[11px] text-slate-700 font-medium">
              Built with ❤ for E2X Infotech's HR team
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
