import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  changePasswordSchema,
  ChangePasswordInput,
} from "@/validations/userSchemas";
import { useChangePassword } from "@/hooks/useClientUser";
import { FiLock, FiShield, FiAlertCircle, FiLoader } from "react-icons/fi";

const ChangePasswordModal = ({ onClose }: any) => {
  const changePassword = useChangePassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
  });

  const onSubmit = (values: ChangePasswordInput) => {
    changePassword.mutate(values, { onSuccess: onClose });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-full min-h-0"
    >
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-600">
            Current password
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <FiLock size={14} />
            </span>
            <input
              type="password"
              {...register("oldPassword")}
              placeholder="Enter your current password"
              className={`w-full h-10 pl-9 pr-3 rounded-lg border text-sm text-slate-800 bg-white outline-none transition focus:ring-2 focus:ring-blue-500/20 ${
                errors.oldPassword
                  ? "border-rose-400 focus:border-rose-500"
                  : "border-slate-300 focus:border-blue-500"
              }`}
            />
          </div>
          {errors.oldPassword && (
            <p className="text-[11px] font-medium text-rose-600 flex items-center gap-1">
              <FiAlertCircle /> {errors.oldPassword.message}
            </p>
          )}
        </div>

        <hr className="border-slate-100" />

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-slate-600">
            New password
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
              <FiShield size={14} />
            </span>
            <input
              type="password"
              {...register("newPassword")}
              placeholder="At least 8 characters"
              className={`w-full h-10 pl-9 pr-3 rounded-lg border text-sm text-slate-800 bg-white outline-none transition focus:ring-2 focus:ring-blue-500/20 ${
                errors.newPassword
                  ? "border-rose-400 focus:border-rose-500"
                  : "border-slate-300 focus:border-blue-500"
              }`}
            />
          </div>
          {errors.newPassword ? (
            <p className="text-[11px] font-medium text-rose-600 flex items-center gap-1 leading-tight">
              <FiAlertCircle className="shrink-0" /> {errors.newPassword.message}
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              Use a mix of uppercase, lowercase, a number and a special
              character.
            </p>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 pt-2">
          <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full" />
          <span className="text-xs text-slate-500">
            Your connection is secure
          </span>
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 h-10 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={changePassword.isPending}
          className="inline-flex items-center justify-center gap-2 px-5 h-10 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition cursor-pointer"
        >
          {changePassword.isPending && (
            <FiLoader className="animate-spin" size={14} />
          )}
          {changePassword.isPending ? "Updating…" : "Update password"}
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordModal;
