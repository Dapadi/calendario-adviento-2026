'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Share2, X } from 'lucide-react';

interface InstallEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// Keep the browser's one-use invitation across client-side route changes.
let invitation: InstallEvent | null = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    invitation = event as InstallEvent;
  });
}

export function InstallApp() {
  const help = useRef<HTMLDialogElement>(null);
  const [installed, setInstalled] = useState(false);
  const [instructions, setInstructions] = useState<string[]>([]);

  useEffect(() => {
    const mode = window.matchMedia('(display-mode: standalone)');
    const sync = () => setInstalled(mode.matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    const finish = () => { invitation = null; setInstalled(true); help.current?.close(); };
    queueMicrotask(sync);
    mode.addEventListener('change', sync);
    window.addEventListener('appinstalled', finish);
    return () => {
      mode.removeEventListener('change', sync);
      window.removeEventListener('appinstalled', finish);
    };
  }, []);

  async function install() {
    if (invitation) {
      const event = invitation;
      invitation = null;
      try {
        await event.prompt();
        await event.userChoice;
        return;
      } catch { /* The browser may have withdrawn its invitation. */ }
    }
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setInstructions(ios
      ? ['Abre esta página en Safari y toca Compartir.', 'Elige «Añadir a pantalla de inicio» y confirma con «Añadir».']
      : /Android/.test(navigator.userAgent)
        ? ['Abre el calendario en Chrome y toca el menú ⋮.', 'Elige «Instalar aplicación» o «Añadir a pantalla de inicio» y confirma.']
        : ['Abre esta página en Chrome o Edge.', 'Usa el icono de instalación de la barra de direcciones o busca «Instalar» en el menú del navegador.']);
    help.current?.showModal();
  }

  if (installed) return null;
  return <>
    <button className="install-trigger" onClick={install}><Download size={16} aria-hidden/> Instalar app</button>
    <dialog ref={help} className="install-sheet" aria-labelledby="install-title">
      <button className="install-close" onClick={() => help.current?.close()} aria-label="Cerrar instrucciones"><X size={20}/></button>
      <img className="install-icon" src="/icons/advent-mark.svg" width="68" height="68" alt=""/>
      <h2 id="install-title">Lleva el calendario contigo</h2>
      <p>Ábrelo desde tu pantalla de inicio y vuelve a los encuentros que ya has guardado, incluso sin conexión.</p>
      <ol>{instructions.map(step => <li key={step}>{step}</li>)}</ol>
      <button className="install-done" onClick={() => help.current?.close()}><Share2 size={15} aria-hidden/> Entendido</button>
    </dialog>
  </>;
}
