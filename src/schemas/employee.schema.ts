import { z } from "zod";

export const createEmployeeSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid personal email"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  employeeCode: z.string().min(3, "Employee code is required"),
  department: z.string().min(2, "Department is required"),
  designation: z.string().min(2, "Designation is required"),
  dateOfJoining: z.string().min(1, "Date of joining is required"),
  dateOfBirthday: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female", "Other"]),

  employeeType: z.enum(["Permanent", "Contract"]),

  officialEmail: z.string().email("Invalid official email"),
  location: z.string().min(2, "Location is required"),

  managerId: z.union([z.string(), z.number()]).nullable().optional(),

  bankName: z.string().min(2, "Bank name is required"),
  bankAccount: z.string().min(9, "Invalid bank account number"),
  pfId: z.string().min(3, "PF ID is required"),

  panCard: z
    .string()
    .regex(/[A-Z]{5}[0-9]{4}[A-Z]{1}/, "Invalid PAN format"),

  aadharNo: z
    .string()
    .regex(/^xxxx-xxxx-\d{4}$/, "Aadhar must be in xxxx-xxxx-1234 format"),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;
