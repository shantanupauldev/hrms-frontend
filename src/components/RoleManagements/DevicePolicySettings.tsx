import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";
import Spinner from "@/components/ui/Spinner";
import { useDevicePolicy, useUpdateDevicePolicy } from "@/hooks/useAuth";
import DeviceUserConfig from "./DeviceUserConfig";

const DevicePolicySettings = () => {
  const { data, isLoading } = useDevicePolicy();
  const { mutate, isPending: isSaving } = useUpdateDevicePolicy();

  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    if (data) setIsEnabled(data.isEnabled);
  }, [data]);

  const handleToggle = (checked: boolean) => {
    setIsEnabled(checked);
    mutate({ isEnabled: checked });
  };

  if (isLoading) return <Spinner />;

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Smartphone size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Device restriction
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Limit employee-only accounts to 2 logged-in devices
            </p>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <button
            type="button"
            role="switch"
            aria-checked={isEnabled}
            disabled={isSaving}
            onClick={() => handleToggle(!isEnabled)}
            className="flex items-center gap-3 cursor-pointer disabled:opacity-50"
          >
            <span
              className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 shrink-0 ${
                isEnabled ? "bg-blue-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${
                  isEnabled ? "translate-x-4.5" : "translate-x-0"
                }`}
              />
            </span>
            <span className="text-sm font-medium text-slate-700">
              {isEnabled
                ? "Enabled — device limit enforced globally"
                : "Disabled — no device limit"}
            </span>
          </button>

          <p className="text-xs text-slate-500 leading-relaxed">
            When enabled, an employee-only account (no MANAGER / HR / ADMIN /
            SUPER_ADMIN role) is blocked from logging in on a 3rd device until an
            admin resets their devices. Turn this off to let every employee
            account log in from any number of devices. Use the per-user table
            below to override this for individual people.
          </p>
        </div>
      </div>

      <DeviceUserConfig />
    </div>
  );
};

export default DevicePolicySettings;
