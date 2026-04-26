const PREFIX = "weight-goal-manager";

export const storageKeys = {
  profile: `${PREFIX}:profile`,
  exerciseEntries: `${PREFIX}:exercise-entries`,
  foodEntries: `${PREFIX}:food-entries`
};

export function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures so calculation and input flows keep working.
  }
}
