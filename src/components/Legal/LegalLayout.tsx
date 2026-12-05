import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import Navbar from "@/components/Landing/Navbar";

const LegalLayout = ({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="mb-10">
          <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">
            HR Space · E2X Infotech
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            {title}
          </h1>
          <p className="text-sm text-slate-400 font-semibold">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div className="space-y-8 text-sm text-slate-600 leading-relaxed [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-slate-900 [&_h2]:tracking-tight [&_h2]:mb-3 [&_h3]:text-sm [&_h3]:font-black [&_h3]:text-slate-800 [&_h3]:uppercase [&_h3]:tracking-widest [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:mb-3 [&_li]:font-medium [&_strong]:font-bold [&_strong]:text-slate-800 [&_a]:text-blue-600 [&_a]:font-semibold [&_a]:hover:underline">
          {children}
        </div>

        <div className="mt-14 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-400 font-medium">
            Questions about this page?{" "}
            <a
              href="mailto:e2xinfotech@gmail.com"
              className="text-blue-600 font-bold hover:underline inline-flex items-center gap-1"
            >
              <Mail size={12} />
              e2xinfotech@gmail.com
            </a>
          </p>
          <Link
            to="/hr-space-by-e2x-infotech"
            className="text-xs font-black text-slate-500 uppercase tracking-widest hover:text-blue-600 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LegalLayout;
