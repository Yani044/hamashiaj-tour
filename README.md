# Hamashiaj Tour

Plataforma web para la agencia de turismo Hamashiaj Tour: catálogo, buscador y consultas por WhatsApp para 4 tipos de producto (alojamientos, excursiones, viajes grupales y paquetes turísticos), con un panel de administración completo. No incluye pagos online en esta versión — la reserva se cierra por WhatsApp.

## Estado del proyecto

Este repositorio es un **primer entregable en desarrollo**, pensado para que la agencia lo revise y decida cómo continuar. No está desplegado en producción todavía. Antes de un lanzamiento real faltan al menos:

- Credenciales reales (JWT secrets, Cloudinary, número de WhatsApp) — hoy están en placeholder.
- Cargar el catálogo real de la agencia (hoy solo hay datos de demostración).
- Elegir un hosting y desplegar (no hay Dockerfile de producción todavía).
- Páginas de Términos y Condiciones / Política de Privacidad.

## Stack técnico

- **Frontend** (`apps/web`): Next.js 14 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui.
- **Backend** (`apps/api`): Node.js, Express, TypeScript, Prisma ORM.
- **Base de datos**: PostgreSQL.
- **Imágenes**: Cloudinary (subida firmada desde el backend).
- **Autenticación**: JWT (access + refresh token) para el panel de administración.
- **Monorepo**: pnpm workspaces + Turborepo.

## Estructura

```
apps/
  web/    → sitio público + panel admin (Next.js)
  api/    → API REST (Express + Prisma)
packages/
  shared-types/ → tipos y validaciones (Zod) compartidos entre web y api
  config/       → configuración base de TypeScript/ESLint compartida
```

## Cómo correrlo en local

Requisitos: Node 20+, pnpm, Docker.

```bash
# 1. Instalar dependencias
pnpm install

# 2. Copiar las variables de entorno de ejemplo y completarlas
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 3. Levantar Postgres
docker compose up -d

# 4. Migrar y cargar datos de demostración
pnpm db:migrate
pnpm db:seed

# 5. Levantar todo (web en :3000, api en :4000)
pnpm dev
```

Login de admin de demo (creado por el seed): `admin@hamashiajtour.com` / `Admin123!`

## Scripts principales

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Levanta web + api en modo desarrollo |
| `pnpm build` | Build de producción de ambas apps |
| `pnpm typecheck` | Chequeo de tipos en todo el monorepo |
| `pnpm lint` | Lint en todo el monorepo |
| `pnpm test` | Tests (backend) |
| `pnpm db:migrate` | Corre las migraciones de Prisma |
| `pnpm db:seed` | Carga datos de demostración |
| `pnpm db:studio` | Abre Prisma Studio para inspeccionar la base |
