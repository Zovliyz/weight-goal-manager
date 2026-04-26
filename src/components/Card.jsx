export default function Card({ title, subtitle, icon: Icon, children, accent = "teal", className = "" }) {
  const accentMap = {
    teal: "bg-teal-50 text-teal-700 ring-teal-100",
    emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    rose: "bg-rose-50 text-rose-700 ring-rose-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    slate: "bg-slate-100 text-slate-700 ring-slate-200"
  };

  return (
    <section className={`rounded-lg border border-slate-200 bg-white shadow-soft ${className}`}>
      <div className="flex items-start gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
        {Icon ? (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ${
              accentMap[accent] ?? accentMap.teal
            }`}
          >
            <Icon size={20} strokeWidth={2.2} />
          </span>
        ) : null}
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-950">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm leading-5 text-slate-500">{subtitle}</p> : null}
        </div>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
