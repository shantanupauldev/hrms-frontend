import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2, Mail, Loader2 } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { useForgotPassword } from "@/hooks/useAuth";
import AuthShell from "./AuthShell";

type ForgotPasswordFormValues = {
  email: string;
};

const ForgotPasswordForm = () => {
  const { mutate, isPending, isSuccess } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>();

  const onSubmit = (data: ForgotPasswordFormValues) => {
    mutate({ email: data.email });
  };

  return (
    <AuthShell
      badge="Password Recovery"
      title="Reset your password"
      subtitle="Enter your work email and we'll send you a reset link."
    >
      {isSuccess ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold text-emerald-800">
              Reset link sent
            </p>
            <p className="text-xs text-emerald-700 mt-0.5 leading-relaxed">
              Check your work inbox for a link to set a new password. It may take
              a minute to arrive.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Work Email Address <span className="text-rose-500">*</span>
            </label>

            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="email"
                placeholder="name@company.com"
                autoComplete="email"
                {...register("email", { required: "Email is required" })}
                className="w-full h-11 bg-white border border-slate-300 rounded-lg pl-9 pr-3 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              />
            </div>

            {errors.email && (
              <p className="text-xs font-medium text-rose-600 mt-1.5">
                {errors.email.message}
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
                Sending...
              </>
            ) : (
              <>
                Send reset link
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>
      )}

      <p className="text-center text-xs text-slate-500">
        Remembered it?{" "}
        <Link
          to="/auth/login"
          className="font-medium text-blue-600 hover:text-blue-700"
        >
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  );
};

export default ForgotPasswordForm;
