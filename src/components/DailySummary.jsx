import { BarChart3, ClipboardCheck, HeartPulse, RotateCcw } from "lucide-react";
import Card from "./Card";
import { formatCalories } from "../utils/calculations";

export default function DailySummary({
  foodCalories,
  exerciseCalories,
  suggestedIntake,
  netCalories,
  advice,
  onClearTodayRecords
}) {
  const difference = netCalories - suggestedIntake;
  const progress = Math.min(Math.max((netCalories / Math.max(suggestedIntake, 1)) * 100, 0), 140);
  const status = getStatus(difference);

  return (
    <Card title="每日总结" subtitle="把今天的摄入、运动和目标放在一起看。" icon={ClipboardCheck} accent="teal">
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={onClearTodayRecords}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100"
        >
          <RotateCcw size={16} />
          清空今日记录
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <SummaryItem label="饮食总热量" value={formatCalories(foodCalories)} tone="rose" />
        <SummaryItem label="运动消耗" value={formatCalories(exerciseCalories)} tone="emerald" />
        <SummaryItem label="净摄入" value={formatCalories(netCalories)} tone="teal" />
      </div>

      <CalorieComparison
        foodCalories={foodCalories}
        exerciseCalories={exerciseCalories}
        suggestedIntake={suggestedIntake}
      />

      <div className="mt-4 overflow-hidden rounded-lg border border-teal-200 bg-teal-50">
        <div className="grid gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-5">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-teal-700 ring-1 ring-teal-100">
                <HeartPulse size={19} />
              </span>
              <div>
                <p className="text-sm font-semibold text-teal-950">今日建议</p>
                <p className={`mt-1 inline-flex rounded-lg px-2 py-1 text-xs font-semibold ${status.className}`}>
                  {status.label}
                </p>
              </div>
            </div>
            <p className="text-base leading-7 text-slate-800">{advice}</p>
          </div>

          <div className="rounded-lg bg-white p-4 ring-1 ring-teal-100">
            <p className="text-xs font-medium text-slate-500">目标摄入参考</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">{formatCalories(suggestedIntake)}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-teal-600" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {difference >= 0 ? "高于目标" : "低于目标"} {formatCalories(Math.abs(difference))}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function SummaryItem({ label, value, tone }) {
  const toneMap = {
    rose: "border-rose-200 bg-rose-50 text-rose-900",
    emerald: "border-emerald-200 bg-emerald-50 text-emerald-900",
    teal: "border-teal-200 bg-teal-50 text-teal-900"
  };

  return (
    <div className={`rounded-lg border p-4 ${toneMap[tone]}`}>
      <p className="text-xs font-medium opacity-75">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-normal">{value}</p>
    </div>
  );
}

function CalorieComparison({ foodCalories, exerciseCalories, suggestedIntake }) {
  const rows = [
    { label: "摄入热量", value: foodCalories, color: "bg-rose-500", text: "text-rose-700" },
    { label: "运动消耗", value: exerciseCalories, color: "bg-emerald-500", text: "text-emerald-700" },
    { label: "目标热量", value: suggestedIntake, color: "bg-teal-600", text: "text-teal-700" }
  ];
  const max = Math.max(...rows.map((row) => row.value), 1);

  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 ring-1 ring-slate-200">
          <BarChart3 size={17} />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-950">热量对比</p>
          <p className="text-xs leading-5 text-slate-500">对比今日摄入、运动消耗和目标摄入参考。</p>
        </div>
      </div>
      <div className="grid gap-3">
        {rows.map((row) => {
          const width = `${Math.max((row.value / max) * 100, row.value > 0 ? 6 : 0)}%`;
          return (
            <div key={row.label} className="grid gap-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-slate-700">{row.label}</span>
                <span className={`font-bold ${row.text}`}>{formatCalories(row.value)}</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-slate-200">
                <div className={`h-full rounded-full ${row.color}`} style={{ width }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function getStatus(difference) {
  if (difference > 300) {
    return { label: "略高于目标", className: "bg-amber-100 text-amber-800" };
  }

  if (difference < -500) {
    return { label: "缺口偏大", className: "bg-rose-100 text-rose-800" };
  }

  return { label: "节奏稳定", className: "bg-emerald-100 text-emerald-800" };
}
