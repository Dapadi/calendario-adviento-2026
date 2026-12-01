'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Download, Flame, Music2, Play, Share2 } from 'lucide-react';
import { completeDay, setLastVisited } from '@/lib/storage';

interface DayActionsProps {
  date: string;
  dateLabel: string;
  encounterTitle: string;
  prayer: string;
  youtubeId: string | null;
  youtubeUrl: string | null;
  title: string;
  artist: string;
}

function ShareCard({ date, dateLabel, encounterTitle }: Pick<DayActionsProps, 'date' | 'dateLabel' | 'encounterTitle'>) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const file = useRef<File | null>(null);
  const [download, setDownload] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const card = canvas.current;
    const ctx = card?.getContext('2d');
    if (!card || !ctx) return;
    const sky = ctx.createLinearGradient(0, 0, 0, 600);
    sky.addColorStop(0, '#111d35');
    sky.addColorStop(.65, '#393347');
    sky.addColorStop(1, '#986d56');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 900, 600);
    ctx.strokeStyle = '#b79b72';
    ctx.strokeRect(24, 24, 852, 552);
    ctx.fillStyle = '#f5dbab';
    for (let i = 1; i <= 62; i++) {
      ctx.beginPath();
      ctx.arc(36 + (i * 197) % 828, 38 + (i * 79) % 134, i % 3 === 0 ? 2 : 1, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.font = '58px Georgia';
    ctx.fillText('✦', 450, 155);
    ctx.font = '24px Georgia';
    ctx.fillText(dateLabel, 450, 220);
    ctx.fillStyle = '#fff6e8';
    ctx.font = '58px Georgia';
    const lines: string[] = [];
    for (const word of encounterTitle.split(/\s+/)) {
      const last = lines.length - 1;
      if (last >= 0 && ctx.measureText(lines[last] + ' ' + word).width <= 748) lines[last] += ' ' + word;
      else lines.push(word);
    }
    lines.forEach((line, i) => ctx.fillText(line, 450, 328 + (i - (lines.length - 1) / 2) * 64, 748));
    ctx.fillStyle = '#151e30';
    ctx.beginPath();
    ctx.moveTo(0, 490);
    ctx.bezierCurveTo(260, 395, 480, 580, 900, 445);
    ctx.lineTo(900, 600);
    ctx.lineTo(0, 600);
    ctx.fill();
    ctx.fillStyle = '#f5dbab';
    ctx.font = '20px sans-serif';
    ctx.fillText('CALENDARIO DE ADVIENTO  ·  2026', 450, 550);

    let active = true;
    let url = '';
    card.toBlob(blob => {
      if (!active || !blob) return;
      file.current = new File([blob], `adviento-${date}.png`, { type: 'image/png' });
      url = URL.createObjectURL(blob);
      setDownload(url);
    }, 'image/png');
    return () => {
      active = false;
      file.current = null;
      if (url) URL.revokeObjectURL(url);
    };
  }, [date, dateLabel, encounterTitle]);

  async function share() {
    const url = window.location.origin + '/dia/' + date;
    try {
      if (navigator.share) {
        const files = file.current ? [file.current] : [];
        const data = files.length && navigator.canShare?.({ files }) ? { files } : { url };
        await navigator.share({ ...data, title: encounterTitle });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage('Enlace copiado.');
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setMessage('Puedes copiar la dirección de esta página para compartirla.');
    }
  }

  return <section className="daily-share">
    <canvas ref={canvas} width={900} height={600} role="img" aria-label={`Tarjeta de Adviento del ${dateLabel}. ${encounterTitle}`} />
    <div><h2>Comparte este encuentro</h2>
      <button className="button" onClick={share}><Share2 size={16} aria-hidden /> Compartir este encuentro</button>
      {download && <a className="daily-download" href={download} download={`adviento-${date}.png`}><Download size={16} aria-hidden /> Descargar tarjeta PNG</a>}
      <p role="status">{message}</p>
    </div>
  </section>;
}

export function DayActions(props: DayActionsProps) {
  const { date, prayer, youtubeId, youtubeUrl, title, artist } = props;
  const [playing, setPlaying] = useState(false);
  const [done, setDone] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const progress = setLastVisited(date);
    const frame = requestAnimationFrame(() => setDone(progress.completedDays.includes(date)));
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(() => navigator.serviceWorker.ready)
        .then(reg => reg.active?.postMessage({ type: 'CACHE_DAY', path: `/dia/${date}` }))
        .catch(() => {});
    }
    return () => cancelAnimationFrame(frame);
  }, [date]);

  return <>
    <section className="daily-music">
      <p className="daily-kicker"><Music2 size={18} aria-hidden /> Escucha</p>
      <h2>Una canción para encontrarte con Dios</h2>
      <div className="daily-track">
        <span className="daily-record" aria-hidden="true" />
        <div><strong>{title}</strong><p>{artist}</p></div>
        {youtubeId && <button aria-label="Activar reproductor de YouTube" aria-expanded={playing} onClick={() => setPlaying(true)}><Play size={19} aria-hidden /></button>}
      </div>
      {playing && youtubeId && <iframe title={`Escuchar ${title}`} src={`https://www.youtube-nocookie.com/embed/${youtubeId}`} allow="encrypted-media; picture-in-picture" allowFullScreen />}
      {youtubeUrl ? <a href={youtubeUrl} target="_blank" rel="noopener noreferrer">Escuchar en YouTube ↗</a> : <p>Enlace pendiente de verificación.</p>}
      <p className="daily-note">Al reproducir la canción te conectarás a YouTube.</p>
    </section>
    <section className="daily-prayer">
      <p className="daily-kicker"><Flame size={18} aria-hidden /> Un momento de oración</p>
      <h2>Haz silencio en tu corazón</h2>
      <blockquote>{prayer}</blockquote>
      <button className="button button--secondary" onClick={() => dialog.current?.showModal()}>Entrar en oración</button>
      <dialog ref={dialog} className="daily-dialog" aria-labelledby="prayer-title">
        <Flame size={38} aria-hidden />
        <h2 id="prayer-title">Haz silencio en tu corazón</h2>
        <blockquote>{prayer}</blockquote>
        <form method="dialog"><button className="button">Terminar oración</button></form>
      </dialog>
    </section>
    <section className="daily-finish">
      <p className="daily-kicker">Tu camino continúa</p>
      <h2>Un gesto puede iluminar el mundo.</h2>
      <button className="button" disabled={done} onClick={() => { completeDay(date); setDone(true); }}>
        <Check size={17} aria-hidden /> He vivido este día
      </button>
      <p role="status">{done && 'Que esta luz te acompañe durante el día.'}</p>
    </section>
    <ShareCard {...props} />
    <Link className="daily-back" href="/calendario"><ArrowLeft size={16} aria-hidden /> Volver al calendario</Link>
  </>;
}
