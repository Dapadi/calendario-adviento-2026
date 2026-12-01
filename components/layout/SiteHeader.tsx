import Link from 'next/link';
import {InstallApp} from './InstallApp';
import './navigation.css';

export function SiteHeader(){
  return <header className="site-header app-masthead">
    <Link href="/" className="brand"><img src="/icons/advent-mark.svg" width="36" height="36" alt=""/>Calendario de Adviento</Link>
    <nav aria-label="Navegación principal"><Link href="/calendario">Calendario</Link><InstallApp/></nav>
  </header>;
}
