import { Plus, Trash2, Utensils } from "lucide-react";
import { foods } from "../data/constants";
import Card from "./Card";
import { Field, IconButton, Input, Select } from "./FormControls";
import { calculateFoodCalories, formatCalories } from "../utils/calculations";

export default function FoodTracker({ entries, onChange }) {
  const total = calculateFoodCalories(entries);

  function addEntry() {
    const first = foods[0];
    onChange([...entries, { id: crypto.randomUUID(), foodName: first.name, amount: first.baseAmount }]);
  }

  function updateEntry(id, patch) {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  }

  function removeEntry(id) {
    onChange(entries.filter((entry) => entry.id !== id));
  }

  return (
    <Card title="今日饮食" subtitle="添加食物和数量，自动统计今日摄入热量。" icon={Utensils} accent="rose">
      <div className="grid gap-3">
        {entries.length === 0 ? (
          <EmptyState
            title="还没有添加饮食"
            text="可以先从米饭、鸡胸肉、牛奶或水果开始记录，系统会汇总今日摄入热量。"
          />
        ) : (
          entries.map((entry, index) => {
            const food = foods.find((item) => item.name === entry.foodName) ?? foods[0];
            return (
              <div key={entry.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-800">食物 {index + 1}</span>
                  <span className="rounded-lg bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700">
                    {food.calories} kcal / {food.unit}
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_auto]">
                  <Field label="食物">
                    <Select value={entry.foodName} onChange={(event) => updateEntry(entry.id, { foodName: event.target.value })}>
                      {foods.map((item) => (
                        <option key={item.name} value={item.name}>
                          {item.name} {item.calories} kcal / {item.unit}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label={`数量（${food.amountLabel}）`}>
                    <Input
                      type="number"
                      min="0"
                      step={food.baseAmount === 1 ? 1 : 10}
                      value={entry.amount}
                      onChange={(event) => updateEntry(entry.id, { amount: event.target.value })}
                    />
                  </Field>
                  <div className="flex items-end justify-end">
                    <IconButton label="删除食物" onClick={() => removeEntry(entry.id)}>
                      <Trash2 size={17} />
                    </IconButton>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={addEntry}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-slate-200"
        >
          <Plus size={18} />
          添加食物
        </button>
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-left sm:text-right">
          <p className="text-xs font-medium text-rose-700">今日饮食摄入</p>
          <p className="text-2xl font-bold tracking-normal text-rose-900">{formatCalories(total)}</p>
        </div>
      </div>
    </Card>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="rounded-lg border border-dashed border-rose-200 bg-rose-50/70 p-4 text-center">
      <p className="text-sm font-semibold text-rose-900">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-rose-700">{text}</p>
    </div>
  );
}
