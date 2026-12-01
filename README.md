# Calendario de Adviento 2026

Una experiencia de oración diaria, canciones y pequeños gestos desde el 29 de noviembre hasta Navidad. Construida con Next.js, React y TypeScript, sin cuentas ni base de datos.

## Desarrollo

Se necesita Node.js 24. En la raíz del proyecto:

```bash
npm install
npm run dev
```

Visita `http://localhost:3000`. Antes de desplegar, ejecuta `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` y `npm run test:e2e` (requiere Chromium de Playwright: `npx playwright install chromium`).

## Contenido y estructura

Los encuentros se mantienen en `data/advent-2026.ts`, siguiendo el tipo de `types/advent.ts`. Comprueba cada fecha, referencia, autor y enlace antes de modificarla. Las páginas están en `app/`, los componentes en `components/` y la lógica de fechas y almacenamiento en `lib/`. Las decisiones y pruebas están en `docs/`.

El servidor valida las fechas en `Europe/Madrid`. Para probar una fecha en desarrollo, inicia el servidor con `ALLOW_DATE_SIMULATION=1` y `SIMULATED_NOW` con una fecha ISO y zona horaria, por ejemplo `2026-12-24T17:00:00Z`. La simulación se ignora en producción.

## Despliegue y permisos

El repositorio puede importarse en Vercel como proyecto Next.js. No se precisan variables de entorno en producción. La autorización para reutilizar públicamente textos e ilustraciones de los materiales facilitados sigue pendiente de confirmación. Consulta `docs/CONTENT.md` y `docs/DEPLOYMENT.md` antes de publicar. El progreso se guarda en el navegador y YouTube se carga solo a petición del usuario.
