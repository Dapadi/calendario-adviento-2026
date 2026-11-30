# Calendario de Adviento 2026

Sitio estático responsive para acompañar el Adviento con una propuesta diaria, una oración y una canción.

## Estructura

El código fuente vive en `src/`, con datos, persistencia local, interfaz y estilos separados. Las decisiones técnicas están documentadas en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Desarrollo y producción

```bash
npm install
npm run dev
npm run check
npm run build
```

Vercel detectará Vite automáticamente y usará `dist` como directorio de salida.
