export const store = {
  get(key, storage = localStorage) {
    try { return storage.getItem(key); } catch (err) { return null; }
  },
  set(key, value, storage = localStorage) {
    try { storage.setItem(key, value); }
    catch (err) { console.warn(`Не удалось сохранить "${key}":`, err.message); }
  },
  remove(key, storage = localStorage) {
    try { storage.removeItem(key); } catch (err) { /* ничего */ }
  },
  getJSON(key, fallback, storage = localStorage) {
    try {
      const raw = storage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      console.warn(`Повреждённые данные "${key}":`, err.message);
      return fallback;
    }
  },
  setJSON(key, value, storage = localStorage) {
    this.set(key, JSON.stringify(value), storage);
  }
};
