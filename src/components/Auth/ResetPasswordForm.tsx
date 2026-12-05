import { useState } from "react";
import { useForm } from "react-hook-form";

import { ShieldCheck, ArrowRight, Eye, EyeOff, Lock, Loader2 } from "lucide-react";

import { useResetPassword } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import AuthShell from "./AuthShell";

type ResetPasswordFormValues = {
  newPassword: string;
  confirmPassword: string;
};

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

const ResetPasswordForm = ({ token }: { token: string }) => {
  const navigate = useNavigate();

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutate, isPending, isSuccess } = useResetPassword(() => {
    setTimeout(() => {
      navigate({ to: "/auth/login" });
    }, 1500);
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>();

  const newPassword = watch("newPassword");

  const onSubmit = (data: ResetPasswordFormValues) => {
    mutate({ token, newPassword: data.newPassword });
  };

  return (
    <AuthShell
      badge="Credential Update"
      title="Set a new password"
      subtitle="Choose a strong password to regain access to HR Space."
    >
      {isSuccess ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              Password updated
            </p>
            <p className="text-xs text-emerald-700 mt-0.5 leading-relaxed">
              Redirecting you to sign in…
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              New Password <span className="text-rose-500">*</span>
            </label>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                autoComplete="new-password"
                {...register("newPassword", {
                  required: "Password is required",
                  pattern: {
                    value: PASSWORD_REGEX,
                    message:
                      "Must include upper & lower case, a number and a symbol",
                  },
                })}
                className="w-full h-11 bg-white border border-slate-300 rounded-lg pl-9 pr-11 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
                aria-label={showNewPassword ? "Hide password" : "Show password"}
              >
                {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {errors.newPassword && (
              <p className="text-xs font-medium text-rose-600 mt-1.5 leading-relaxed">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Confirm Password <span className="text-rose-500">*</span>
            </label>

            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your new password"
                autoComplete="new-password"
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === newPassword || "Passwords do not match",
                })}
                className="w-full h-11 bg-white border border-slate-300 rounded-lg pl-9 pr-11 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-xs font-medium text-rose-600 mt-1.5 leading-relaxed">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full h-11 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-700 transition active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            {isPending ? (
              <>
                <Loader2 className="animate-spin" size={17} />
                Updating...
              </>
            ) : (
              <>
                Update password
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>
      )}
    </AuthShell>
  );
};

export default ResetPasswordForm;
