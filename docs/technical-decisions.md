# Decisiones Técnicas (ADR Resumido)

## ADR-001: Monolito Modular en Next.js App Router
- **Decisión:** Un único proyecto Next.js con Route Groups `(public)` y futuro `(dashboard)`, y módulos de dominio bajo `src/modules/`.
- **Motivo:** Evita la complejidad operativa de microservicios o repositorios separados mientras garantiza desacoplamiento entre UI, casos de uso y Prisma.

## ADR-002: PostgreSQL Local + Prisma ORM
- **Decisión:** PostgreSQL como base de datos relacional y Prisma con migraciones versionadas.
- **Motivo:** Integridad referencial, tipado fuerte end-to-end y evolución limpia del esquema en futuras versiones.

## ADR-003: Server Actions para Envío de Leads
- **Decisión:** Utilizar una Server Action tipada en `src/modules/leads/presentation/actions/` respaldada por `CreateLeadUseCase`, validación Zod y rate limiting.
- **Motivo:** Menor superficie de API pública, integración nativa con React/Next.js y validación segura en servidor.

## ADR-004: Notificador Desacoplado (Resend opcional en v1)
- **Decisión:** Definir el puerto `LeadNotifier` en dominio e implementar `ResendLeadNotifier` con degradación segura (log estructurado/no-op controlado) si `RESEND_API_KEY` no está configurada.
- **Motivo:** Permite desarrollar, probar y desplegar la captura en BD sin bloquearse por credenciales externas, manteniendo notificación inmediata al activar la variable de entorno.

## ADR-005: Exclusión de Videos Pesados y Optimización de Multimedia
- **Decisión:** Excluir los archivos `.mp4` (16–314 MB) del sitio público v1 y usar fotografías optimizadas (WebP/AVIF) + recursos visuales generados/curados.
- **Motivo:** Proteger métricas Core Web Vitals (LCP $\le 2.5\text{ s}$) y límites de repositorio/despliegue.

## ADR-006: Uso Correcto de Logotipo e Isotipo
- **Decisión:** Usar la variante `LOGO_SHCA_FONDO_BLANCO` (silueta circular blanca con contorno exterior transparente) en navbar/footer oscuros, y `ISOTIPO_SHCA_SIN_FONDO` como favicon.
- **Motivo:** Asegurar contraste y legibilidad de la marca sobre fondos azul marino `#0B2545`.

## ADR-007: Fuentes Tipográficas Autoalojadas (`next/font/local`)
- **Decisión:** Alojar las fuentes variables oficiales `Outfit` y `Plus Jakarta Sans` en `public/fonts/` y cargarlas mediante `next/font/local`.
- **Motivo:** Elimina la dependencia de red hacia `fonts.googleapis.com` durante la compilación en Vercel/CI y evita el error conocido del loader de `next/font/google` (`loader.js:122`) en Next.js 15.5.x.
