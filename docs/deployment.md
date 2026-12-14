# Guía de Despliegue y Operación

## 1. Variables de Entorno Requeridas

| Variable | Obligatoria | Descripción |
| :--- | :--- | :--- |
| `DATABASE_URL` | Sí | Cadena de conexión PostgreSQL (`postgresql://...`) |
| `NEXT_PUBLIC_SITE_URL` | Sí (Prod) | URL pública canónica (ej. `https://scraphunter.com`) |
| `RESEND_API_KEY` | Opcional | Clave API de Resend para notificaciones por correo |
| `LEADS_NOTIFICATION_EMAIL` | Opcional | Destinatario comercial (default `scraphunterve@gmail.com`) |
| `RESEND_FROM_EMAIL` | Opcional | Remitente verificado en Resend |

## 2. Despliegue Recomendado (Vercel + PostgreSQL Gestionado)
1. Provisionar PostgreSQL gestionado (Neon, Supabase o Vercel Postgres).
2. Configurar variables de entorno en el proyecto de Vercel (`DATABASE_URL`, `NEXT_PUBLIC_SITE_URL` y opcionalmente `RESEND_API_KEY`).
3. Ejecutar migraciones versionadas en producción (una vez o en el primer deploy):
   ```bash
   pnpm db:migrate:deploy
   ```
4. En cada build de Vercel, `postinstall` y `build` ejecutan automáticamente `prisma generate && next build`.
5. Verificar cabeceras de seguridad (`next.config.ts`), certificado HTTPS automático, `sitemap.xml` y envío de prueba del formulario de contacto.

## 3. Respaldo y Mantenimiento
- Habilitar respaldos diarios automáticos en el proveedor de PostgreSQL.
- Nunca modificar el esquema en producción de forma manual; generar siempre migraciones con `prisma migrate dev` en desarrollo y aplicar con `prisma migrate deploy`.
