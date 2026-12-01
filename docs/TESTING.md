# Pruebas y estado de verificación

La instantánea revisada es una aplicación Vite en `src/`, no la aplicación Next.js exigida. Las pruebas `node --test tests/baseline-check.mjs` comprueban el contrato de fechas y canciones del encargo y la persistencia existente. Son pruebas de regresión para esta implementación: las dos primeras deben fallar hasta corregir el inicio del calendario y la correspondencia por fecha. No sustituyen a las pruebas del producto completo. Al migrar a Next.js, adapte sus imports y mantenga las mismas expectativas.

Para reproducir las pruebas de la versión Vite anterior: `node --test tests/baseline-check.mjs`. Resultado observado: dos pruebas superadas y dos fallidas. La comprobación y compilación de la nueva configuración no pudieron ejecutarse: faltaba el script antiguo `check` y Next.js todavía no estaba instalado. Durante la revisión comenzó una migración concurrente a Next.js y cambió package.json: el workflow apunta a los nuevos scripts de tipos, lint, Vitest, compilación y Playwright, que todavía deben integrarse y verificarse con sus dependencias y configuración correspondientes.

## Matriz de aceptación pendiente

- Hora de servidor en `Europe/Madrid`: antes y después de medianoche el 29/11, cambio 30/11 a 01/12, día actual, días anteriores y fecha futura. Comprobar respuesta directa y que HTML, datos y paquetes descargados no revelan contenido futuro.
- Simulación de fecha solo en desarrollo y pruebas: controlar el reloj del servidor; demostrar que el mecanismo no está disponible en producción. Comprobar 24/12 antes y después de las 18:00 y 25/12.
- Playwright en navegador de escritorio y móvil: completar un día, recargar y comprobar persistencia; cuatro velas por fecha independientemente del progreso; canción activada por el usuario y enlace alternativo; Navidad; navegación mediante teclado, foco, ausencia de errores de consola y movimiento reducido.
- Sin conexión: visitar previamente un día desbloqueado, desconectar el contexto, reabrirlo y comprobar que no se desbloquea ningún día posterior a la última fecha validada. Verificar instalación PWA y conexión necesaria para YouTube.
- Auditoría real Lighthouse en compilación de producción: rendimiento >90, accesibilidad, buenas prácticas y SEO >95. Registrar dispositivo, condiciones, fecha y puntuaciones medidas; todavía no hay mediciones.
- Revisar lectores de pantalla, contraste, transiciones, desbordamiento horizontal, enlaces originales y autorización de materiales antes de publicar.

No se ha ejecutado Playwright ni se han medido los objetivos Lighthouse en esta instantánea.



