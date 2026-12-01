'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { Check, LockKeyhole, ArrowUpRight } from 'lucide-react';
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

export function Calendar({ initial }: { initial: State }) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState(initial);
  const [completed, setCompleted] = useState<string[]>([]);
  const [chosen, setChosen] = useState<number | null>(null);
  const [opening, setOpening] = useState<string | null>(null);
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
  }, [initial.date]);

  return (
    <div className="advent-gallery">
      <header className="gallery-heading">
        <p className="eyebrow">Calendario de Adviento · 2026</p>
        <h1>Un camino de <em>encuentros</em></h1>
        <p>Hay una luz esperándote detrás de cada puerta.</p>
      </header>
      <section className="gallery-arcade" aria-label="Puertas del calendario">
        <div className="gallery-register">
          <span>29 NOV — 25 DIC</span>
          <span>Has vivido {lived} de los 26 días de Adviento.</span>
        </div>
        <div className="gallery-doors">
          {dates.map(date => {
            const unlocked = date <= state.date;
            const current = date === state.date;
            const done = completed.includes(date);
            const active = opening === date;
            return (
              <div key={date} id={current ? 'hoy' : undefined} className="gallery-bay">
                <button
                  className={`door arcade-door ${unlocked ? 'available' : 'locked'} ${current ? 'current' : ''}`}
                  disabled={!unlocked || opening !== null}
                  aria-current={current ? 'date' : undefined}
                  aria-label={`${date}, ${unlocked ? 'disponible' : 'se abrirá ese día'}${current ? ', hoy' : ''}${done ? ', completado' : ''}`}
                  onClick={() => reducedMotion ? router.push(`/dia/${date}`) : setOpening(date)}
                >
                  <motion.span className="gallery-leaf" aria-hidden="true"
                    animate={{ rotateY: active ? -84 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.72, ease: [0.45, 0, 0.3, 1] }}
                    onAnimationComplete={() => { if (active) router.push(`/dia/${date}`); }}
                  >
                    <span className="gallery-fan" />
                    <strong>{Number(date.slice(8))}</strong>
                    <small>{month(date).slice(0, 3)}</small>
                  </motion.span>
                </button>
                <span className="gallery-caption" aria-hidden="true">
                  {done ? <Check /> : unlocked ? <ArrowUpRight /> : <LockKeyhole />}
                  {current && 'Hoy · '}{done ? 'Vivido' : unlocked ? 'Abrir' : 'Cerrada'}
                </span>
              </div>
            );
          })}
        </div>
        {state.nextUnlockDate && <p className="gallery-next">La próxima puerta se abre el {Number(state.nextUnlockDate.slice(8))} de {month(state.nextUnlockDate)}.</p>}
      </section>
      <section id="corona" className="gallery-wreath" aria-labelledby="corona-title">
        <div className="gallery-wreath-copy">
          <p className="eyebrow">Cuatro domingos · Una esperanza</p>
          <h2 id="corona-title">La corona de Adviento</h2>
          <p>Cada luz nos acerca un poco más a la Navidad.</p>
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
