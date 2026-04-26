import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Coffee, Dumbbell, Gauge, Salad, Sparkles } from "lucide-react";

const steps = ["扫描今日状态", "校准米饭雷达", "识别隐藏热量", "生成温和计划"];

export default function WelcomeScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const currentStep = Math.min(Math.floor(progress / 26), steps.length - 1);
  const funnyLine = useMemo(() => getFunnyLine(currentStep), [currentStep]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => Math.min(value + 2, 100));
    }, 70);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex min-h-screen items-start justify-center overflow-y-auto bg-slate-950 px-4 py-4 text-white sm:items-center sm:py-6">
      <div className="welcome-scan absolute inset-0 opacity-20" />

      <div className="relative grid w-full max-w-5xl gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
        <section className="welcome-card-enter rounded-lg border border-white/15 bg-white/10 p-4 shadow-2xl ring-1 ring-white/10 backdrop-blur sm:p-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-emerald-400/15 px-3 py-1.5 text-sm font-semibold text-emerald-100 ring-1 ring-emerald-300/20 sm:mb-6">
            <Sparkles size={16} />
            欢迎进入健康热量管理工具
          </div>

          <h1 className="max-w-3xl text-2xl font-bold leading-snug tracking-normal min-[420px]:text-3xl sm:text-5xl sm:leading-tight">
            正在为你的热量目标启动一个不太严肃、但很实用的控制台
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
            系统正在检查今天的饮食、运动和目标摄入。请放心，这里不会劝你极端节食，也不会要求你凌晨去跑十公里。
          </p>

          <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-3">
            <MiniPanel icon={Gauge} label="目标摄入" value="智能估算" tone="teal" />
            <MiniPanel icon={Dumbbell} label="运动消耗" value="MET 计算" tone="emerald" />
            <MiniPanel icon={Salad} label="饮食记录" value="本地保存" tone="rose" />
          </div>

          <div className="mt-6 sm:mt-7">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-white">{steps[currentStep]}</span>
              <span className="text-slate-300">{progress}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15">
              <div className="h-full rounded-full bg-emerald-400 transition-all duration-150" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-sm leading-6 text-amber-100">{funnyLine}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row">
            <button
              type="button"
              onClick={onFinish}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-300/30"
            >
              进入网站
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={onFinish}
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/15"
            >
              跳过这段认真胡闹
            </button>
          </div>
        </section>

        <aside className="welcome-card-enter welcome-delay rounded-lg border border-white/15 bg-slate-900/80 p-4 shadow-2xl ring-1 ring-white/10">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-100">今日幽默检测</p>
            <span className="rounded-lg bg-emerald-400/15 px-2 py-1 text-xs font-semibold text-emerald-200">正常</span>
          </div>

          <div className="grid gap-3">
            <CheckRow label="体重目标" value="已进入可持续模式" />
            <CheckRow label="夜宵冲动" value="暂时纳入观察" />
            <CheckRow label="运动计划" value="拒绝盲目硬撑" />
            <CheckRow label="每日建议" value="中文、温和、可执行" />
          </div>

          <div className="mt-5 rounded-lg bg-white/10 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
              <Coffee size={17} />
              系统提示
            </div>
            <p className="text-sm leading-6 text-slate-200">
              如果今天数据不完美，也不影响明天继续。这个工具负责算清楚，你负责别和自己较劲。
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function MiniPanel({ icon: Icon, label, value, tone }) {
  const toneMap = {
    teal: "bg-teal-400/15 text-teal-100 ring-teal-300/20",
    emerald: "bg-emerald-400/15 text-emerald-100 ring-emerald-300/20",
    rose: "bg-rose-400/15 text-rose-100 ring-rose-300/20"
  };

  return (
    <div className={`rounded-lg p-3 ring-1 ${toneMap[tone]}`}>
      <Icon size={18} />
      <p className="mt-2 text-xs opacity-80">{label}</p>
      <p className="mt-1 text-sm font-bold">{value}</p>
    </div>
  );
}

function CheckRow({ label, value }) {
  return (
    <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/10">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function getFunnyLine(step) {
  const lines = [
    "正在确认：今天的热量不是凭感觉消失的。",
    "米饭雷达已上线，单位换算保持冷静。",
    "隐藏热量正在排队接受检查，请不要替它们求情。",
    "计划生成完毕：不极端、不摆烂、能执行。"
  ];

  return lines[step] ?? lines[0];
}
