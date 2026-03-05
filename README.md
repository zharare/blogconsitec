# Familia Consitec

Aplicación web privada para compartir recuerdos familiares, con blog de fotos, comentarios, reacciones, gestión de integrantes y recordatorios de cumpleaños.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- PostgreSQL (Neon) + Server Actions
- UploadThing para almacenar imágenes
- React Server Components

## Estructura
- `app/blog` feed cronológico con paginación (20 por página)
- `app/cumples` cumpleaños próximos + recordatorio diario
- `app/integrantes` CRUD de miembros
- `components/*` UI reutilizable
- `lib/actions.ts` server actions
- `lib/queries.ts` capa de consultas
- `lib/schema.sql` schema SQL

## SQL Schema
El schema completo está en `lib/schema.sql` con tablas:
- `members`
- `photos`
- `comments`
- `reactions`

Relaciones:
- `photos.uploaded_by -> members.id`
- `comments.photo_id -> photos.id`
- `reactions.photo_id -> photos.id`

## Setup local
1. `npm install`
2. Copiar `.env.example` a `.env.local` y configurar:
   - `DATABASE_URL` (Neon)
   - `UPLOADTHING_TOKEN`
   - `UPLOADTHING_SECRET`
3. Ejecutar migración y seed:
   - `psql "$DATABASE_URL" -f lib/schema.sql`
   - `npm run db:seed`
4. Iniciar:
   - `npm run dev`

## Neon
1. Crear proyecto en Neon.
2. Copiar connection string en `DATABASE_URL`.
3. Ejecutar schema y seed.

## Deploy en Vercel
1. Subir repo a GitHub.
2. Importar proyecto en Vercel.
3. Configurar variables de entorno:
   - `DATABASE_URL`
   - `UPLOADTHING_SECRET`
   - `UPLOADTHING_TOKEN`
4. Deploy.

## Notas de optimización
- Compresión de imágenes en cliente antes de upload (`lib/image.ts`).
- Lazy loading y optimización de imágenes con `next/image`.
- Tarjetas con hover y transiciones suaves.
- Modo oscuro persistido en localStorage.
