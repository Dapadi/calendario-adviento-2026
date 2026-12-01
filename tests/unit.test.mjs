import test from 'node:test';
import assert from 'node:assert/strict';
import { getMadridDateTime, getUnlockState, isCalendarDate, isDayUnlocked } from '../lib/dates.ts';
import { STORAGE_KEY, completeDay, loadProgress, saveProgress, saveValidatedDate, setLastVisited } from '../lib/storage.ts';
import { adventDays, christmasEve } from '../data/advent-2026.ts';

function memoryStorage() {
  const values = new Map();
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

test('medianoche de Madrid desbloquea la fecha correcta, incluso al cambiar de mes', () => {
  assert.equal(getMadridDateTime(new Date('2026-11-28T22:59:59Z')).date, '2026-11-28');
  assert.equal(isDayUnlocked('2026-11-29', new Date('2026-11-28T22:59:59Z')), false);
  assert.equal(isDayUnlocked('2026-11-29', new Date('2026-11-28T23:00:00Z')), true);
  const now = new Date('2026-11-30T23:00:00Z');
  assert.equal(isDayUnlocked('2026-11-30', now), true);
  assert.equal(isDayUnlocked('2026-12-01', now), true);
  assert.equal(isDayUnlocked('2026-12-02', now), false);
  assert.equal(getUnlockState(now).nextUnlockDate, '2026-12-02');
  assert.throws(() => getMadridDateTime(new Date('invalid')), RangeError);
});

test('rechaza fechas fuera del calendario y formatos inválidos', () => {
  for (const date of ['2026-11-28', '2026-12-26', '2026-12-00', '2026-12-1', '2025-12-01', '2026-02-30']) {
    assert.equal(isCalendarDate(date), false, date);
    assert.equal(isDayUnlocked(date, new Date('2027-01-01T00:00:00Z')), false, date);
  }
});

test('velas, Nochebuena a las 18:00 y final del calendario', () => {
  for (const [instant, candles] of [['2026-11-28T22:59:59Z',0], ['2026-11-28T23:00:00Z',1], ['2026-12-05T23:00:00Z',2], ['2026-12-12T23:00:00Z',3], ['2026-12-19T23:00:00Z',4]]) {
    assert.equal(getUnlockState(new Date(instant)).candles, candles);
  }
  assert.equal(getUnlockState(new Date('2026-11-01T12:00:00Z')).nextUnlockDate, '2026-11-29');
  assert.equal(getUnlockState(new Date('2026-12-24T16:59:59Z')).christmasEveUnlocked, false);
  assert.equal(getUnlockState(new Date('2026-12-24T17:00:00Z')).christmasEveUnlocked, true);
  assert.equal(getUnlockState(new Date('2026-12-25T12:00:00Z')).nextUnlockDate, null);
});

test('los datos tipados cubren fechas consecutivas y mantienen coherencia de canciones', () => {
  const dates = Array.from({length:27}, (_, i) => new Date(Date.UTC(2026,10,29+i)).toISOString().slice(0,10));
  assert.deepEqual(adventDays.map(day => day.date), dates);
  assert.deepEqual(adventDays.map(day => day.id), dates.map((_, i) => i+1));
  for (const day of adventDays) {
    if (day.song.youtubeUrl && day.song.youtubeId) assert.equal(new URL(day.song.youtubeUrl).searchParams.get('v'), day.song.youtubeId);
  }
  assert.equal(adventDays.filter(day => day.isChristmasEve).map(day => day.date).join(), '2026-12-24');
  assert.equal(adventDays.filter(day => day.isChristmas).map(day => day.date).join(), '2026-12-25');
  assert.equal(christmasEve.timeZone, 'Europe/Madrid');
});

test('progreso persistente, normalizado y sin duplicados', () => {
  const storage = memoryStorage();
  completeDay('2026-11-30', storage); completeDay('2026-11-29', storage); completeDay('2026-11-30', storage);
  setLastVisited('2026-11-30', storage); saveValidatedDate('2026-11-30', storage);
  assert.deepEqual(loadProgress(storage).completedDays, ['2026-11-29', '2026-11-30']);
  assert.equal(loadProgress(storage).lastVisited, '2026-11-30');
  assert.equal(loadProgress(storage).lastValidatedDate, '2026-11-30');
  assert.throws(() => completeDay('2026-12-26', storage), RangeError);
  assert.throws(() => setLastVisited('2026-02-30', storage), RangeError);
  assert.throws(() => saveValidatedDate('2026-02-30', storage), RangeError);
  storage.setItem(STORAGE_KEY, JSON.stringify({completedDays:['2026-12-01','bad','2026-12-01'],lastVisited:'bad',sound:'true',reducedMotion:true,lastValidatedDate:'2026-02-30'}));
  assert.deepEqual(loadProgress(storage), {completedDays:['2026-12-01'],lastVisited:null,sound:false,reducedMotion:true,welcomeSeen:false,lastValidatedDate:null});
});

test('datos corruptos o almacenamiento inaccesible no bloquean la aplicación', () => {
  const storage = memoryStorage(); storage.setItem(STORAGE_KEY, '{');
  assert.deepEqual(loadProgress(storage).completedDays, []);
  const blocked = {getItem() { throw Error('denied'); }, setItem() { throw Error('denied'); }};
  assert.deepEqual(loadProgress(blocked).completedDays, []);
  assert.deepEqual(saveProgress({...loadProgress(blocked), completedDays:['2026-11-29']}, blocked).completedDays, ['2026-11-29']);
});
