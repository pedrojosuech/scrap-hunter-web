# Estrategia y Ejecución de Pruebas (QA)

## 1. Pirámide de Pruebas en v1
- **Pruebas Unitarias (`tests/unit/` — Vitest + Testing Library):**
  - `lead-schema.test.ts`: validación de campos, normalización de correo, aceptación de privacidad y bloqueo por honeypot.
  - `create-lead-use-case.test.ts`: orquestación del caso de uso y tolerancia a fallos del notificador externo.
  - `rate-limit.test.ts`: control de ventana temporal y bloqueo tras superar intentos permitidos.
  - `contact-form.test.tsx`: validación en UI, envío hacia `submitLeadAction` y renderizado de estado exitoso.
- **Pruebas de Integración (`tests/integration/` — Vitest):**
  - `submit-lead-action.test.ts`: flujo completo de Server Action (headers IP → Zod → rate limiting → caso de uso → repositorio).
- **Pruebas End-to-End (`tests/e2e/` — Playwright):**
  - `landing.spec.ts`: carga de landing page, jerarquía de encabezados, presencia de datos corporativos reales, enlaces de WhatsApp, ausencia de overflow horizontal en Desktop/Mobile, ruta `/privacidad`, validación del formulario y verificación de `/robots.txt` y `/sitemap.xml`.

## 2. Comandos de Verificación
```powershell
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
```
