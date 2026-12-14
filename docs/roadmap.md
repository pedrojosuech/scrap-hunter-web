# Hoja de Ruta (Roadmap)

## 1. Alcance Actual — Versión 1.0 (En progreso)
- [x] Fase 1 — Descubrimiento e inventario de activos del cliente.
- [x] Fase 2 — Definición de arquitectura, modelo de datos y documentación base.
- [x] Fase 3 — Diseño en Google Stitch (`DESIGN.md` + generación de activos gráficos faltantes).
- [x] Fase 4 — Fundación técnica (Git, Next.js, Tailwind, Prisma + PostgreSQL, Vitest + Playwright).
- [x] Fase 5 — Implementación de landing page pública, `/privacidad`, módulo `leads`, WhatsApp y SEO.
- [x] Fase 6 — QA completo (unit, integration, E2E, accesibilidad, performance y build de producción).
- [x] Fase 7 — Preparación de despliegue (CI/CD en GitHub, variables de entorno y guía operativa).

## 2. Mejoras Aprobadas / Pendientes de Insumos del Cliente
- Incorporar URLs reales de **Instagram** y **Facebook** en la configuración de `site.ts` cuando el cliente las proporcione (actualmente los íconos quedan preparados sin URLs inventadas).
- Activar `RESEND_API_KEY` y dominio verificado de correo para notificaciones automáticas de leads en producción.

## 3. Funcionalidad Potencial Futura (v2+ — No implementada)
- Panel administrativo privado bajo `src/app/(dashboard)/`.
- Autenticación y autorización en servidor (roles `ADMIN`, `OPERATOR`).
- Gestión de ciclo de vida de solicitudes (`CONTACTED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`).
- Directorio de clientes/proveedores, registro de actividad, auditoría y estadísticas de exportación.
