# Requisitos del Sistema — v1 y Evolución

## 1. Requisitos Funcionales (Alcance Actual v1)
- **RF-01 Landing Page Corporativa (`/`)**:
  - Navegación responsive con acceso directo a secciones y CTA de contacto/cotización.
  - Presentación de la empresa (trayectoria desde 1995, RIF, ubicación en Coro, Falcón).
  - Sección de actividades principales: Compra de materiales no ferrosos, Almacenamiento seguro, Preparación para exportación y Exportación bajo contrato.
  - Catálogo de materiales no ferrosos trabajados (cobre, aluminio, bronce, latón, plomo, zinc, acero inoxidable).
  - Misión, Visión, Valores y alcance internacional (China, México, Canadá, India, EE. UU., Italia, Turquía, Francia).
- **RF-02 Canales de Contacto Directo**:
  - Enlaces de WhatsApp (`https://wa.me/584124498926`) con mensajes prellenados según intención.
  - Enlace de correo (`mailto:scraphunterve@gmail.com`) y teléfono.
  - Íconos sociales aprobados (Facebook, Instagram, WhatsApp y Correo — se excluye X). Las redes pendientes de URL oficial quedan configuradas centralizadamente sin inventar enlaces externos.
- **RF-03 Formulario de Solicitud / Leads**:
  - Campos: nombre completo, correo electrónico, teléfono/WhatsApp, empresa (opcional), tipo de solicitud/servicio, mensaje y aceptación de política de privacidad.
  - Validación en cliente (React Hook Form + Zod) y validación autoritativa en servidor (Zod).
  - Persistencia en PostgreSQL mediante el módulo `leads`.
  - Notificación por correo cuando `RESEND_API_KEY` esté configurada.
  - Estados explícitos de carga, éxito y error accesible.
- **RF-04 Página de Privacidad (`/privacidad`)**:
  - Información sobre tratamiento de datos de contacto enviados mediante el formulario.

## 2. Requisitos No Funcionales (v1)
- **RNF-01 Idioma**: Español (`es`) exclusivo en v1.
- **RNF-02 Rendimiento**: Sin videos pesados en el bundle público; imágenes optimizadas (WebP/AVIF). Objetivos: LCP $\le 2.5\text{ s}$, INP $\le 200\text{ ms}$, CLS $\le 0.1$.
- **RNF-03 Seguridad (OWASP)**: Protección XSS/SQLi, sanitización/validación en servidor, campo honeypot + rate limiting anti-spam, cabeceras HTTP seguras, variables de entorno aisladas del cliente.
- **RNF-04 SEO y Accesibilidad**: Metadata API, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD `Organization`, contraste WCAG AA y navegación por teclado.

## 3. Alcance Fuera de v1 (Futuro v2+)
- Dashboard administrativo en `(dashboard)/`.
- Autenticación, roles y permisos (RBAC).
- Gestión de estados de leads (`CONTACTED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`), historial, notas, CRM y reportes.
- No se implementan testimonios en v1 al no contar con citas verificadas del cliente.
