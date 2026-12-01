import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Sprout } from 'lucide-react';
import { adventDays, christmasEve } from '@/data/advent-2026';
import { getUnlockState, isCalendarDate, isDayUnlocked, serverNow } from '@/lib/dates';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { DayActions } from '@/components/advent/DayActions';
import '../day.css';

export const dynamic = 'force-dynamic';

function Gospel({ text, reference }: { text: string; reference: string }) {
  return <blockquote className="daily-gospel">
    <p>{text}</p>
    <cite>{reference} · Adaptación del Evangelio</cite>
  </blockquote>;
}

export default async function DayPage({ params }: { params: Promise<{ fecha: string }> }) {
  const { fecha } = await params;
  if (!isCalendarDate(fecha)) notFound();
  const now = serverNow();
  const dateLabel = new Intl.DateTimeFormat('es-ES', {
    day: 'numeric', month: 'long', timeZone: 'Europe/Madrid',
  }).format(new Date(fecha + 'T12:00:00Z'));

  if (!isDayUnlocked(fecha, now)) return <>
    <SiteHeader />
    <main className="daily daily-locked">
      <p className="daily-kicker">Una puerta por abrir</p>
      <h1>Todo llega a su tiempo.</h1>
      <p>Este encuentro estará disponible el <time dateTime={fecha}>{dateLabel}</time>.</p>
      <Link className="button" href="/calendario">Volver al calendario</Link>
    </main>
    <SiteFooter />
  </>;

  const day = adventDays.find(item => item.date === fecha);
  if (!day) notFound();
  const title = day.isChristmas ? '¡Ha nacido Jesús!' : day.title;

  return <>
    <a className="skip-link" href="#encuentro">Saltar al encuentro</a>
    <SiteHeader />
    <main id="encuentro" data-adviento-unlocked="true" className={day.isChristmas ? 'daily daily-christmas' : 'daily'}>
      <header className="daily-hero">
        <div className="daily-wrap">
          <Link className="daily-back" href="/calendario"><ArrowLeft size={16} aria-hidden /> Volver al camino</Link>
          <p className="daily-kicker"><time dateTime={fecha}>{dateLabel}</time> · {day.isChristmas ? 'Navidad' : `Día ${day.id} de Adviento`}</p>
          <h1>{title}</h1>
          {day.liturgicalCelebration && <p className="daily-feast">{day.liturgicalCelebration}</p>}
        </div>
      </header>
      <div className="daily-wrap daily-sections">
        <section className="daily-reading">
          <p className="daily-kicker"><BookOpen size={18} aria-hidden /> La palabra de hoy</p>
          <h2>Escucha el Evangelio</h2>
          <Gospel {...day.gospel} />
          <p>{day.reflection}</p>
        </section>
        <section className="daily-purpose">
          <p className="daily-kicker"><Sprout size={18} aria-hidden /> La fe se hace vida</p>
          <h2>Tu propósito de hoy</h2>
          <p>{day.challenge}</p>
          {day.alternativeChallenge && <p className="daily-alternative">{day.alternativeChallenge}</p>}
        </section>
        {day.isChristmasEve && <section className="daily-reading">
          <p className="daily-kicker">Un momento especial</p>
          <h2>Celebración de Nochebuena</h2>
          {getUnlockState(now).christmasEveUnlocked ? <>
            <h3>{christmasEve.title}</h3>
            <p>{christmasEve.reflection}</p>
            <Gospel {...christmasEve.gospel} />
            <p>{christmasEve.prayer}</p>
            {christmasEve.song.youtubeUrl && <a href={christmasEve.song.youtubeUrl} target="_blank" rel="noreferrer">Escuchar {christmasEve.song.title} ↗</a>}
          </> : <p>Disponible hoy a partir de las 18:00, hora de Madrid.</p>}
        </section>}
        <DayActions key={fecha} date={fecha} dateLabel={dateLabel} encounterTitle={title} prayer={day.prayer} {...day.song} />
      </div>
    </main>
    <SiteFooter />
  </>;
}
