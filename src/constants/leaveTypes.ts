export const LEAVE_TYPE_OPTIONS = [
  { label: "Paid Leave", value: "PAID_LEAVE" },
  { label: "Sick Leave", value: "SICK_LEAVE" },
  { label: "Unpaid Leave", value: "UNPAID_LEAVE" },
  { label: "Unplanned Leave", value: "UNPLANNED_LEAVE" },
  { label: "Casual Leave", value: "CASUAL_LEAVE" },
  { label: "Maternity Leave", value: "MATERNITY_LEAVE" },
  { label: "Paternity Leave", value: "PATERNITY_LEAVE" },
  { label: "Compensatory Off", value: "COMPENSATORY_OFF" },
  { label: "Work From Home", value: "WORK_FROM_HOME" },
  { label: "Half Day Leave", value: "HALF_DAY_LEAVE" },
  { label: "Half Day Sick", value: "HALF_DAY_SICK_LEAVE" },
  { label: "Half Day Unpaid", value: "HALF_DAY_UNPAID_LEAVE" },
  { label: "Half Day Work From Home", value: "HALF_DAY_WORK_FROM_HOME" },
  { label: "Event", value: "EVENT" },
  { label: "Optional Leave", value: "OPTIONAL_LEAVE" },
] as const;

export type LeaveTypeUI =
  (typeof LEAVE_TYPE_OPTIONS)[number]["value"];