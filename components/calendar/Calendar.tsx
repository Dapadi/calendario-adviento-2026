'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';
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
  const latest = dates.filter(date => date <= state.date).at(-1);
  const previous = dates.filter(date => latest && date < latest).reverse();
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
        <header><p>Calendario de Adviento · 2026</p><h1>Encuentros</h1></header>
        {latest && <section className="journal-today" id="hoy">
          <div className="journal-date"><strong>{Number(latest.slice(8))}</strong><span>{month(latest)}</span></div>
          <div><p>{latest === state.date ? 'Hoy' : 'Navidad'}</p><h2>{titles[latest] ?? 'Encuentro del día'}</h2>
          <Link className="journal-open" href={'/dia/' + latest}>Abrir el encuentro <ArrowUpRight size={17}/></Link></div>
        </section>}
        {previous.length > 0 && <section><h2>Días anteriores</h2><ul className="journal-list">{previous.map(date =>
          <li key={date}><Link href={'/dia/' + date}><time dateTime={date}>{Number(date.slice(8))} {month(date).slice(0,3)}.</time>
          <span>{titles[date] ?? 'Encuentro'}</span>{completed.includes(date) ? <Check aria-label="Vivido"/> : <ArrowUpRight aria-hidden/>}</Link></li>
        )}</ul></section>}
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
