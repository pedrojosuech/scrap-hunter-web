# Scrap Hunter Falcón 2019 C.A. — Web Corporativa

Sitio web corporativo oficial de **SCRAP HUNTER FALCÓN 2019 C.A.** (`RIF: J-41260666-2`), construido bajo arquitectura de **Monolito Modular** con Next.js (App Router), TypeScript estricto, Tailwind CSS, Prisma ORM y PostgreSQL.

## Stack Principal
- **Frontend / App Router:** Next.js 15, React 19, TypeScript (`strict: true`), Tailwind CSS v4, Radix UI, Lucide Icons
- **Formularios y Validación:** React Hook Form + Zod
- **Persistencia:** PostgreSQL + Prisma ORM (migraciones versionadas)
- **Notificaciones:** Resend (opcional por variables de entorno)
- **Pruebas:** Vitest, Testing Library y Playwright

## Puesta en Marcha Local

1. **Instalar dependencias:**
   ```powershell
   pnpm install
   ```
2. **Configurar variables de entorno:**
   Copia `.env.example` a `.env` y define tu `DATABASE_URL` de PostgreSQL.
3. **Generar cliente Prisma y ejecutar migraciones:**
   ```powershell
   pnpm db:generate
   pnpm db:migrate
   ```
4. **Iniciar servidor de desarrollo:**
   ```powershell
   pnpm dev
   ```

## Scripts Disponibles
- `pnpm dev`: inicia Next.js en desarrollo.
- `pnpm typecheck`: verificación estricta de TypeScript.
- `pnpm lint`: análisis estático con ESLint.
- `pnpm test`: pruebas unitarias e integración con Vitest.
- `pnpm test:e2e`: pruebas E2E con Playwright.
- `pnpm build`: compilación de producción.

## Documentación Técnica
Consulta la carpeta [`docs/`](./docs/), [`AGENTS.md`](./AGENTS.md) y [`DESIGN.md`](./DESIGN.md).
