'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { loadProgress, saveValidatedDate } from '@/lib/storage';
import './calendar.css';

type State = { date: string; nextUnlockDate: string | null; candles: number };
const dates = Array.from({ length: 27 }, (_, index) =>
  new Date(Date.UTC(2026, 10, 29 + index)).toISOString().slice(0, 10)
);
const candles = [
  ['Esperanza', 'La primera llama nos invita a esperar confiando en Dios.'],
  ['Paz', 'La segunda llama nos recuerda el don de la paz.'],
  ['Alegría', 'La vela rosa anuncia la alegría de la cercanía de Jesús.'],
  ['Amor', 'La cuarta llama nos invita a acoger y compartir el amor de Dios.'],
];

function month(date: string) {
  return date.slice(5, 7) === '11' ? 'noviembre' : 'diciembre';
}

export function Calendar({ initial, titles }: { initial: State; titles: Record<string,string> }) {
  const router = useRouter();

  const [state, setState] = useState(initial);
  const [completed, setCompleted] = useState<string[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const lived = dates.slice(0, -1).filter(date => completed.includes(date)).length;

  useEffect(() => {
    queueMicrotask(() => setCompleted(loadProgress().completedDays));
    saveValidatedDate(initial.date);
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch('/api/fecha', { cache: 'no-store', signal: controller.signal });
        if (response.ok) {
          const data: State = await response.json();
          if (data.date !== initial.date) router.refresh();
          setState(data);
          saveValidatedDate(data.date);
        }
      } catch {
        // Sin conexión se conserva la última fecha validada.
      }
    }
    const timer = setInterval(refresh, 60000);
    window.addEventListener('online', refresh);
    return () => {
      controller.abort();
      clearInterval(timer);
      window.removeEventListener('online', refresh);
    };
  }, [initial.date, router]);

  return (
    <div className="advent-gallery">
      <div className="journal-index">
        <header><p>29 de noviembre — 25 de diciembre de 2026</p><h1>Calendario de Adviento</h1></header>
        <section className="week-grid" aria-label="Calendario por semanas">
          {['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(label =>
            <span className="weekday" aria-hidden="true" key={label}>{label}</span>
          )}
          {dates.map(date => {
            const today = date === state.date;
            const lived = completed.includes(date);
            const label = Number(date.slice(8)) + ' de ' + month(date);
            const content = <><time dateTime={date}>{Number(date.slice(8))}</time>
              <small>{today ? 'Hoy' : month(date).slice(0,3)}</small>
              {lived && <Check size={12} aria-hidden/>}</>;
            return date <= state.date
              ? <Link className="week-day" href={'/dia/' + date} key={date} aria-current={today ? 'date' : undefined}
                  aria-label={[label,today && 'Hoy',titles[date],lived && 'Vivido'].filter(Boolean).join(', ')}>{content}</Link>
              : <span className="week-day" key={date} aria-disabled="true" aria-label={label + ', pendiente'}>{content}</span>;
          })}
        </section>
        {state.nextUnlockDate && <p className="journal-next">El próximo encuentro se abre el {Number(state.nextUnlockDate.slice(8))} de {month(state.nextUnlockDate)} a las 00:00 (Madrid).</p>}
        <p className="journal-progress">Has vivido {lived} de los 26 días de Adviento.</p>
      </div>
      <section id="corona" className="gallery-wreath" aria-labelledby="corona-title">
        <div className="gallery-wreath-copy">
          <h2 id="corona-title">La corona de Adviento</h2>
          <p>Se enciende una vela cada domingo de Adviento.</p>
          <p className="gallery-reading" role="status">{chosen === null ? 'Elige una vela para descubrir su significado.' : candles[chosen][1]}</p>
        </div>
        <div className="gallery-candles">
          <div className="gallery-evergreen" aria-hidden="true">
            {Array.from({ length: 48 }, (_, index) => (
              <i key={index} style={{ '--angle': `${index * 7.5}deg` } as CSSProperties} />
            ))}
          </div>
          {candles.map(([name], index) => (
            <button key={name} className={`candle ${index === 2 ? 'rose' : ''} ${index < state.candles ? 'lit' : ''}`}
              aria-label={`${name}, vela ${index < state.candles ? 'encendida' : 'apagada'}`}
              aria-pressed={chosen === index} onClick={() => setChosen(index)}>
              <small>{name}</small>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
