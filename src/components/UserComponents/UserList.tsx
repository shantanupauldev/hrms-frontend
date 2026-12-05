import { useEffect, useMemo, useState } from "react";
import { useAllUserList } from "@/hooks/useEmployees";
import {
  useUpdatePasswordByAdmin,
} from "@/hooks/useClientUser";
import { useRoles, useAssignUserRoles } from "@/hooks/useRole";
import Spinner from "../ui/Spinner";
import UserDevicesModal from "./UserDevicesModal";
import { useNavigate } from "@tanstack/react-router";
import { notify } from "@/lib/notify";
import {
  Eye,
  EyeOff,
  UserCog,
  Lock,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Search,
  X,
  Users,
  ShieldHalf,
  UsersRound,
  KeyRound,
} from "lucide-react";

const RoleColors: Record<string, string> = {
  SUPER_ADMIN: "bg-rose-50 text-rose-700 border-rose-200",
  ADMIN: "bg-amber-50 text-amber-700 border-amber-200",
  HR: "bg-blue-50 text-blue-700 border-blue-200",
  MANAGER: "bg-indigo-50 text-indigo-700 border-indigo-200",
  EMPLOYEE: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const AVATAR_TONES = [
  "bg-blue-100 text-blue-700",
  "bg-indigo-100 text-indigo-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
  "bg-violet-100 text-violet-700",
];

const initials = (name: string) =>
  (name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "?";

const toneFor = (name: string) => {
  let h = 0;
  for (let i = 0; i < (name || "").length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return AVATAR_TONES[Math.abs(h) % AVATAR_TONES.length];
};

const pageWindow = (current: number, total: number): (number | "…")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push("…");
  for (let p = start; p <= end; p++) out.push(p);
  if (end < total - 1) out.push("…");
  out.push(total);
  return out;
};

const UserList = () => {
  const [page, setPage] = useState(1);
  const limit = 10;

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [bloodFilter, setBloodFilter] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, roleFilter, bloodFilter]);

  const { data, isLoading, isFetching } = useAllUserList({
    page,
    limit,
    search: debouncedSearch || undefined,
    role: roleFilter || undefined,
    bloodGroup: bloodFilter || undefined,
  });

  // Lightweight count queries for the summary cards (limit:1 → only meta.total is used)
  const { data: adminCount } = useAllUserList({ page: 1, limit: 1, role: "ADMIN" });
  const { data: hrCount } = useAllUserList({ page: 1, limit: 1, role: "HR" });
  const { data: managerCount } = useAllUserList({ page: 1, limit: 1, role: "MANAGER" });

  const { data: roles } = useRoles();

  const { mutate: assignRoles, isPending: assigningRoles } = useAssignUserRoles();
  const { mutate: updatePassword, isPending: isPasswordUpdating } =
    useUpdatePasswordByAdmin();

  const navigate = useNavigate();

  const [devicesUser, setDevicesUser] = useState<any>(null);
  const [assigningUser, setAssigningUser] = useState<any>(null);
  const [selectedRoleIds, setSelectedRoleIds] = useState<number[]>([]);
  const [passwordUser, setPasswordUser] = useState<any>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const users = data?.data ?? [];
  const meta = data?.meta;

  const stats = useMemo(() => {
    const admins = adminCount?.meta?.total ?? 0;
    const hr = hrCount?.meta?.total ?? 0;
    return {
      total: meta?.total ?? 0,
      adminsHr: admins + hr,
      managers: managerCount?.meta?.total ?? 0,
      rolesConfigured: roles?.length ?? 0,
    };
  }, [meta, adminCount, hrCount, managerCount, roles]);

  const hasFilter = !!(debouncedSearch || roleFilter || bloodFilter);

  const clearFilters = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    setRoleFilter("");
    setBloodFilter("");
  };

  const toggleAssignRole = (roleId: number) => {
    setSelectedRoleIds((prev) =>
      prev.includes(roleId)
        ? prev.filter((id) => id !== roleId)
        : [...prev, roleId],
    );
  };

  const saveAssignedRoles = () => {
    if (!assigningUser) return;
    assignRoles(
      { userId: assigningUser.id, roleIds: selectedRoleIds },
      { onSuccess: () => setAssigningUser(null) },
    );
  };

  const submitPasswordChange = () => {
    if (!passwordUser) return;
    if (!newPassword || !confirmPassword) {
      notify.error("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      notify.error("Passwords do not match");
      return;
    }
    updatePassword(
      { id: passwordUser.id, payload: { newPassword } },
      {
        onSuccess: () => {
          setPasswordUser(null);
          setNewPassword("");
          setConfirmPassword("");
        },
      },
    );
  };

  const inputCls =
    "h-10 bg-white border border-slate-300 rounded-lg px-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition";

  const start = meta ? (meta.page - 1) * meta.limit + (users.length ? 1 : 0) : 0;
  const end = meta ? (meta.page - 1) * meta.limit + users.length : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          icon={<Users size={16} />}
          label="Total Users"
          value={stats.total}
          sub="All accounts"
        />
        <StatCard
          icon={<ShieldHalf size={16} />}
          label="Admins & HR"
          value={stats.adminsHr}
          sub="Elevated access"
        />
        <StatCard
          icon={<UsersRound size={16} />}
          label="Managers"
          value={stats.managers}
          sub="Team leads"
        />
        <StatCard
          icon={<KeyRound size={16} />}
          label="Roles Configured"
          value={stats.rolesConfigured}
          sub="In access control"
        />
      </div>

      <div className="bg-white rounded-xl overflow-hidden border border-slate-200">
        <div className="px-4 md:px-6 py-3 border-b border-slate-100 flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-56 flex-1 sm:flex-none">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by name, email or phone…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`${inputCls} w-full pl-9`}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className={`${inputCls} cursor-pointer`}
          >
            <option value="">Role: All</option>
            {roles?.map((r: any) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>

          <select
            value={bloodFilter}
            onChange={(e) => setBloodFilter(e.target.value)}
            className={`${inputCls} cursor-pointer`}
          >
            <option value="">Blood group: All</option>
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>
                {bg}
              </option>
            ))}
          </select>

          {hasFilter && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 px-3 h-10 border border-slate-200 text-slate-500 rounded-lg text-xs font-medium hover:bg-slate-50 transition cursor-pointer"
            >
              <X size={13} /> Clear
            </button>
          )}

          {isFetching && (
            <span className="text-xs font-medium text-slate-400 animate-pulse ml-auto">
              Loading…
            </span>
          )}
        </div>

        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-400 border-b border-slate-200">
                <th className="p-4 pl-6">Name &amp; Email</th>
                <th className="p-4">Roles</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Blood</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-10">
                    <Spinner />
                  </td>
                </tr>
              ) : !users.length ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <p className="text-sm text-slate-400">No users found</p>
                  </td>
                </tr>
              ) : (
                users.map((user: any) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold ${toneFor(user.fullName)}`}
                        >
                          {initials(user.fullName)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-800 truncate">
                            {user.fullName}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {user.roles.map((role: string) => (
                          <span
                            key={role}
                            className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${RoleColors[role] || "bg-slate-100 border-slate-200 text-slate-600"}`}
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 text-slate-500 text-xs">
                      {user.phone || "—"}
                    </td>
                    <td className="p-4 text-slate-500 text-xs">
                      {user.bloodGroup || "—"}
                    </td>
                    <td className="p-4 pr-6">
                      <div className="flex justify-end gap-1">
                        <IconBtn
                          title="View profile"
                          onClick={() => navigate({ to: `/users/${user.id}` })}
                          hover="hover:text-blue-600 hover:bg-blue-50"
                        >
                          <Eye size={16} />
                        </IconBtn>
                        <IconBtn
                          title="Assign roles"
                          onClick={() => {
                            setAssigningUser(user);
                            const assignedIds =
                              roles
                                ?.filter((r: any) => user.roles.includes(r.name))
                                .map((r: any) => r.id) || [];
                            setSelectedRoleIds(assignedIds);
                          }}
                          hover="hover:text-indigo-600 hover:bg-indigo-50"
                        >
                          <UserCog size={16} />
                        </IconBtn>
                        <IconBtn
                          title="Change password"
                          onClick={() => {
                            setPasswordUser(user);
                            setNewPassword("");
                            setConfirmPassword("");
                          }}
                          hover="hover:text-slate-800 hover:bg-slate-100"
                        >
                          <Lock size={16} />
                        </IconBtn>
                        <IconBtn
                          title="Manage devices"
                          onClick={() => setDevicesUser(user)}
                          hover="hover:text-rose-600 hover:bg-rose-50"
                        >
                          <RefreshCw size={16} />
                        </IconBtn>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4 space-y-3">
          {isLoading ? (
            <Spinner />
          ) : !users.length ? (
            <p className="text-center text-sm text-slate-400 py-10">
              No users found
            </p>
          ) : (
            users.map((user: any) => (
              <div
                key={user.id}
                className="bg-white border border-slate-200 rounded-xl p-4"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className={`h-9 w-9 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold ${toneFor(user.fullName)}`}
                  >
                    {initials(user.fullName)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-slate-900 truncate">
                      {user.fullName}
                    </h4>
                    <p className="text-xs text-slate-500 truncate">
                      {user.email}
                    </p>
                    {user.phone && (
                      <p className="text-xs text-slate-400">{user.phone}</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {user.roles.map((role: string) => (
                    <span
                      key={role}
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${RoleColors[role] || "bg-slate-100 border-slate-200 text-slate-600"}`}
                    >
                      {role}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate({ to: `/users/${user.id}` })}
                    className="flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-50 transition"
                  >
                    <Eye size={14} /> Profile
                  </button>
                  <button
                    onClick={() => setAssigningUser(user)}
                    className="flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 cursor-pointer hover:bg-slate-50 transition"
                  >
                    <UserCog size={14} /> Roles
                  </button>
                  <button
                    onClick={() => setPasswordUser(user)}
                    className="flex items-center justify-center gap-2 py-2 border border-indigo-200 rounded-lg text-xs font-medium text-indigo-600 cursor-pointer hover:bg-indigo-50 transition"
                  >
                    <Lock size={14} /> Password
                  </button>
                  <button
                    onClick={() => setDevicesUser(user)}
                    className="flex items-center justify-center gap-2 py-2 border border-rose-200 rounded-lg text-xs font-medium text-rose-600 cursor-pointer hover:bg-rose-50 transition"
                  >
                    <RefreshCw size={14} /> Devices
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {meta && meta.totalPages > 1 && (
          <div className="px-4 md:px-6 py-3 bg-slate-50/60 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Showing <span className="font-medium text-slate-700">{start}</span>{" "}
              to <span className="font-medium text-slate-700">{end}</span> of{" "}
              <span className="font-medium text-slate-700">{meta.total}</span>{" "}
              users
            </span>
            <div className="flex items-center gap-1">
              <button
                className="flex items-center gap-1 px-2.5 h-8 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 disabled:opacity-40 cursor-pointer hover:bg-slate-50 transition"
                disabled={page === 1 || isFetching}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={14} /> Previous
              </button>
              {pageWindow(meta.page, meta.totalPages).map((p, i) =>
                p === "…" ? (
                  <span
                    key={`e${i}`}
                    className="px-1.5 text-xs text-slate-400 select-none"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    disabled={isFetching}
                    className={`h-8 min-w-8 px-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                      p === meta.page
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {p}
                  </button>
                ),
              )}
              <button
                className="flex items-center gap-1 px-2.5 h-8 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-600 disabled:opacity-40 cursor-pointer hover:bg-slate-50 transition"
                disabled={page === meta.totalPages || isFetching}
                onClick={() => setPage((p) => p + 1)}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {assigningUser && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAssigningUser(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-indigo-600" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Assign roles
                </h3>
              </div>
              <button onClick={() => setAssigningUser(null)}>
                <X size={20} className="text-slate-400 cursor-pointer" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-slate-500 mb-4">
                Managing access for{" "}
                <span className="text-slate-800 font-semibold">
                  {assigningUser.fullName}
                </span>
              </p>
              <div className="grid grid-cols-1 gap-2 mb-6">
                {roles?.map((role: any) => (
                  <label
                    key={role.id}
                    className={`flex items-center gap-3 px-4 py-3 border rounded-lg cursor-pointer transition ${
                      selectedRoleIds.includes(role.id)
                        ? "bg-indigo-50 border-indigo-200"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-slate-300 accent-indigo-600"
                      checked={selectedRoleIds.includes(role.id)}
                      onChange={() => toggleAssignRole(role.id)}
                    />
                    <span className="text-sm font-medium text-slate-700">
                      {role.name}
                    </span>
                  </label>
                ))}
              </div>
              <button
                className="w-full h-11 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                disabled={assigningRoles}
                onClick={saveAssignedRoles}
              >
                {assigningRoles ? "Saving…" : "Save roles"}
              </button>
            </div>
          </div>
        </div>
      )}

      {devicesUser && (
        <UserDevicesModal user={devicesUser} onClose={() => setDevicesUser(null)} />
      )}

      {passwordUser && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPasswordUser(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Lock size={18} className="text-blue-600" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Change password
                </h3>
              </div>
              <button onClick={() => setPasswordUser(null)}>
                <X size={20} className="text-slate-400 cursor-pointer" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-sm text-slate-500">
                Set a new password for{" "}
                <span className="text-slate-800 font-semibold">
                  {passwordUser.fullName}
                </span>
              </p>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New password"
                  className={`${inputCls} w-full pr-10`}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  className={`${inputCls} w-full pr-10`}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <button
                className="w-full h-11 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm mt-1 hover:bg-blue-700 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                disabled={isPasswordUpdating}
                onClick={submitPasswordChange}
              >
                {isPasswordUpdating ? "Updating…" : "Update password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  sub: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
          {label}
        </span>
        <span className="h-7 w-7 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
          {icon}
        </span>
      </div>
      <div className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
        {value.toLocaleString()}
      </div>
      <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  title,
  hover,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  hover: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      className={`p-2 rounded-lg text-slate-400 transition cursor-pointer disabled:opacity-50 ${hover}`}
    >
      {children}
    </button>
  );
}

export default UserList;
