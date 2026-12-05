import { Mail, Trash2 } from "lucide-react";
import LegalLayout from "./LegalLayout";

const DataDeletion = () => {
  return (
    <LegalLayout title="Account &amp; Data Deletion" lastUpdated="10 August 2026">
      <p>
        HR Space accounts are provisioned by E2X Infotech for its employees;
        there is no self-service sign-up, so there is no in-app "delete my
        account" button — deletion is handled by HR/Admin on request, to
        make sure statutory employment records aren't removed by mistake.
        This page explains exactly how to request it, and what happens to
        your data when you do.
      </p>

      <h2>How to Request Deletion</h2>
      <p>Send a deletion request using either option below. Please include your full name and employee code/ID so we can locate your record.</p>

      <div className="not-prose grid sm:grid-cols-2 gap-3 my-6">
        <a
          href="mailto:e2xinfotech@gmail.com?subject=HR%20Space%20-%20Data%20Deletion%20Request&body=Full%20Name%3A%0AEmployee%20Code%2FID%3A%0AReason%20(optional)%3A"
          className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 hover:border-blue-300 hover:bg-blue-50/40 transition-colors group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-blue-200">
            <Mail size={17} />
          </div>
          <div>
            <div className="text-sm font-black text-slate-800">Email HR</div>
            <div className="text-xs text-slate-500 font-semibold">e2xinfotech@gmail.com</div>
          </div>
        </a>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-5 py-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
            <Trash2 size={17} />
          </div>
          <div>
            <div className="text-sm font-black text-slate-800">Ask HR Directly</div>
            <div className="text-xs text-slate-500 font-semibold">In person or via your HR contact</div>
          </div>
        </div>
      </div>

      <h2>What Happens Next</h2>
      <ul>
        <li>We acknowledge your request within <strong>7 business days</strong>.</li>
        <li>We verify your identity and employment status before processing.</li>
        <li>Deletable data is removed within <strong>30 days</strong> of a verified request, or sooner where your employment separation process already schedules it.</li>
        <li>You will lose access to HR Space once your account is deleted.</li>
      </ul>

      <h2>What Gets Deleted vs. What We Must Keep</h2>
      <p>
        Most of your data can be deleted on request. Some records must be
        retained for a period even after a deletion request, because Indian
        labour, payroll, and tax law require it — this is a legal
        obligation, not a choice we're making with your data.
      </p>

      <h3>Deleted on request</h3>
      <ul>
        <li>Profile details: address, blood group, emergency contact, father's/mother's name</li>
        <li>Uploaded documents (profile photo, certificates, ID proofs) once no longer required for compliance</li>
        <li>Device identifiers and login sessions</li>
        <li>In-app notifications and daily task-update notes</li>
        <li>Task assignments and time-tracking logs not tied to a billing or client record</li>
      </ul>

      <h3>Retained where legally required</h3>
      <ul>
        <li>Attendance and payroll/salary records — retained for the statutory period required for tax and labour-law compliance</li>
        <li>PAN and Aadhaar details tied to payroll filings, retained as required by tax law</li>
        <li>Records needed to resolve an open dispute, audit, or legal proceeding, until it is resolved</li>
      </ul>
      <p>
        Any data retained under this section is kept solely for that legal
        purpose, access-restricted, and deleted once the legal retention
        period lapses.
      </p>

      <h2>Partial Deletion</h2>
      <p>
        If you only want specific data corrected or removed (for example, an
        old document you uploaded by mistake) rather than your full account,
        say so in your request — we can action a partial correction without
        removing your account.
      </p>

      <h2>Related</h2>
      <p>
        See our <a href="/privacy-policy">Privacy Policy</a> for the full
        list of data we collect and why, and our{" "}
        <a href="/terms-and-conditions">Terms &amp; Conditions</a> for how
        your account and access work.
      </p>
    </LegalLayout>
  );
};

export default DataDeletion;
