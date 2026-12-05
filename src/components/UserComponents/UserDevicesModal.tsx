import { Laptop, RefreshCw, Smartphone, X } from "lucide-react";
import Spinner from "../ui/Spinner";
import { useResetUserDevice, useUserDevices } from "@/hooks/useClientUser";

interface UserDevice {
  id: number;
  deviceId: string;
  deviceType: "MOBILE" | "LAPTOP";
  platform: string;
  deviceName?: string | null;
  idSource: "HARDWARE" | "PLATFORM" | "BROWSER";
  ip?: string;
  createdAt: string;
}

const SOURCE_LABEL: Record<UserDevice["idSource"], string> = {
  HARDWARE: "Hardware ID",
  PLATFORM: "OS device ID",
  BROWSER: "Browser ID",
};

const Section = ({
  title,
  icon,
  device,
  onReset,
  resetting,
}: {
  title: string;
  icon: React.ReactNode;
  device?: UserDevice;
  onReset: (id: number) => void;
  resetting: boolean;
}) => (
  <div className="border border-slate-200 rounded-xl p-4">
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        {icon} {title}
      </div>
      {device && (
        <button
          onClick={() => onReset(device.id)}
          disabled={resetting}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-rose-200 rounded-lg text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw size={12} className={resetting ? "animate-spin" : ""} />
          Reset
        </button>
      )}
    </div>

    {device ? (
      <dl className="mt-3 space-y-1.5 text-xs">
        <div className="flex gap-2">
          <dt className="w-24 text-slate-400 shrink-0">Device</dt>
          <dd className="text-slate-700">
            {device.deviceName || "—"} · {device.platform}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-24 text-slate-400 shrink-0">
            {SOURCE_LABEL[device.idSource]}
          </dt>
          <dd className="text-slate-700 font-mono break-all">
            {device.deviceId}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-24 text-slate-400 shrink-0">Registered</dt>
          <dd className="text-slate-700">
            {new Date(device.createdAt).toLocaleString()}
            {device.ip ? ` · ${device.ip}` : ""}
          </dd>
        </div>
      </dl>
    ) : (
      <p className="mt-3 text-xs text-slate-400">No device registered</p>
    )}
  </div>
);

const UserDevicesModal = ({
  user,
  onClose,
}: {
  user: { id: number; fullName: string };
  onClose: () => void;
}) => {
  const { data, isLoading } = useUserDevices(user.id);
  const { mutate: reset, isPending, variables } = useResetUserDevice(user.id);

  const devices: UserDevice[] = data ?? [];
  const mobile = devices.find((d) => d.deviceType === "MOBILE");
  const laptop = devices.find((d) => d.deviceType === "LAPTOP");

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Registered devices
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{user.fullName}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {isLoading ? (
            <Spinner />
          ) : (
            <>
              <Section
                title="Mobile (Android / iOS)"
                icon={<Smartphone size={16} className="text-blue-600" />}
                device={mobile}
                onReset={reset}
                resetting={isPending && variables === mobile?.id}
              />
              <Section
                title="Laptop (Windows / Mac)"
                icon={<Laptop size={16} className="text-indigo-600" />}
                device={laptop}
                onReset={reset}
                resetting={isPending && variables === laptop?.id}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDevicesModal;
