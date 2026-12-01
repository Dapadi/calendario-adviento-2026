import { Hero } from '@/components/advent/Hero';
import { ShareCalendar } from '@/components/advent/ShareCalendar';
import { ServiceWorker } from '@/components/layout/ServiceWorker';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { getMadridDateTime, serverNow } from '@/lib/dates';
import '@/components/advent/hero.css';
import { adventDays } from '@/data/advent-2026';
import Link from 'next/link';
import './edition.css';

export const dynamic = 'force-dynamic';

export default function Home() {
  const { date } = getMadridDateTime(serverNow());
  const encounter = adventDays.filter(day => day.date <= date).at(-1);
  return (
    <div className="pilgrim-home">
      <ServiceWorker />
      <a className="skip-link" href="#portada">Ir al contenido</a>
      <SiteHeader />
      <main id="portada">
        <Hero initialDate={date} />
        <section className="pilgrim-invitation" aria-label="Lectura e invitación">
          {encounter && <article className="edition-reading">
            <header>Evangelio del encuentro · {encounter.gospel.reference}</header>
            <h2>{encounter.title}</h2>
            <p>{encounter.gospel.text}</p>
            <small>Adaptación del Evangelio</small>
            <Link href={'/dia/' + encounter.date}>Leer el encuentro completo →</Link>
          </article>}
          <ShareCalendar />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
