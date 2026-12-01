# Arquitectura y diseño técnico

## Estado observado

El código disponible utiliza Vite, HTML, JavaScript y CSS en `src/`; no dispone de App Router ni de servidor propio. `src/js/data.js` contiene datos enviados al navegador, `src/js/storage.js` guarda días abiertos en almacenamiento local y `src/js/app.js` representa el calendario. El reloj utilizado es el del dispositivo. Esta arquitectura no satisface el bloqueo validado en servidor ni evita enviar contenido futuro.

## Arquitectura objetivo

Con Next.js App Router, las rutas acordadas son `/` (portada), `/calendario` (puertas), `/dia/[fecha]` (encuentro), `/navidad` y `/api/fecha` (hora validada). Las fechas y el contenido diario deben resolverse en servidor por `Europe/Madrid`; un acceso directo futuro no debe incluir su contenido en HTML, RSC ni bundles. Evitar cachés compartidas que mantengan respuestas de una fecha anterior. El cliente debe actualizar el estado al cambiar el día y usar la última fecha validada al estar desconectado.

Separar datos tipados, cálculo temporal, presentación y persistencia. Distinguir las 26 jornadas y la Navidad en el progreso. La celebración de Nochebuena se habilita desde las 18:00 del 24 de diciembre, hora de Madrid. El service worker solo debe ofrecer contenido anteriormente desbloqueado y almacenado; probar su política con un build de producción.

El contenido del PDF y cartel requiere cotejo y autorización: consultar `CONTENT.md` y `PRD.md`. No tratar este documento de arquitectura objetivo como evidencia de que esas funciones ya existen.
