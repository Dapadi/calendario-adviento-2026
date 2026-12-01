# Pruebas de la aplicación Next

Con Node 24: `node --import ./tests/register-types.mjs --test tests/unit.test.mjs`. El registro resuelve el import relativo sin extensión de `lib/storage.ts`; Node elimina los tipos sin compilar el proyecto ni usar Vitest.

Navegador: `npx playwright install chromium` si falta el navegador y después `npx playwright test`. La configuración inicia Next en el puerto 3100, con simulación desactivada, y ejecuta Chromium en escritorio y móvil. No reutiliza un servidor existente. Las pruebas usan la fecha real devuelta por el servidor; las condiciones que no se dan ese día se omiten explícitamente.

La simulación `now` solo afecta a `/api/fecha` cuando se habilita expresamente en desarrollo: no cambia el reloj de las páginas renderizadas en el servidor. Cambiar el reloj del navegador tampoco cambia el servidor. Por ello las pruebas E2E no simulan medianoches, Navidad ni Nochebuena; esos límites se cubren en las unitarias. Para comprobarlos de extremo a extremo se necesita un reloj de servidor controlable en un entorno de pruebas aislado. Esta suite no certifica los paquetes descargados, el funcionamiento sin conexión, Lighthouse ni la accesibilidad completa; véase la matriz de `docs/TESTING.md`.

Si ya hay un servidor de este proyecto en ejecución, se puede usar explícitamente con PowerShell: `='http://localhost:3000'; npx playwright test`. El servidor debe tener desactivada la simulación y estar disponible durante toda la ejecución.
