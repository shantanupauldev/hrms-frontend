import toast from "react-hot-toast";
import {
  FiCheckCircle,
  FiAlertTriangle,
  FiInfo,
  FiLoader,
} from "react-icons/fi";

const baseStyle = {
  borderRadius: "12px",
  background: "#ffffff",
  color: "#1e293b",
  border: "1px solid #e2e8f0",
  boxShadow:
    "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.08)",
  padding: "10px 14px",
  fontSize: "14px",
  fontWeight: 500,
  maxWidth: "380px",
};

const baseClassName = "text-sm font-medium";

export const notify = {
  success: (msg: string) =>
    toast.success(msg, {
      icon: <FiCheckCircle className="text-emerald-600" size={18} />,
      style: { ...baseStyle, borderLeft: "3px solid #10b981" },
      className: baseClassName,
    }),

  error: (msg: string) =>
    toast.error(msg, {
      icon: <FiAlertTriangle className="text-rose-600" size={18} />,
      style: { ...baseStyle, borderLeft: "3px solid #f43f5e" },
      className: baseClassName,
    }),

  info: (msg: string) =>
    toast(msg, {
      icon: <FiInfo className="text-blue-600" size={18} />,
      style: { ...baseStyle, borderLeft: "3px solid #3b82f6" },
      className: baseClassName,
    }),

  loading: (msg: string) =>
    toast.loading(msg, {
      icon: <FiLoader className="animate-spin text-blue-600" size={18} />,
      style: { ...baseStyle, borderLeft: "3px solid #2563eb" },
      className: baseClassName,
    }),
};
