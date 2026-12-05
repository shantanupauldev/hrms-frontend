type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeMap = {
  sm: "h-6 w-6 border-2",
  md: "h-10 w-10 border-3",
  lg: "h-14 w-14 border-4",
};

const Spinner = ({ size = "md", className = "" }: SpinnerProps) => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className={`
          animate-spin rounded-full
          border-transparent
          bg-linear-to-r from-blue-500 via-cyan-400 to-blue-600
          ${sizeMap[size]}
          ${className}
        `}
        style={{
          mask: "radial-gradient(farthest-side, transparent 60%, black 61%)",
          WebkitMask:
            "radial-gradient(farthest-side, transparent 60%, black 61%)",
        }}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
};

export default Spinner;
