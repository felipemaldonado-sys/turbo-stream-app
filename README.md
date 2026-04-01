# Visor de cámaras IP (MVP)

Aplicación **Next.js** con dos áreas separadas:

- **Visor público** (`/viewer`, alias `/live`): solo muestra cámaras **activas**; el usuario elige qué ver. No muestra URLs ni credenciales en la interfaz.
- **Administración** (`/admin`, alias `/configure`): CRUD de cámaras (URL de fuente, tipo, orden, activar/desactivar). **Preparado para añadir autenticación** (middleware comentado).

## Requisitos

- Node.js 20+
- npm

## Ejecutar en local

```bash
cd "turbo stream"
npm install
npm run dev
```

- Inicio: [http://localhost:3000](http://localhost:3000) → enlace al visor.
- Visor: [http://localhost:3000/viewer](http://localhost:3000/viewer) — layout tipo **Rappi Turbo Live** (como `index.html`): cabecera con logo, pill “En vivo”, hero, tarjeta de estado con barra de progreso, marco de vídeo y carrusel de cámaras.
- Admin: [http://localhost:3000/admin](http://localhost:3000/admin) (no enlazado desde el visor).

## Variables de entorno

No son obligatorias para el MVP. Opcionalmente puedes crear `.env.local` para futuras integraciones (BD, auth, etc.).

## API (REST)

| Método | Ruta | Uso |
|--------|------|-----|
| GET | `/api/cameras` | Lista completa (admin) — incluye `sourceUrl` |
| POST | `/api/cameras` | Crear cámara |
| GET | `/api/cameras/:id` | Detalle (admin) |
| PUT | `/api/cameras/:id` | Actualizar |
| DELETE | `/api/cameras/:id` | Eliminar |
| GET | `/api/public/cameras` | Lista **solo activas** — **sin** `sourceUrl` |
| GET | `/api/public/cameras/:id/playback` | URL y tipo para el reproductor (necesario para reproducir; en producción, preferir URLs firmadas o proxy) |

## Almacenamiento

- Archivo JSON: `data/cameras.json` (se crea al arrancar).
- Si **no existe** el fichero, se generan **datos de ejemplo** (un HLS de demostración).

## Formatos de vídeo

- **HLS / unknown**: reproducible con **hls.js** (o Safari nativo).
- **MJPEG**: `<img>` (puede fallar por CORS).
- **iframe**: embed de visores del fabricante.
- **RTSP**: el navegador **no** reproduce RTSP; hay que convertir a HLS/WebRTC en servidor (MediaMTX, ffmpeg, etc.).

## Migración futura

- Sustituir el store JSON por PostgreSQL / MongoDB.
- Proteger `/admin` con autenticación (ver `src/middleware.ts`).
- Proxy de streams para no exponer IPs internas a la red del cliente.

## Archivos legacy

Si existen `index.html`, `script.js`, `styles.css` en la raíz, son anteriores a Next.js y no se usan.
