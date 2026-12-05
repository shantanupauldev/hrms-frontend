import { z } from "zod";

export const updateProfileSchema = z.object({
  phone: z.string().min(10).optional(),
  address: z.string().min(3).optional(),
  fatherName: z.string().optional(),
  motherName: z.string().optional(),
  emergencyPhone: z.string().min(10).optional(),
  bloodGroup: z.string().optional(),
});

export const changePasswordSchema = z.object({
  oldPassword: z.string().min(6, "Old password is required"),
  newPassword: z
    .string()
    .min(8, "Minimum 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[a-z]/, "Must contain lowercase letter")
    .regex(/[0-9]/, "Must contain a number")
    .regex(/[^A-Za-z0-9]/, "Must contain a special character"),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
