# AGENTS.md — Reglas Permanentes de Ingeniería del Proyecto

Proyecto: **Scrap Hunter Falcón 2019 C.A.** (`scrap-hunter-web`)
Arquitectura: **Monolito Modular** con Next.js (App Router), TypeScript estricto, Prisma ORM y PostgreSQL.

---

## 1. Principios de Ingeniería
- Aplicar **SOLID**, **DRY**, **KISS**, **Separation of Concerns** y **Secure by Design**.
- **TypeScript estricto (`strict: true`)**: prohibido usar `any`; validar entradas externas con Zod en el límite de entrada del servidor.
- **Separación de capas**:
  - `presentation` (App Router pages, Server Actions, componentes React): sin reglas de negocio ni acceso directo a Prisma.
  - `application` (casos de uso y DTOs): orquesta dominio y puertos.
  - `domain` (entidades, invariantes y contratos/puertos): cero dependencias de React, Next.js o Prisma.
  - `infrastructure` (repositorios Prisma, notificaciones Resend, rate limiting): implementa los contratos del dominio.
- **Server Components por defecto**: usar `"use client"` únicamente en hojas interactivas (formularios, menús móviles, diálogos).
- **Sin sobreingeniería ni alcance prematuro**: no crear dashboard, autenticación, RBAC ni tablas administrativas hasta que sean solicitados explícitamente.

## 2. Convenciones de Rutas y Módulos
- Rutas públicas bajo `src/app/(public)/` (`/` y `/privacidad`).
- Límite reservado para futura administración bajo `src/app/(dashboard)/` (no implementar rutas ni auth en v1).
- Módulos de negocio en `src/modules/<module>/` divididos en `domain/`, `application/`, `infrastructure/` y `presentation/`.
- Configuración y catálogo estático corporativo centralizado en `src/config/`.

## 3. Reglas de Identidad Visual y Activos
- Referencia visual: `DESIGN.md` y proyecto aprobado en Google Stitch.
- Paleta corporativa oficial extraída del logotipo (`#0B2545` navy primario, `#226BA8` acero, `#FF6B0F` naranja industrial, `#FCB207` ámbar/oro).
- Tipografía principal: `Outfit` (títulos/display) + `Plus Jakarta Sans` (cuerpo), autoalojadas en `public/fonts/` y optimizadas vía `next/font/local`.
- Uso de logotipo:
  - En encabezados, footer y fondos oscuros o neutros usar `LOGO_SHCA_FONDO_BLANCO` (silueta circular blanca con fondo exterior transparente) — **nunca** `LOGO_SHCA_SIN_FONDO` sobre fondos oscuros.
  - Para favicon/icono de pestaña usar `ISOTIPO_SHCA_SIN_FONDO`.
- Rendimiento multimedia: prohibido subir videos pesados o imágenes sin optimizar en `public/`; toda imagen debe servirse optimizada (WebP/AVIF y dimensiones adecuadas) mediante `next/image`.
- Idioma del sitio en v1: **español (`es`)**. No inventar testimonios ni enlaces de redes sociales no verificados.

## 4. Base de Datos y Seguridad
- Toda operación de base de datos ocurre exclusivamente en servidor vía Prisma (`src/lib/database/prisma.ts`) y repositorios del módulo correspondiente.
- Evolución del esquema exclusivamente mediante migraciones versionadas (`prisma migrate`).
- Nunca exponer secretos, `DATABASE_URL`, `RESEND_API_KEY` ni stack traces o IDs internos innecesarios al navegador.
- Todo formulario público debe incluir validación Zod en servidor, protección anti-spam (honeypot) y limitación de tasa (rate limiting).

## 5. Calidad, Pruebas y Git
- Pruebas unitarias e integración con **Vitest + Testing Library**; E2E con **Playwright**.
- No reportar ninguna prueba o build como exitoso sin haberlo ejecutado tras la última edición.
- Commits convencionales: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`.
