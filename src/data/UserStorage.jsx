const STORAGE_KEY = "User";

export function saveTasks(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function getTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}
