import { Flame, Gauge, Target, TrendingDown } from "lucide-react";
import Card from "./Card";
import { formatCalories } from "../utils/calculations";

const metrics = [
  { key: "bmr", label: "BMR 基础代谢", icon: Flame, format: formatCalories, tone: "amber" },
  { key: "tdee", label: "TDEE 每日总消耗", icon: Gauge, format: formatCalories, tone: "slate" },
  { key: "weeklyLoss", label: "每周建议减重", icon: TrendingDown, format: (value) => `${value.toFixed(2)} kg`, tone: "emerald" }
];

export default function ResultPanel({ plan }) {
  return (
    <Card title="目标结果" subtitle="关键数据会随着基础信息实时变化。" icon={Target} accent="emerald">
      <div className="rounded-lg bg-teal-700 p-5 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-teal-50">每日建议摄入</p>
            <p className="mt-2 text-4xl font-bold tracking-normal sm:text-5xl">{formatCalories(plan.suggestedIntake)}</p>
          </div>
          <div className="rounded-lg bg-white/10 px-3 py-2 text-left ring-1 ring-white/20 sm:text-right">
            <p className="text-xs text-teal-50">目标总减重</p>
            <p className="text-xl font-bold">{plan.totalLoss.toFixed(1)} kg</p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <ResultPill label="每日缺口参考" value={formatCalories(plan.dailyDeficit)} />
          <ResultPill label="当前活动系数" value={`${plan.activity.label} · ${plan.activity.factor}`} />
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.key} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-slate-600">{metric.label}</span>
                <MetricIcon Icon={Icon} tone={metric.tone} />
              </div>
              <div className="text-2xl font-bold tracking-normal text-slate-950">{metric.format(plan[metric.key])}</div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function ResultPill({ label, value }) {
  return (
    <div className="rounded-lg bg-white/10 px-3 py-2 ring-1 ring-white/15">
      <p className="text-xs text-teal-50">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function MetricIcon({ Icon, tone }) {
  const toneMap = {
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    slate: "bg-slate-100 text-slate-600"
  };

  return (
    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${toneMap[tone]}`}>
      <Icon size={17} />
    </span>
  );
}
