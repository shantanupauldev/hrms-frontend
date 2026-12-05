import LegalLayout from "./LegalLayout";

const PrivacyPolicy = () => {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="10 August 2026">
      <p>
        HR Space ("<strong>HR Space</strong>", "<strong>we</strong>",
        "<strong>us</strong>") is an internal HR management platform built
        and operated by <strong>E2X Infotech</strong> ("<strong>E2X
        Infotech</strong>", "<strong>the Company</strong>") for its own
        employees. This Privacy Policy explains what data the HR Space web
        application and mobile app collect, why, how it is used, and the
        rights you have over it.
      </p>
      <p>
        HR Space is <strong>not</strong> a public consumer product. Access is
        provisioned by E2X Infotech to its employees only; there is no public
        sign-up. By using HR Space you acknowledge this policy applies to
        your use of the platform as part of your employment.
      </p>

      <h2>1. Who We Are</h2>
      <p>
        E2X Infotech is the data controller for the personal data described
        in this policy. HR Space is self-hosted and operated by E2X Infotech
        — we do not use third-party analytics, advertising, or data-broker
        services inside the app.
      </p>

      <h2>2. Data We Collect</h2>
      <p>We collect the following categories of data as part of normal HR operations:</p>

      <h3>Account &amp; Identity</h3>
      <ul>
        <li>Full name, corporate and personal email address, phone number</li>
        <li>Employee code, department, designation, employment type and status, date of joining, manager assignment</li>
        <li>Login credentials (password is stored hashed; we never store it in plain text) and a device identifier used to enforce our per-account device limit</li>
      </ul>

      <h3>Personal &amp; Emergency Details</h3>
      <ul>
        <li>Date of birth, blood group, residential address</li>
        <li>Father's and mother's name, emergency contact number</li>
      </ul>

      <h3>Government &amp; Financial Identifiers</h3>
      <ul>
        <li>PAN card number and Aadhaar number</li>
        <li>Bank name and bank account number, used solely for payroll disbursement records</li>
      </ul>

      <h3>Documents You Upload</h3>
      <p>At your or HR's discretion, the following document types may be uploaded and stored against your employee record:</p>
      <ul>
        <li>Profile photo, offer letter, relieving letter</li>
        <li>Cancelled cheque, final marksheet, school certificate</li>
        <li>Salary slip, police verification certificate</li>
      </ul>

      <h3>Attendance &amp; Location</h3>
      <ul>
        <li>Clock-in and clock-out timestamps</li>
        <li>
          <strong>Precise device location (GPS coordinates) and a
          human-readable address</strong>, captured only at the moment you
          clock in or clock out — HR Space does not track or collect your
          location in the background or at any other time
        </li>
        <li>The public IP address of the device you clock in/out from</li>
        <li>Daily task-update notes you submit at clock-out, and attendance correction requests you file (including any reason and requested-time text)</li>
      </ul>

      <h3>Leave, Payroll &amp; Tasks</h3>
      <ul>
        <li>Leave applications, types, dates, reasons, and approval history</li>
        <li>Salary structure and payslip data: basic pay, HRA, allowances, EPF, deductions, net pay, and payroll history</li>
        <li>Tasks assigned to you, task status, time logs, comments, and reviews</li>
        <li>In-app notifications sent to your account</li>
      </ul>

      <h2>3. Why We Collect It</h2>
      <p>Every data point above is collected strictly to run core HR functions:</p>
      <ul>
        <li>Verifying identity and enforcing account/device security</li>
        <li>Recording and verifying attendance, and detecting attendance-policy exceptions</li>
        <li>Processing leave requests and approvals</li>
        <li>Calculating and disbursing salary, and generating statutory payroll records</li>
        <li>Maintaining employment records required under Indian labour and tax law</li>
        <li>Assigning and tracking work, and notifying you of relevant HR events</li>
      </ul>
      <p>We do not use your data for advertising, and we do not sell or rent personal data to any third party.</p>

      <h2>4. Who Can See Your Data</h2>
      <p>
        Access inside HR Space is role-based. Your own records are visible
        to you; broader visibility (e.g. your team's attendance, or all
        employees' payroll) is limited to HR, Admin, Super Admin, or your
        direct manager, strictly as needed for their role. We do not share
        your personal data with external third parties, except:
      </p>
      <ul>
        <li>Our email delivery provider, solely to send you transactional notifications (e.g. leave approval, payslip emails) that you or HR trigger</li>
        <li>Where required to comply with a legal obligation, court order, or governmental request</li>
      </ul>

      <h2>5. Data Storage &amp; Security</h2>
      <p>
        Data is stored on servers operated by or on behalf of E2X Infotech.
        We apply reasonable technical safeguards — encrypted transport
        (HTTPS/TLS) for all app traffic, hashed password storage, and
        role-based access control — appropriate to the sensitivity of the
        data described above.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain your personal data for as long as your employment with E2X
        Infotech continues, and afterwards for as long as necessary to meet
        our legal, tax, and statutory record-keeping obligations under
        applicable Indian law (including payroll and tax records). Once
        those obligations lapse, data is deleted or anonymised. Exact
        retention periods for a given record type are available from HR on
        request.
      </p>

      <h2>7. Your Rights &amp; Deletion Requests</h2>
      <p>
        You may request access to, correction of, or deletion of your
        personal data by contacting HR or emailing{" "}
        <a href="mailto:e2xinfotech@gmail.com">e2xinfotech@gmail.com</a>. See
        our <a href="/data-deletion">Data Deletion</a> page for the full
        process. Note that some records (e.g. statutory payroll and tax
        records) cannot be deleted while a legal retention obligation
        applies, and deleting your account will end your access to HR
        Space.
      </p>

      <h2>8. Location Permission</h2>
      <p>
        The HR Space mobile app requests location access solely to timestamp
        and geo-tag your clock-in / clock-out action, so attendance records
        reflect where you were when you marked attendance. Location is read
        once per clock-in/out action; the app does not run background
        location tracking, and does not access your location for any
        purpose other than attendance marking.
      </p>

      <h2>9. Children's Data</h2>
      <p>
        HR Space is an employee platform and is not directed at, or knowingly
        used by, children. We do not knowingly collect data from anyone
        under the age of 18.
      </p>

      <h2>10. Governing Law</h2>
      <p>
        This policy is governed by the laws of India, including the Digital
        Personal Data Protection Act, 2023 and the Information Technology
        Act, 2000 and rules made thereunder.
      </p>

      <h2>11. Changes to This Policy</h2>
      <p>
        We may update this policy as HR Space evolves. Material changes will
        be reflected by updating the "Last updated" date above, and where
        appropriate, communicated to employees directly.
      </p>

      <h2>12. Contact Us</h2>
      <p>
        For any privacy question or request, email{" "}
        <a href="mailto:e2xinfotech@gmail.com">e2xinfotech@gmail.com</a> or
        contact your HR representative directly.
      </p>
    </LegalLayout>
  );
};

export default PrivacyPolicy;
