# ⚽ QUINIEGOOOL — Página Web + Resultados en Vivo

Aplicación web sencilla, clara y sin costo de hospedaje pensada para clientes en celular (incluyendo adultos mayores), con envío directo al WhatsApp de Nolo (**413 118 2468**), escudos de equipos, tablero **En Vivo** sin contraseñas y panel privado para Nolo.

---

## Paso 1: Publicar gratis en GitHub Pages (`alfatitan-lab/Quiniegoool`)

1. Abre tu repositorio **`https://github.com/alfatitan-lab/Quiniegoool`**.
2. Sube los archivos: `index.html`, `styles.css`, `config.js`, `crests.js`, `app.js` (y opcionalmente `README.md` y `google-apps-script.gs`).
   - Puedes subirlos directo en GitHub con **Add file → Upload files** → **Commit changes**.
3. Ve a **Settings → Pages**:
   - En **Source** elige **Deploy from a branch**.
   - En **Branch** elige **`main`** y carpeta **`/ (root)`** → **Save**.
4. En 1–2 minutos quedará publicada en:
   `https://alfatitan-lab.github.io/Quiniegoool/`

---

## Paso 2: Activar guardado automático + En Vivo gratis con Google Sheets (2 minutos)

1. Crea una hoja nueva en [sheets.new](https://sheets.new) y nómbrala **Quiniegoool**.
2. En el menú superior ve a **Extensiones → Apps Script**.
3. Borra el código de ejemplo, pega todo el contenido de `google-apps-script.gs` y guarda (`Ctrl+S`).
4. Haz clic en el botón azul **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Autoriza los permisos (si Google dice "App no verificada", toca *Configuración avanzada → Ir a Proyecto*) y copia la **URL de la aplicación web** (termina en `/exec`).
6. Abre `config.js` en tu repositorio de GitHub, pega esa URL en `apiUrl: "https://script.google.com/macros/s/.../exec"` y guarda los cambios.

¡Listo! A partir de ese momento:
- Cada vez que un cliente toque **Enviar quiniela por WhatsApp**, su jugada se guarda sola en tu Google Sheet **y** se abre WhatsApp con Nolo (`413 118 2468`).
- Todos los clientes pueden abrir la pestaña **🔴 En Vivo** para buscar su apodo y ver sus aciertos y la tabla de posiciones en tiempo real.

---

## Paso 3: Cómo la usa Nolo cada semana

1. Entra a `https://alfatitan-lab.github.io/Quiniegoool/#nolo` (o toca el enlace discreto **Acceso Nolo** hasta abajo).
2. Ingresa el PIN (por defecto **`2026`**, editable en `config.js` y `google-apps-script.gs`).
3. Desde ahí puede:
   - **Marcar resultados oficiales (`L / E / V`)** conforme terminen los partidos y darle **Guardar resultados en vivo**.
   - **Confirmar boletos pagados** con un toque.
   - **Cambiar los partidos, fechas, premios y datos bancarios** cada semana sin tocar código.
   - **Descargar respaldo en Excel (`.csv`)** en cualquier momento con un clic.
