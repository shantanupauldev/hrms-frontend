type ErrorProps = {
  title?: string;
  message?: string;
  actionText?: string;
  onAction?: () => void;
  fullscreen?: boolean;
};

const ErrorState = ({
  title = "Something went wrong",
  message = "An unexpected disruption occurred while processing your request. Please try again.",
  actionText = "Retry",
  onAction,
  fullscreen = true,
}: ErrorProps) => {
  const Wrapper = fullscreen ? "div" : "section";

  return (
    <Wrapper
      className={
        fullscreen
          ? "flex min-h-screen items-center justify-center bg-slate-50"
          : "w-full"
      }
      role="alert"
      aria-live="assertive"
    >
      <div className="max-w-md rounded-xl bg-white p-8 shadow-lg border border-slate-200 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          <span className="text-2xl font-bold">!</span>
        </div>

        <h2 className="mb-2 text-xl font-semibold text-slate-800">
          {title}
        </h2>

        <p className="mb-6 text-sm leading-relaxed text-slate-600">
          {message}
        </p>

        {onAction && (
          <button
            onClick={onAction}
            className="
              inline-flex items-center justify-center
              rounded-md bg-slate-900 px-5 py-2
              text-sm font-medium text-white
              transition hover:bg-slate-800
              focus:outline-none focus:ring-2 focus:ring-slate-400
            "
          >
            {actionText}
          </button>
        )}
      </div>
    </Wrapper>
  );
};

export default ErrorState;
