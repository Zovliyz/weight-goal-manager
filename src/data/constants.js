export const activityLevels = [
  { label: "久坐", value: "sedentary", factor: 1.2, note: "办公室工作，运动较少" },
  { label: "轻度活动", value: "light", factor: 1.375, note: "每周轻运动 1-3 天" },
  { label: "中度活动", value: "moderate", factor: 1.55, note: "每周运动 3-5 天" },
  { label: "高强度活动", value: "active", factor: 1.725, note: "体力工作或高频训练" }
];

export const exercises = [
  { name: "快走", met: 3.8 },
  { name: "跑步", met: 8.0 },
  { name: "骑车", met: 6.0 },
  { name: "跳绳", met: 10.0 },
  { name: "游泳", met: 7.0 },
  { name: "力量训练", met: 5.0 },
  { name: "篮球", met: 6.5 },
  { name: "羽毛球", met: 5.5 }
];

export const foods = [
  { name: "米饭", calories: 116, unit: "100g", baseAmount: 100, amountLabel: "克" },
  { name: "面条", calories: 137, unit: "100g", baseAmount: 100, amountLabel: "克" },
  { name: "鸡蛋", calories: 70, unit: "个", baseAmount: 1, amountLabel: "个" },
  { name: "鸡胸肉", calories: 165, unit: "100g", baseAmount: 100, amountLabel: "克" },
  { name: "牛奶", calories: 54, unit: "100ml", baseAmount: 100, amountLabel: "毫升" },
  { name: "苹果", calories: 52, unit: "100g", baseAmount: 100, amountLabel: "克" },
  { name: "香蕉", calories: 89, unit: "100g", baseAmount: 100, amountLabel: "克" },
  { name: "汉堡", calories: 500, unit: "个", baseAmount: 1, amountLabel: "个" },
  { name: "可乐", calories: 210, unit: "瓶", baseAmount: 1, amountLabel: "瓶" },
  { name: "炸鸡", calories: 260, unit: "100g", baseAmount: 100, amountLabel: "克" }
];
