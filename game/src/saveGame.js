// Saved run in localStorage; the game still works if storage is blocked.
const KEY = 'emberfall-duel-run-v1';
export function saveRun(run) {
  try { localStorage.setItem(KEY, JSON.stringify(run)); } catch { /* offline play continues */ }
}
export function loadRun() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
export function clearRun() {
  try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}
