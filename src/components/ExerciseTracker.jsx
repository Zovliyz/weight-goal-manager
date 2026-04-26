import { Dumbbell, Plus, Trash2 } from "lucide-react";
import { exercises } from "../data/constants";
import Card from "./Card";
import { Field, IconButton, Input, Select } from "./FormControls";
import { calculateExerciseCalories, formatCalories } from "../utils/calculations";

export default function ExerciseTracker({ entries, onChange, currentWeight }) {
  const total = calculateExerciseCalories(entries, currentWeight);

  function addEntry() {
    const first = exercises[0];
    onChange([...entries, { id: crypto.randomUUID(), exerciseName: first.name, met: first.met, minutes: 30 }]);
  }

  function updateEntry(id, patch) {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  }

  function removeEntry(id) {
    onChange(entries.filter((entry) => entry.id !== id));
  }

  return (
    <Card title="今日运动" subtitle="选择运动项目和时长，自动估算今日额外消耗。" icon={Dumbbell} accent="emerald">
      <div className="grid gap-3">
        {entries.length === 0 ? (
          <EmptyState
            title="还没有添加运动"
            text="如果今天完成了快走、跑步或力量训练，可以添加一条记录，系统会自动估算消耗。"
          />
        ) : (
          entries.map((entry, index) => (
            <div key={entry.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-800">运动 {index + 1}</span>
                <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                  MET {entry.met}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_auto]">
                <Field label="运动项目">
                  <Select
                    value={entry.exerciseName}
                    onChange={(event) => {
                      const selected = exercises.find((item) => item.name === event.target.value);
                      updateEntry(entry.id, { exerciseName: selected.name, met: selected.met });
                    }}
                  >
                    {exercises.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name} MET {item.met}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="运动时长（分钟）">
                  <Input
                    type="number"
                    min="0"
                    step="5"
                    value={entry.minutes}
                    onChange={(event) => updateEntry(entry.id, { minutes: event.target.value })}
                  />
                </Field>
                <div className="flex items-end justify-end">
                  <IconButton label="删除运动" onClick={() => removeEntry(entry.id)}>
                    <Trash2 size={17} />
                  </IconButton>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={addEntry}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200"
        >
          <Plus size={18} />
          添加运动
        </button>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-left sm:text-right">
          <p className="text-xs font-medium text-emerald-700">今日运动消耗</p>
          <p className="text-2xl font-bold tracking-normal text-emerald-900">{formatCalories(total)}</p>
        </div>
      </div>
    </Card>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="rounded-lg border border-dashed border-emerald-200 bg-emerald-50/70 p-4 text-center">
      <p className="text-sm font-semibold text-emerald-900">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-emerald-700">{text}</p>
    </div>
  );
}
