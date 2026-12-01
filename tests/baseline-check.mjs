import test from 'node:test';
import assert from 'node:assert/strict';
import { calendarDays } from '../src/js/data.js';
import { getOpenedDays, markDayAsOpened } from '../src/js/storage.js';

const days = Array.from({ length: 27 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 10, 29 + i));
  return date.toISOString().slice(0, 10);
});

test('el calendario contiene las 27 fechas consecutivas exigidas', () => {
  assert.deepEqual(calendarDays.map(day => day.iso), days);
});

test('las canciones de los primeros días corresponden a su fecha real', () => {
  const expected = {
    '2026-11-29': 'J62eQ8BkL_0',
    '2026-11-30': '6PRclVak3N8',
    '2026-12-01': 'dWbjPRB7O1w',
    '2026-12-24': 'IWLzYBBRots',
  };
  for (const [date, id] of Object.entries(expected)) {
    const day = calendarDays.find(item => item.iso === date);
    assert.ok(day, `Falta ${date}`);
    assert.equal(new URL(day.songUrl).searchParams.get('v'), id, date);
  }
});

test('el progreso persiste sin duplicar días', () => {
  const values = new Map();
  globalThis.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  try {
    assert.deepEqual(getOpenedDays(), []);
    markDayAsOpened(2);
    markDayAsOpened(2);
    assert.deepEqual(getOpenedDays(), [2]);
  } finally {
    delete globalThis.localStorage;
  }
});

test('un valor local ilegible no impide iniciar', () => {
  globalThis.localStorage = { getItem: () => '{' };
  try { assert.deepEqual(getOpenedDays(), []); }
  finally { delete globalThis.localStorage; }
});
