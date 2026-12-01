'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, DoorOpen, Sunrise } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { FIRST_DAY, LAST_DAY } from '@/lib/dates';

const dayLength = 86_400_000;
const longDate = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric', month: 'long', weekday: 'long', timeZone: 'UTC',
});

export function Hero({ initialDate }: { initialDate: string }) {
  const [today, setToday] = useState(initialDate);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;
    async function refresh() {
      if (document.hidden || pending) return;
      pending = true;
      try {
        const response = await fetch('/api/fecha', { cache: 'no-store', signal: controller.signal });
        if (response.ok) {
          const { date } = await response.json();
          if (/^\d{4}-\d{2}-\d{2}$/.test(date)) setToday(date);
        }
      } catch {
        // Sin conexión se conserva la última fecha confirmada por el servidor.
      } finally {
        pending = false;
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
    };
  }, []);

  const daysLeft = Math.max(0, (Date.parse(LAST_DAY) - Date.parse(today)) / dayLength);
  const duration = (Date.parse(LAST_DAY) - Date.parse(FIRST_DAY)) / dayLength;
  const dawn = Math.max(0, 1 - daysLeft / duration);
  const christmas = today >= LAST_DAY;
  const started = today >= FIRST_DAY;
  const dateLabel = longDate.format(new Date(today));

  return (
    <section className="pilgrim-hero" aria-labelledby="pilgrim-title" style={{ '--dawn': dawn } as CSSProperties}>
      <div className="pilgrim-scene" aria-hidden="true">
        <div className="pilgrim-landscape" />
        <div className="pilgrim-sunlight" />
        <div className="pilgrim-star"><i /></div>
      </div>
      <div className="pilgrim-inner">
        <div className="pilgrim-copy">
          <p className="pilgrim-kicker">Adviento 2026</p>
          <h1 id="pilgrim-title">{christmas ? '¡Ha nacido' : 'Un camino'}<br />
            <em>{christmas ? 'Jesús!' : 'hacia la luz.'}</em>
          </h1>
          <p className="pilgrim-intro">{christmas
            ? 'La luz que esperábamos ha llegado. Hoy celebramos el nacimiento de Jesús.'
            : 'Cada día es una nueva oportunidad para preparar nuestro corazón para la llegada de Jesús.'}</p>
          <div className="pilgrim-actions">
            {started && <Link className="pilgrim-primary" href={'/dia/' + (christmas ? LAST_DAY : today)}>
              <DoorOpen aria-hidden="true" size={19} />
              {christmas ? 'Celebrar la Navidad' : 'Abrir la puerta de hoy'}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>}
            <Link className={started ? 'pilgrim-secondary' : 'pilgrim-primary'} href="/calendario">
              <CalendarDays aria-hidden="true" size={17} /> Explorar el calendario
            </Link>
          </div>
          {!started && <p className="pilgrim-opens">La primera puerta se abre el 29 de noviembre.</p>}
        </div>
        <div className="pilgrim-almanac">
          <div className="pilgrim-date"><time dateTime={today}>{dateLabel}</time><span>Hora de Madrid</span></div>
          <div className="pilgrim-count"><Sunrise aria-hidden="true" size={27} />
            <span>{christmas ? 'La luz de Navidad' : <><strong>{daysLeft}</strong> {daysLeft === 1 ? 'día' : 'días'} para Navidad</>}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
