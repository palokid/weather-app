interface ErrorWidgetProps {
  error: string;
  closeWidget: () => void;
}

export default function ErrorWidget({ error, closeWidget }: ErrorWidgetProps) {
  return (
    <div
      className="flex flex-col items-center justify-center h-screen px-4 animate-error -translate-y-1/8"
      onAnimationEnd={closeWidget}
    >
      <div className="flex flex-col items-center gap-3 bg-slate-900/90 backdrop-blur-md border border-red-500/20 shadow-2xl rounded-2xl p-6 max-w-sm w-full text-center">
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-full text-red-400">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h3 className="text-base font-medium text-slate-100 capitalize leading-snug">
          {error}
        </h3>

        <p className="text-sm text-slate-400">
          Falling back to{" "}
          <span className="text-slate-200 font-semibold">Tokyo</span>
        </p>
      </div>
    </div>
  );
}
