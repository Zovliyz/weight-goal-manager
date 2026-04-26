import { activityLevels, foods } from "../data/constants";

const CALORIES_PER_KG = 7700;
const DAYS_PER_MONTH = 30.44;

export function toNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

export function calculateBmr({ currentWeight, height, age, gender }) {
  const weight = toNumber(currentWeight);
  const heightCm = toNumber(height);
  const years = toNumber(age);
  const genderOffset = gender === "female" ? -161 : 5;

  return 10 * weight + 6.25 * heightCm - 5 * years + genderOffset;
}

export function calculatePlan(profile) {
  const weight = toNumber(profile.currentWeight);
  const targetWeight = toNumber(profile.targetWeight);
  const months = Math.max(toNumber(profile.months, 1), 1);
  const activity = activityLevels.find((item) => item.value === profile.activityLevel) ?? activityLevels[0];
  const bmr = calculateBmr(profile);
  const tdee = bmr * activity.factor;
  const totalLoss = Math.max(weight - targetWeight, 0);
  const durationDays = months * DAYS_PER_MONTH;
  const weeklyLoss = totalLoss / (durationDays / 7);
  const dailyDeficit = (totalLoss * CALORIES_PER_KG) / durationDays;
  const minimumIntake = profile.gender === "female" ? 1200 : 1500;
  const suggestedIntake = Math.max(tdee - dailyDeficit, minimumIntake);

  return {
    bmr,
    tdee,
    suggestedIntake,
    weeklyLoss,
    dailyDeficit,
    totalLoss,
    activity
  };
}

export function calculateExerciseCalories(entries, currentWeight) {
  const weight = toNumber(currentWeight);

  return entries.reduce((sum, item) => {
    const hours = toNumber(item.minutes) / 60;
    return sum + toNumber(item.met) * weight * hours;
  }, 0);
}

export function calculateFoodCalories(entries) {
  return entries.reduce((sum, item) => {
    const food = foods.find((entry) => entry.name === item.foodName);
    if (!food) return sum;

    return sum + (toNumber(item.amount) / food.baseAmount) * food.calories;
  }, 0);
}

export function buildDailyAdvice({ foodCalories, exerciseCalories, suggestedIntake, weeklyLoss }) {
  const netCalories = foodCalories - exerciseCalories;
  const gap = netCalories - suggestedIntake;
  const weeklyText = weeklyLoss > 0 ? `当前计划约每周减重 ${weeklyLoss.toFixed(2)} kg，` : "";

  if (weeklyLoss > 1) {
    return `${weeklyText}速度偏快。建议适当延长目标周期，保证蛋白质、主食和蔬菜都吃到位，不要靠极端节食硬扛。`;
  }

  if (gap > 300) {
    return `${weeklyText}今天净摄入比目标高一些。下一餐可以清淡一点，优先选择高蛋白和蔬菜，明天继续稳定执行就很好。`;
  }

  if (gap < -500) {
    return `${weeklyText}今天热量缺口比较大。可以补充一份牛奶、鸡蛋或水果，别让身体长期处在过低摄入里。`;
  }

  if (exerciseCalories > 700) {
    return `${weeklyText}今天运动量很可观，记得补水和休息。减重更像长期节奏，不需要每天都把运动拉满。`;
  }

  return `${weeklyText}今天整体很接近目标。保持规律饮食、适度运动和稳定睡眠，比追求某一天完美更重要。`;
}

export function formatCalories(value) {
  return `${Math.round(value).toLocaleString("zh-CN")} kcal`;
}
