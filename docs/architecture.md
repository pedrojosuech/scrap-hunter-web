# Arquitectura del Sistema — Monolito Modular

## 1. Visión General
La aplicación sigue el patrón **Monolito Modular** sobre **Next.js App Router** y **TypeScript estricto**. Tanto el sitio público actual como un futuro panel administrativo comparten la misma base de código y base de datos, manteniendo límites estrictos entre capas y módulos.

## 2. Separación de Capas
```text
src/
  app/
    (public)/          # Rutas públicas: / y /privacidad
    (dashboard)/       # Límite reservado para futura administración (no implementado en v1)
    api/               # Route Handlers puntuales (ej. healthcheck si se requiere)
  modules/
    leads/
      domain/          # Entidades, tipos de estado e interfaces (puertos)
      application/     # Casos de uso (CreateLeadUseCase) y DTOs
      infrastructure/  # PrismaLeadRepository, ResendLeadNotifier
      presentation/    # Server Actions y componentes de formulario
  components/
    ui/                # Primitivas shadcn/ui + Radix
    layout/            # Navbar, Footer, WhatsAppFloatingButton
    sections/          # Secciones de la landing page
  lib/
    database/          # Singleton PrismaClient
    validation/        # Esquemas Zod reutilizables
    security/          # Rate limiter y utilidades anti-spam
    utils/             # Helpers genéricos (cn, formatos)
  config/              # Datos corporativos, servicios, metales y mercados
```

## 3. Regla de Dependencias
- `presentation` → `application` → `domain` ← `infrastructure`
- **El dominio (`domain/`) no importa React, Next.js ni Prisma.**
- La UI (`components/` y `app/(public)/`) nunca llama directamente a Prisma ni contiene reglas de negocio de persistencia o notificación.

## 4. Estrategia de Evolución hacia v2 (Dashboard)
Cuando se apruebe la fase administrativa:
1. Se implementará autenticación en servidor (sesión/RBAC) protegiendo `src/app/(dashboard)/` y toda Server Action administrativa.
2. El módulo `leads` se extenderá añadiendo nuevos casos de uso (`ListLeadsUseCase`, `UpdateLeadStatusUseCase`) y nuevos métodos en `LeadRepository`, reutilizando la misma tabla `leads` y entidad de dominio sin reescribir el sitio público.
