export const TIME_ZONE = 'Europe/Madrid';
export const FIRST_DAY = '2026-11-29';
export const LAST_DAY = '2026-12-25';

export function serverNow(): Date {
  if (process.env.NODE_ENV !== 'production' && process.env.ALLOW_DATE_SIMULATION === '1' && process.env.SIMULATED_NOW) {
    const instant = new Date(process.env.SIMULATED_NOW);
    if (Number.isFinite(instant.getTime())) return instant;
  }
  return new Date();
}

export function getMadridDateTime(now: Date = new Date()) {
  if (!Number.isFinite(now.getTime())) throw new RangeError('Invalid date');
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)!.value;
  return { date: `${part('year')}-${part('month')}-${part('day')}`,
    time: `${part('hour')}:${part('minute')}:${part('second')}` };
}

export function isCalendarDate(date: string): boolean {
  return /^2026-(?:11-(?:29|30)|12-(?:0[1-9]|1[0-9]|2[0-5]))$/.test(date);
}

export function isDayUnlocked(date: string, now: Date = new Date()): boolean {
  return isCalendarDate(date) && date <= getMadridDateTime(now).date;
}

export function getUnlockState(now: Date = new Date()) {
  const madrid = getMadridDateTime(now);
  let nextUnlockDate: string | null = null;
  if (madrid.date < FIRST_DAY) nextUnlockDate = FIRST_DAY;
  else if (madrid.date < LAST_DAY) {
    const next = new Date(`${madrid.date}T12:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    nextUnlockDate = next.toISOString().slice(0, 10);
  }
  return {
    serverTime: now.toISOString(), timeZone: TIME_ZONE, ...madrid, nextUnlockDate,
    candles: ['2026-11-29', '2026-12-06', '2026-12-13', '2026-12-20']
      .filter((date) => date <= madrid.date).length,
    christmasEveUnlocked: madrid.date > '2026-12-24' ||
      (madrid.date === '2026-12-24' && madrid.time >= '18:00:00'),
  };
}
