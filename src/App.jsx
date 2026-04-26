import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  Database,
  Dumbbell,
  ListChecks,
  Scale,
  ShieldCheck,
  Sparkles,
  Utensils
} from "lucide-react";
import DailySummary from "./components/DailySummary";
import ExerciseTracker from "./components/ExerciseTracker";
import FoodTracker from "./components/FoodTracker";
import ProfileForm from "./components/ProfileForm";
import ResultPanel from "./components/ResultPanel";
import WelcomeScreen from "./components/WelcomeScreen";
import { exercises, foods } from "./data/constants";
import {
  buildDailyAdvice,
  calculateExerciseCalories,
  calculateFoodCalories,
  calculatePlan,
  formatCalories
} from "./utils/calculations";
import { loadJson, saveJson, storageKeys } from "./utils/storage";

const initialProfile = {
  currentWeight: 75,
  targetWeight: 68,
  height: 172,
  age: 30,
  gender: "male",
  months: 4,
  activityLevel: "light"
};

const welcomeSessionKey = "weight-goal-manager:welcome-seen";

function createInitialExerciseEntries() {
  return [{ id: crypto.randomUUID(), exerciseName: exercises[0].name, met: exercises[0].met, minutes: 40 }];
}

function createInitialFoodEntries() {
  return [
    { id: crypto.randomUUID(), foodName: foods[0].name, amount: 200 },
    { id: crypto.randomUUID(), foodName: foods[3].name, amount: 150 },
    { id: crypto.randomUUID(), foodName: foods[5].name, amount: 180 }
  ];
}

function normalizeEntries(entries) {
  return Array.isArray(entries)
    ? entries.map((entry) => ({
        ...entry,
        id: entry.id || crypto.randomUUID()
      }))
    : [];
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("welcome") === "1" || window.sessionStorage.getItem(welcomeSessionKey) !== "true";
  });
  const [profile, setProfile] = useState(() => ({
    ...initialProfile,
    ...loadJson(storageKeys.profile, initialProfile)
  }));
  const [exerciseEntries, setExerciseEntries] = useState(() =>
    normalizeEntries(loadJson(storageKeys.exerciseEntries, createInitialExerciseEntries()))
  );
  const [foodEntries, setFoodEntries] = useState(() =>
    normalizeEntries(loadJson(storageKeys.foodEntries, createInitialFoodEntries()))
  );

  useEffect(() => {
    saveJson(storageKeys.profile, profile);
  }, [profile]);

  useEffect(() => {
    saveJson(storageKeys.exerciseEntries, exerciseEntries);
  }, [exerciseEntries]);

  useEffect(() => {
    saveJson(storageKeys.foodEntries, foodEntries);
  }, [foodEntries]);

  const profileErrors = useMemo(() => validateProfile(profile), [profile]);
  const plan = useMemo(() => calculatePlan(profile), [profile]);
  const exerciseCalories = useMemo(
    () => calculateExerciseCalories(exerciseEntries, profile.currentWeight),
    [exerciseEntries, profile.currentWeight]
  );
  const foodCalories = useMemo(() => calculateFoodCalories(foodEntries), [foodEntries]);
  const netCalories = foodCalories - exerciseCalories;
  const advice = buildDailyAdvice({
    foodCalories,
    exerciseCalories,
    suggestedIntake: plan.suggestedIntake,
    weeklyLoss: plan.weeklyLoss
  });

  function clearTodayRecords() {
    setExerciseEntries([]);
    setFoodEntries([]);
  }

  function finishWelcome() {
    window.sessionStorage.setItem(welcomeSessionKey, "true");
    setShowWelcome(false);
  }

  return (
    <main className="min-h-screen bg-[#f6f8f5] text-slate-950">
      {showWelcome ? <WelcomeScreen onFinish={finishWelcome} /> : null}
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
        <header className="mb-6 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
          <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white">
                <Scale size={25} />
              </div>
              <div className="min-w-0">
                <p className="mb-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                  <Sparkles size={14} />
                  健康目标管理
                </p>
                <h1 className="text-2xl font-bold tracking-normal text-slate-950 sm:text-3xl">减肥目标管理</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  结合身体基础数据、日常活动、饮食和运动，生成更稳定的每日热量参考。
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:w-[440px]">
              <HeaderMetric label="目标摄入" value={formatCalories(plan.suggestedIntake)} strong />
              <HeaderMetric label="活动水平" value={plan.activity.label} />
              <HeaderMetric label="每周减重" value={`${plan.weeklyLoss.toFixed(2)} kg`} />
            </div>
          </div>
        </header>

        <ProjectIntro />
        <FeatureCards />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
          <div className="grid gap-6">
            <ProfileForm profile={profile} errors={profileErrors} onProfileChange={setProfile} />
            <ResultPanel plan={plan} />
          </div>

          <div className="grid gap-6">
            <ExerciseTracker
              entries={exerciseEntries}
              onChange={setExerciseEntries}
              currentWeight={profile.currentWeight}
            />
            <FoodTracker entries={foodEntries} onChange={setFoodEntries} />
          </div>
        </div>

        <div className="mt-6">
          <DailySummary
            foodCalories={foodCalories}
            exerciseCalories={exerciseCalories}
            suggestedIntake={plan.suggestedIntake}
            netCalories={netCalories}
            advice={advice}
            onClearTodayRecords={clearTodayRecords}
          />
        </div>
      </div>
    </main>
  );
}

function HeaderMetric({ label, value, strong = false }) {
  return (
    <div className={`rounded-lg border p-3.5 ${strong ? "border-teal-200 bg-teal-50" : "border-slate-200 bg-slate-50"}`}>
      <div className="mb-1 flex items-center gap-1.5 text-xs text-slate-500">
        <Activity size={13} />
        {label}
      </div>
      <p className={`truncate text-sm font-bold ${strong ? "text-teal-900" : "text-slate-900"}`}>{value}</p>
    </div>
  );
}

function ProjectIntro() {
  return (
    <section className="mb-6 rounded-lg border border-teal-100 bg-teal-700 p-5 text-white shadow-soft sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-teal-50">项目介绍</p>
          <h2 className="text-2xl font-bold sm:text-3xl">健康热量管理工具</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-teal-50">
            这是一个面向个人体重管理场景的作品集项目。它把 BMR、TDEE、目标摄入、运动消耗和饮食摄入整合到一个中文界面中，
            帮助用户用更温和、可持续的方式理解每日热量状态。
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 rounded-lg bg-white/10 p-3 ring-1 ring-white/20 min-[420px]:grid-cols-3">
          <IntroStat label="计算模型" value="BMR/TDEE" />
          <IntroStat label="本地保存" value="支持" />
          <IntroStat label="设备适配" value="响应式" />
        </div>
      </div>
    </section>
  );
}

function IntroStat({ label, value }) {
  return (
    <div className="rounded-lg bg-white/10 p-3">
      <p className="text-xs text-teal-50">{label}</p>
      <p className="mt-1 text-sm font-bold text-white">{value}</p>
    </div>
  );
}

function FeatureCards() {
  const features = [
    {
      icon: BarChart3,
      title: "目标热量计算",
      text: "基于基础代谢、活动水平和目标周期，生成每日摄入建议。"
    },
    {
      icon: Dumbbell,
      title: "运动消耗估算",
      text: "内置常见运动 MET 值，按体重和时长估算消耗。"
    },
    {
      icon: Utensils,
      title: "饮食摄入记录",
      text: "内置常见食物热量表，可快速添加每日饮食。"
    },
    {
      icon: Database,
      title: "本地数据保存",
      text: "使用 localStorage 保存基础信息和今日记录，刷新不丢失。"
    },
    {
      icon: ListChecks,
      title: "每日反馈",
      text: "根据摄入、运动和目标差距生成自然中文建议。"
    },
    {
      icon: ShieldCheck,
      title: "健康边界",
      text: "提示稳定节奏，不鼓励极端节食或过度运动。"
    }
  ];

  return (
    <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <article key={feature.title} className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
              <Icon size={19} />
            </div>
            <h3 className="text-base font-semibold text-slate-950">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
          </article>
        );
      })}
    </section>
  );
}

function validateProfile(profile) {
  return {
    currentWeight: getNumberError(profile.currentWeight, "当前体重"),
    targetWeight: getNumberError(profile.targetWeight, "目标体重"),
    height: getNumberError(profile.height, "身高"),
    age: getNumberError(profile.age, "年龄"),
    months: getNumberError(profile.months, "目标完成时间")
  };
}

function getNumberError(value, label) {
  if (value === "" || value === null || value === undefined) {
    return `${label}不能为空`;
  }

  if (!Number.isFinite(Number(value)) || Number(value) <= 0) {
    return `${label}需要大于 0`;
  }

  return "";
}
