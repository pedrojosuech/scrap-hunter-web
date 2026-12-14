# Sistema de Diseño — Especificación de Implementación

Este documento complementa [DESIGN.md](../../DESIGN.md) con las decisiones técnicas de implementación en Tailwind CSS + shadcn/ui.

## Tokens de Espaciado y Radio
- Radio base: `8px` (`rounded-lg`, equivalente a `ROUND_EIGHT` en Stitch) para tarjetas y campos de formulario; `rounded-full` para insignias circulares y pills.
- Contenedor máximo: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- Ritmo vertical de secciones: `py-16 md:py-24`.

## Accesibilidad y Contraste
- Todo botón sobre `#FF6B0F` utiliza texto blanco `#FFFFFF` en peso `600/700` (o azul marino `#0B2545` en fondos ámbar `#FCB207`) y tamaño mínimo de `15px–16px` para mantener legibilidad WCAG.
- Estados `:focus-visible` visibles con anillo `#FF6B0F` o `#226BA8`.
- Navegación completa por teclado en menú móvil, selector de servicio y formulario.

## Rendimiento de Imágenes
- Ningún archivo de `INFO SCRAP HUNTER` se sirve directamente en crudo; todos los activos destinados a producción se convierten y redimensionan a WebP en `public/images/` antes de usarse con `next/image`.
- Prioridad `priority` únicamente en la imagen principal del Hero (LCP).
