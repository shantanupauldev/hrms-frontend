import Spinner from "../ui/Spinner";
import ErrorState from "../ui/ErrorState";
import { useUsers } from "@/hooks/useTask";
import { useRoles, useAssignUserRoles } from "@/hooks/useRole";
import { useState } from "react";

const AssignUserRole = () => {
  const { data, isLoading: userLoading, isError: userError } = useUsers();
  const { data: roles, isLoading: roleLoading, isError: roleError } = useRoles();

  const { mutate, isPending } = useAssignUserRoles();

  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);

  const toggleRole = (id: number) => {
    setSelectedRoles((prev) =>
      prev.includes(id)
        ? prev.filter((r) => r !== id)
        : [...prev, id],
    );
  };

  const handleAssign = () => {
    if (!selectedUser) return;

    mutate({
      userId: selectedUser,
      roleIds: selectedRoles,
    });
  };

  if (userLoading || roleLoading) return <Spinner />;
  if (userError || roleError) return <ErrorState />;

  const employees =
    data?.data?.filter((u: any) => u.roles.includes("EMPLOYEE")) || [];

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-4 bg-white/70 backdrop-blur rounded-xl p-4">
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Users
        </h3>

        <div className="space-y-2 max-h-125 overflow-auto">
          {employees.map((user: any) => (
            <div
              key={user.id}
              onClick={() => {
                setSelectedUser(user.id);

                /* ⭐ VERY IMPORTANT PART */
                const assignedRoleIds =
                  roles
                    ?.filter((r: any) =>
                      user.roles.includes(r.name),
                    )
                    .map((r: any) => r.id) || [];

                setSelectedRoles(assignedRoleIds);
              }}
              className={`
                px-4 py-3 rounded-lg cursor-pointer transition-all
                ${selectedUser === user.id
                  ? "bg-linear-to-r from-cyan-600 to-blue-600 text-white"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700"
                }
              `}
            >
              <div className="font-semibold">{user.fullName}</div>

              <div className="text-xs opacity-70">
                {user.email}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-8 bg-linear-to-br from-slate-50 to-slate-100 rounded-xl p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Assign Roles
        </h3>

        {!selectedUser && (
          <div className="text-slate-500">
            Select user to assign roles
          </div>
        )}

        {selectedUser && (
          <>
            <div className="grid grid-cols-2 gap-3">
              {roles?.map((role: any) => (
                <label
                  key={role.id}
                  className="
                    flex items-center gap-2
                    bg-white px-4 py-3 rounded-lg
                    border border-slate-200
                    hover:border-indigo-300
                    cursor-pointer
                  "
                >
                  <input
                    type="checkbox"
                    checked={selectedRoles.includes(role.id)}
                    onChange={() => toggleRole(role.id)}
                  />
                  <span className="text-sm text-slate-700">
                    {role.name}
                  </span>
                </label>
              ))}
            </div>

            <button
              disabled={isPending}
              onClick={handleAssign}
              className="
                mt-6 px-6 py-2 rounded-lg
                bg-linear-to-r from-cyan-600 to-blue-600
                text-white font-semibold
                hover:opacity-90
              "
            >
              {isPending ? "Saving..." : "Assign Roles"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default AssignUserRole;