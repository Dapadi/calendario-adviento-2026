import { Hero } from '@/components/advent/Hero';
import { ShareCalendar } from '@/components/advent/ShareCalendar';
import { ServiceWorker } from '@/components/layout/ServiceWorker';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { getMadridDateTime, serverNow } from '@/lib/dates';
import '@/components/advent/hero.css';

export const dynamic = 'force-dynamic';

export default function Home() {
  const { date } = getMadridDateTime(serverNow());
  return (
    <div className="pilgrim-home">
      <ServiceWorker />
      <a className="skip-link" href="#portada">Ir al contenido</a>
      <SiteHeader />
      <main id="portada">
        <Hero initialDate={date} />
        <section className="pilgrim-invitation" aria-labelledby="invitation-title">
          <h2 id="invitation-title">Cada día, una puerta.<br /><em>Cada puerta, un encuentro con Jesús.</em></h2>
          <ShareCalendar />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
