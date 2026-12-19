export const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    const data: T = raw === null ? fallback : JSON.parse(raw);
    return data;
  } catch {
    return fallback;
  }
};

export const saveToStorage = (key: string, data: unknown) => {
  console.log(data);

  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    throw new Error("Couldn't save data");
  }
};
