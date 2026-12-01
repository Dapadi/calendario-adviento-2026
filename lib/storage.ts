import { isCalendarDate } from './dates';

export const STORAGE_KEY = 'adviento-2026-progress-v1';
export interface Progress {
  completedDays: string[];
  lastVisited: string | null;
  sound: boolean;
  reducedMotion: boolean;
  welcomeSeen: boolean;
  lastValidatedDate: string | null;
}

function defaults(): Progress {
  return { completedDays: [], lastVisited: null, sound: false, reducedMotion: false,
    welcomeSeen: false, lastValidatedDate: null };
}
function usableStorage(storage?: Storage): Storage | undefined {
  try { return storage ?? globalThis.localStorage; } catch { return undefined; }
}
function validDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function normalize(value: Partial<Progress> | null): Progress {
  const initial = defaults();
  if (!value || typeof value !== 'object') return initial;
  return {
    completedDays: Array.isArray(value.completedDays)
      ? [...new Set(value.completedDays.filter((day): day is string => typeof day === 'string' && isCalendarDate(day)))].sort() : [],
    lastVisited: typeof value.lastVisited === 'string' && isCalendarDate(value.lastVisited) ? value.lastVisited : null,
    sound: value.sound === true, reducedMotion: value.reducedMotion === true,
    welcomeSeen: value.welcomeSeen === true,
    lastValidatedDate: validDate(value.lastValidatedDate) ? value.lastValidatedDate : null,
  };
}
export function loadProgress(storage?: Storage): Progress {
  try { return normalize(JSON.parse(usableStorage(storage)?.getItem(STORAGE_KEY) ?? 'null')); }
  catch { return defaults(); }
}
export function saveProgress(progress: Progress, storage?: Storage): Progress {
  const normalized = normalize(progress);
  try { usableStorage(storage)?.setItem(STORAGE_KEY, JSON.stringify(normalized)); } catch { /* Storage may be unavailable. */ }
  return normalized;
}
export function completeDay(date: string, storage?: Storage): Progress {
  if (!isCalendarDate(date)) throw new RangeError('Invalid calendar date');
  const progress = loadProgress(storage);
  return saveProgress({ ...progress, completedDays: [...progress.completedDays, date] }, storage);
}
export function setLastVisited(date: string, storage?: Storage): Progress {
  if (!isCalendarDate(date)) throw new RangeError('Invalid calendar date');
  return saveProgress({ ...loadProgress(storage), lastVisited: date }, storage);
}
export function saveValidatedDate(date: string, storage?: Storage): Progress {
  if (!validDate(date)) throw new RangeError('Invalid validated date');
  return saveProgress({ ...loadProgress(storage), lastValidatedDate: date }, storage);
}
