# Diseño de Base de Datos — PostgreSQL + Prisma

## 1. Principios
- Motor relacional: **PostgreSQL**.
- ORM y migraciones versionadas: **Prisma ORM** (`prisma/schema.prisma` + `prisma/migrations/`).
- En v1 se modela únicamente la entidad requerida (`leads`), evitando tablas especulativas para módulos futuros inexistentes.

## 2. Modelo `Lead` (v1)

| Columna | Tipo PostgreSQL / Prisma | Restricciones | Propósito |
| :--- | :--- | :--- | :--- |
| `id` | `String` (`@id @default(cuid())`) | PK | Identificador único interno |
| `full_name` | `VARCHAR(120)` | `NOT NULL` | Nombre completo del solicitante |
| `email` | `VARCHAR(160)` | `NOT NULL` | Correo de contacto |
| `phone` | `VARCHAR(40)` | `NOT NULL` | Teléfono / WhatsApp |
| `company` | `VARCHAR(120)` | `NULL` | Empresa u organización (opcional) |
| `service_type` | `VARCHAR(60)` | `NOT NULL` | Tipo de solicitud (`venta_material`, `compra_exportacion`, `alianza_comercial`, `consulta_general`) |
| `message` | `TEXT` | `NOT NULL` | Detalle de la solicitud o lote |
| `source` | `VARCHAR(60)` | `NOT NULL`, default `'landing_contact_form'` | Origen de captación |
| `status` | `LeadStatus` enum | `NOT NULL`, default `NEW` | Estado inicial del lead |
| `created_at` | `TIMESTAMP(3)` | `NOT NULL`, default `now()` | Fecha de creación |
| `updated_at` | `TIMESTAMP(3)` | `NOT NULL`, `@updatedAt` | Última actualización |

## 3. Enum `LeadStatus`
- **v1:** `NEW` (único estado operativo requerido en el lanzamiento inicial).
- **Evolución v2 (mediante nueva migración Prisma):** `CONTACTED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`.

## 4. Índices
- `@@index([status, created_at(sort: Desc)])`: optimiza la futura bandeja de entrada ordenada por fecha y estado.
- `@@index([email])`: facilita búsquedas por remitente o control futuro de recurrencia.
- `@@map("leads")`: convención snake_case estable en PostgreSQL.
