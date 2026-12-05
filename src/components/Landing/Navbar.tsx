import { Link } from "@tanstack/react-router";
import { LogIn, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100/80 shadow-sm shadow-slate-100">
      <div className="h-0.5 bg-gradient-to-r from-blue-600 via-violet-500 to-blue-600" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">

        <Link to="/hr-space-by-e2x-infotech" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-blue-200 group-hover:shadow-blue-300 transition-shadow">
            HS
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-slate-900 tracking-tight text-base">HR Space</span>
            <span className="text-[9px] text-slate-400 font-bold tracking-[0.2em] uppercase">by E2X Infotech</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Features", href: "#features" },
            { label: "Who It's For", href: "#roles" },
            { label: "How It Works", href: "#how-it-works" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-200 rounded-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:e2xinfotech@gmail.com"
            className="hidden sm:flex h-9 px-4 items-center gap-2 border border-blue-200 text-blue-600 text-xs font-black uppercase tracking-wider rounded-xl hover:bg-blue-50 transition-all"
          >
            <Mail size={13} />
            Contact Us
          </a>
          <Link
            to="/auth/login"
            className="hidden sm:flex h-9 px-4 items-center gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-black uppercase tracking-wider rounded-xl hover:opacity-90 transition-all shadow-md shadow-blue-200"
          >
            <LogIn size={13} />
            Login
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-9 w-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-100 px-5 py-5 flex flex-col gap-4 shadow-lg">
          <a href="#features" onClick={() => setOpen(false)} className="text-sm font-semibold text-slate-600 hover:text-blue-600">Features</a>
          <a href="#roles" onClick={() => setOpen(false)} className="text-sm font-semibold text-slate-600 hover:text-blue-600">Who It's For</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} className="text-sm font-semibold text-slate-600 hover:text-blue-600">How It Works</a>
          <div className="flex items-center gap-2 pt-1">
            <a
              href="mailto:e2xinfotech@gmail.com"
              className="flex items-center gap-2 h-10 px-4 border border-blue-200 text-blue-600 text-xs font-black uppercase tracking-wider rounded-xl"
            >
              <Mail size={13} />
              Contact Us
            </a>
            <Link
              to="/auth/login"
              className="flex items-center gap-2 h-10 px-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-black uppercase tracking-wider rounded-xl"
            >
              <LogIn size={13} />
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
