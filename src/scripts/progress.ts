// Tiny helpers to remember the reader's progress in their own browser (localStorage).
// Nothing is ever sent anywhere.
const PREFIX = 'himm:';

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(PREFIX + key);
    else localStorage.setItem(PREFIX + key, value);
  } catch {
    /* private mode or storage disabled: progress just isn't remembered */
  }
}

export const isDone = (id: string) => safeGet('done:' + id) === '1';
export const setDone = (id: string, done: boolean) => safeSet('done:' + id, done ? '1' : null);

export const isChecked = (list: string, i: number) => safeGet(`check:${list}:${i}`) === '1';
export const setChecked = (list: string, i: number, v: boolean) =>
  safeSet(`check:${list}:${i}`, v ? '1' : null);

export const getValue = (key: string) => safeGet('value:' + key);
export const setValue = (key: string, v: string) => safeSet('value:' + key, v || null);

export function resetAll() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}
