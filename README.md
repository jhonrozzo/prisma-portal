# Prisma Consulting — Frontend React + Headless WordPress

Portal corporativo de **Prisma Consulting** construido en **React 18 + Vite 8** e integrado con **WordPress** como CMS autoadministrable vía **ACF + REST API**.

> **Producción:** [prismalatam.com.co](https://prismalatam.com.co)  
> **Stack:** React 18 · Vite 8 · IIFE Bundle · WordPress Headless · ACF Pro

---

## Arquitectura

```
WordPress (Backend CMS)                  React (Frontend IIFE)
──────────────────────────────────       ──────────────────────────────────
Páginas → Inicio → Campos ACF            useWordPressData() hook
↓                                        ↓
/wp-json/wp/v2/pages?slug=inicio  →→→   Fetch con timeout 3s + fallback
↓                                        ↓
get_template_directory_uri()             createRoot(#root).render(<App/>)
↓                                        ↓
index.php → <script src="bundle.js">     DOMContentLoaded guard
```

### Flujo de datos
1. `index.php` del tema WordPress inyecta `prisma-bundle.js` (IIFE)
2. React monta en `<div id="root">`
3. `useWordPressData('inicio')` consulta la REST API de WordPress
4. Si la API no responde en 3s → carga `defaultContent.json` como fallback

---

## Estructura del Proyecto

```
live/
├── src/
│   ├── components/
│   │   ├── Layout/        # Header, Footer
│   │   ├── Sections/      # Hero, Problem, Services, Cases, Solution, Team, Contact
│   │   └── UI/            # Preloader
│   ├── config/
│   │   ├── brandConfig.js       # WhatsApp, redes sociales, email
│   │   └── defaultContent.json  # Contenido fallback (WordPress offline)
│   ├── hooks/
│   │   └── useWordPressData.js  # Hook REST API con timeout + fallback
│   ├── App.jsx            # Orquestador principal
│   ├── index.css          # Design System completo
│   └── main.jsx           # Entrypoint con DOMContentLoaded guard
├── theme-templates/       # Templates PHP del tema WordPress
│   ├── index.php
│   └── functions.php
├── build-theme.ps1        # Script automatizado de empaquetado
├── vite.config.js         # Build IIFE + base path del tema
└── .env.example
```

---

## Variables de Entorno

Copia `.env.example` → `.env`:

| Variable | Descripción | Ejemplo |
|---|---|---|
| `VITE_WORDPRESS_API_URL` | URL base de WordPress (local/staging/prod) | `https://prismalatam.com.co` |

---

## Setup y Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo local (requiere WordPress corriendo)
npm run dev
# → http://localhost:5173

# Compilar para producción
npm run build
```

---

## Deployment en WordPress

El proyecto usa un **script de empaquetado automatizado** que genera el ZIP del tema listo para subir a WordPress.

### Generar nueva versión

Desde la carpeta **raíz del proyecto** (`d:\Axdigital\Proyectos\Prisma\`):

```powershell
.\build-theme.ps1 -Version 17
# Genera: prisma-theme-v17.zip
```

El script hace automáticamente:
1. Actualiza `vite.config.js` con la nueva ruta del tema
2. Compila el bundle React
3. Arma la estructura del tema WordPress
4. Crea el ZIP con rutas Linux-compatibles (`/` en vez de `\`)

### Subir a WordPress
1. **WordPress Admin → Apariencia → Temas → Añadir nuevo → Subir tema**
2. Seleccionar `prisma-theme-vXX.zip`
3. **Instalar → Activar** (siempre como tema NUEVO, no actualizar)
4. **Purgar caché** (LiteSpeed / WP Rocket)

> ⚠️ **Importante:** Siempre instalar como tema nuevo, nunca "actualizar" el activo.  
> Hostinger no permite sobrescribir temas en uso por permisos de filesystem.

---

## Actualizar solo textos (sin rebuild)

El contenido del sitio se gestiona desde **WordPress Admin → Páginas → Inicio → Campos ACF**:

| Sección | Campos |
|---|---|
| Hero | eyebrow, title, description, CTA, GTM tags |
| Impacto | métricas, lista de resultados |
| Servicios | 6 tarjetas con título y descripción |
| Casos | métricas de éxito (+18%, +7pts, -25%) |
| Metodología | 4 fases con título y descripción |
| Equipo | 3 perfiles con bio y puntos clave |
| CTA Final | title, subtitle, botón |

> Guardar en WordPress → Purgar caché → El sitio actualiza automáticamente.  
> **No se requiere rebuild ni nuevo ZIP.**

---

## Notas de Arquitectura

| Decisión | Razón |
|---|---|
| **IIFE en vez de ES Module** | LiteSpeed Cache elimina `type="module"` de los scripts |
| **Sin `file_exists()` en index.php** | Permite ver 404 en Network tab si el bundle no llegó al servidor |
| **ZIP con rutas `/` (Linux)** | `Compress-Archive` de PowerShell genera `\` que Linux no interpreta como separadores |
| **Slug de versión diferente en cada deploy** | Hostinger bloquea la sobrescritura de temas activos |
| **`.js-reveal-ready` en `<html>`** | Reveal animations seguras: contenido visible sin JS, animado con JS |

---

## Docker (Desarrollo)

```bash
docker-compose up --build -d
# → http://localhost:3000
```
