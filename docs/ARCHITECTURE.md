# Arquitectura del proyecto

- `src/index.html`: punto de entrada y metadatos SEO.
- `src/js/data.js`: contenido editorial, fechas y enlaces musicales.
- `src/js/storage.js`: persistencia local aislada de la interfaz.
- `src/js/app.js`: composición de la interfaz y eventos.
- `src/styles.css`: sistema visual, responsive y animaciones.
- `vite.config.js`: configuración de desarrollo y build.
- `dist/`: salida generada; no se versiona.

La aplicación es estática y no necesita backend: reduce mantenimiento y permite desplegarla fácilmente en Vercel. La separación de datos, persistencia y UI permite editar el contenido sin tocar el renderizado.

## Flujo de desarrollo

```text
npm install
npm run dev
npm run check
npm run build
```
