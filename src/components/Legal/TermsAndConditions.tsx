import LegalLayout from "./LegalLayout";

const TermsAndConditions = () => {
  return (
    <LegalLayout title="Terms &amp; Conditions" lastUpdated="10 August 2026">
      <p>
        These Terms &amp; Conditions ("<strong>Terms</strong>") govern access
        to and use of the HR Space web application and mobile app
        ("<strong>HR Space</strong>", "<strong>the Platform</strong>"),
        provided by <strong>E2X Infotech</strong> for its own employees. By
        logging into HR Space, you agree to these Terms.
      </p>

      <h2>1. Who May Use HR Space</h2>
      <p>
        HR Space is an internal tool. Access is provisioned exclusively by
        E2X Infotech to its current employees, interns, and authorised
        personnel. There is no public registration; your account is created
        and its role/permissions are assigned by HR or an administrator.
      </p>

      <h2>2. Your Account</h2>
      <ul>
        <li>You are responsible for keeping your login credentials confidential and for all activity under your account.</li>
        <li>HR Space enforces a limit on the number of devices linked to your account at one time; an administrator can reset this if you change devices.</li>
        <li>Notify HR or IT immediately if you suspect unauthorised access to your account.</li>
        <li>Your access is tied to your employment; it will be suspended or removed on separation from the Company, per standard offboarding.</li>
      </ul>

      <h2>3. Acceptable Use</h2>
      <p>You agree to use HR Space only for its intended purpose — managing your own attendance, leave, tasks, documents, and viewing your salary/payroll information — and agree not to:</p>
      <ul>
        <li>Submit false attendance, location, or leave information</li>
        <li>Attempt to access data, records, or accounts you are not authorised to view</li>
        <li>Upload documents that are not genuinely yours or that you do not have the right to submit</li>
        <li>Interfere with, reverse engineer, or attempt to disrupt the Platform's normal operation</li>
        <li>Use the Platform for any purpose unrelated to your employment with E2X Infotech</li>
      </ul>

      <h2>4. Attendance &amp; Location Data</h2>
      <p>
        Clocking in or out through HR Space captures your device's location
        and IP address at that moment, which becomes part of your official
        attendance record. Submitting attendance from a location, or with
        location services disabled where required, may be treated as a
        policy exception subject to your Company's attendance and
        correction-request policies.
      </p>

      <h2>5. Payroll &amp; Salary Information</h2>
      <p>
        Salary structures, payslips, and payroll history shown in HR Space
        are generated and maintained by HR/Admin. HR Space displays this
        information for your reference; it does not itself constitute a
        contractual offer or amendment to your compensation. Discrepancies
        should be reported to HR directly.
      </p>

      <h2>6. Documents You Submit</h2>
      <p>
        By uploading a document (ID proof, certificates, cancelled cheque,
        etc.) you confirm it is authentic, accurate, and that you have the
        right to submit it for your employment record. E2X Infotech may
        request re-verification or removal of a document at its discretion.
      </p>

      <h2>7. Availability</h2>
      <p>
        We aim to keep HR Space available and reliable, but the Platform is
        provided "as is" without guaranteeing uninterrupted access.
        Scheduled maintenance, updates, or unforeseen issues may cause
        temporary downtime.
      </p>

      <h2>8. Intellectual Property</h2>
      <p>
        HR Space, including its design, code, and branding, is the property
        of E2X Infotech. Nothing in these Terms grants you any ownership
        right in the Platform beyond the limited right to use it as an
        employee.
      </p>

      <h2>9. Termination of Access</h2>
      <p>
        E2X Infotech may suspend or terminate your access to HR Space at any
        time, including on separation from the Company, or on reasonable
        belief that you have violated these Terms or misused the Platform.
      </p>

      <h2>10. Limitation of Liability</h2>
      <p>
        HR Space is an internal operational tool. To the extent permitted by
        law, E2X Infotech is not liable for indirect or consequential losses
        arising from your use of the Platform, other than as required by
        applicable employment or consumer protection law.
      </p>

      <h2>11. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of HR
        Space after an update constitutes acceptance of the revised Terms.
        The "Last updated" date above reflects the latest revision.
      </p>

      <h2>12. Governing Law</h2>
      <p>
        These Terms are governed by the laws of India. Any dispute arising
        from these Terms or your use of HR Space will be subject to the
        exclusive jurisdiction of the courts having competence over E2X
        Infotech's registered office.
      </p>

      <h2>13. Related Policies</h2>
      <p>
        Please also read our{" "}
        <a href="/privacy-policy">Privacy Policy</a> and{" "}
        <a href="/data-deletion">Data Deletion</a> page, which form part of
        the agreement between you and E2X Infotech regarding HR Space.
      </p>

      <h2>14. Contact Us</h2>
      <p>
        Questions about these Terms can be sent to{" "}
        <a href="mailto:e2xinfotech@gmail.com">e2xinfotech@gmail.com</a> or
        raised with your HR representative.
      </p>
    </LegalLayout>
  );
};

export default TermsAndConditions;
