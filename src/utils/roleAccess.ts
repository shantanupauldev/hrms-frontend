export type Role =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "HR"
  | "MANAGER"
  | "EMPLOYEE";

export const hasRole = (
  userRoles: Role[],
  allowedRoles: Role[]
) => allowedRoles.some((r) => userRoles.includes(r));
