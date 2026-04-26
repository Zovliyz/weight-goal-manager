import { Activity, AlertCircle, UserRound } from "lucide-react";
import { activityLevels } from "../data/constants";
import Card from "./Card";
import { Field, Input, Select } from "./FormControls";

export default function ProfileForm({ profile, errors = {}, onProfileChange }) {
  const hasErrors = Object.values(errors).some(Boolean);

  function updateField(field, value) {
    onProfileChange({ ...profile, [field]: value });
  }

  return (
    <Card title="基础信息" subtitle="填写当前身体数据和目标周期，系统会实时更新热量建议。" icon={UserRound}>
      {hasErrors ? (
        <div className="mb-4 flex gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm leading-6 text-rose-700">
          <AlertCircle className="mt-0.5 shrink-0" size={17} />
          <span>请补全必要身体数据。体重、身高、年龄和目标时间不能为空。</span>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="当前体重 kg" error={errors.currentWeight}>
          <Input
            error={errors.currentWeight}
            type="number"
            min="20"
            step="0.1"
            value={profile.currentWeight}
            onChange={(event) => updateField("currentWeight", event.target.value)}
          />
        </Field>
        <Field label="目标体重 kg" error={errors.targetWeight}>
          <Input
            error={errors.targetWeight}
            type="number"
            min="20"
            step="0.1"
            value={profile.targetWeight}
            onChange={(event) => updateField("targetWeight", event.target.value)}
          />
        </Field>
        <Field label="身高 cm" error={errors.height}>
          <Input
            error={errors.height}
            type="number"
            min="100"
            step="1"
            value={profile.height}
            onChange={(event) => updateField("height", event.target.value)}
          />
        </Field>
        <Field label="年龄" error={errors.age}>
          <Input
            error={errors.age}
            type="number"
            min="10"
            step="1"
            value={profile.age}
            onChange={(event) => updateField("age", event.target.value)}
          />
        </Field>
        <Field label="性别">
          <Select value={profile.gender} onChange={(event) => updateField("gender", event.target.value)}>
            <option value="male">男</option>
            <option value="female">女</option>
          </Select>
        </Field>
        <Field label="目标完成时间（月）" error={errors.months}>
          <Input
            error={errors.months}
            type="number"
            min="1"
            step="1"
            value={profile.months}
            onChange={(event) => updateField("months", event.target.value)}
          />
        </Field>
      </div>

      <div className="mt-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Activity size={16} />
          日常活动水平
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {activityLevels.map((level) => {
            const selected = profile.activityLevel === level.value;
            return (
              <button
                key={level.value}
                type="button"
                onClick={() => updateField("activityLevel", level.value)}
                className={`rounded-lg border p-3 text-left transition ${
                  selected
                    ? "border-teal-600 bg-teal-50 text-teal-950 ring-2 ring-teal-100"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-white"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold">{level.label}</span>
                  <span className={`text-xs font-semibold ${selected ? "text-teal-700" : "text-slate-400"}`}>
                    {level.factor}
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">{level.note}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
