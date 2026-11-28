# Mi Tracker

App para llevar tu plan físico: entrenos, sueño, agua, pasos, medidas, calorías y un cuerpo holográfico que muestra qué músculos trabajaste.

## Cómo empezar
1. Abre el link en Safari (iPhone) o Chrome (Android).
2. Contesta las 6 preguntas de bienvenida: nombre, medidas, meta, entreno, pasos y duración del plan.
3. La app arma tus calorías, macros, semana de entreno y metas diarias.
4. Agrégala a tu pantalla de inicio:
   - iPhone: botón **Compartir → Agregar a inicio**.
   - Android: menú **⋮ → Instalar app**.

Así abre como app, a pantalla completa, y funciona sin internet.

## Tus datos
- Todo se guarda en tu teléfono. Nadie más los ve.
- Haz un respaldo de vez en cuando: ⚙️ → Tus datos → Respaldo JSON.
- Para cambiar tu meta: ⚙️ → 🎯 Mi meta.

## Para quien la publica (GitHub Pages)
- Archivos: `index.html`, `sw.js`, `manifest.json`, íconos y `vendor/three.min.js`.
- Cada vez que cambies `index.html`, sube el número de versión en `sw.js` (`mi-tracker-v1` → `v2`) para que los teléfonos descarguen la nueva.
- `google-apps-script.gs` es opcional: copia automática a Google Sheets.
