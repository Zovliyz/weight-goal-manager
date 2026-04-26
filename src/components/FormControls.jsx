export function Field({ label, children, hint, error }) {
  return (
    <label className="grid min-w-0 gap-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error ? (
        <span className="text-xs leading-5 text-rose-600">{error}</span>
      ) : hint ? (
        <span className="text-xs leading-5 text-slate-500">{hint}</span>
      ) : null}
    </label>
  );
}

export function Input({ error, className = "", ...props }) {
  return (
    <input
      {...props}
      aria-invalid={Boolean(error)}
      className={`h-11 w-full rounded-lg border bg-slate-50 px-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:ring-4 ${
        error
          ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
          : "border-slate-300 focus:border-teal-600 focus:ring-teal-100"
      } ${className}`}
    />
  );
}

export function Select({ children, className = "", ...props }) {
  return (
    <select
      {...props}
      className={`h-11 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-sm text-slate-950 outline-none transition hover:border-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100 ${className}`}
    >
      {children}
    </select>
  );
}

export function IconButton({ label, children, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
