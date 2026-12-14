# DESIGN.md — Sistema Visual Aprobado (Scrap Hunter Falcón 2019 C.A.)

**Proyecto Stitch:** `projects/5821615491109411861` (*Scrap Hunter Falcón 2019 C.A. - Landing Page*)
**Design System Stitch:** `assets/6705368954294945502` (*Scrap Hunter Industrial Maritime*)
**Pantallas generadas en Stitch:**
- Desktop: `projects/5821615491109411861/screens/aa19867a0ba24c4585e6928bcfb01979`
- Mobile: `projects/5821615491109411861/screens/0e8bc08647244062aff18ae31e4306ad`
**Referencia del cliente:** `INFO SCRAP HUNTER/web referencia.jpg`

---

## 1. Dirección Estética y Personalidad de Marca
Estética **Industrial Marítima y de Exportación B2B** con alta autoridad visual: combina bloques oscuros en azul marino profundo (`#0B2545`) para proyectar solidez logística y portuaria, con bandas blancas y gris pizarra (`#FFFFFF` / `#F8FAFC`) de lectura limpia y acentos en naranja de seguridad industrial (`#FF6B0F`) y ámbar dorado (`#FCB207`) heredados directamente del logotipo corporativo y la referencia visual aprobada.

## 2. Paleta de Colores Oficial

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--brand-navy-deep` | `#071A33` | Barra superior de utilidades (Top Bar) |
| `--brand-navy` | `#0B2545` | Navbar, Hero, bloque de métricas/metales, Footer |
| `--brand-steel` | `#226BA8` | Acentos secundarios, badges informativos, hovers sutiles |
| `--brand-orange` | `#FF6B0F` | CTAs principales, cinta diagonal del Hero, tarjeta de formulario, íconos clave |
| `--brand-orange-hover` | `#E85A00` | Estado hover de botones primarios |
| `--brand-amber` | `#FCB207` | Destellos metálicos, etiquetas de trayectoria (`Desde 1995`) |
| `--surface-white` | `#FFFFFF` | Fondo de secciones principales y tarjetas superpuestas |
| `--surface-slate` | `#F8FAFC` | Fondo alterno sutil (proceso operativo / valores) |
| `--text-primary` | `#0F172A` | Títulos y texto principal sobre fondo claro |
| `--text-muted` | `#475569` | Descripciones y subtítulos sobre fondo claro |
| `--border-subtle` | `#E2E8F0` | Bordes de tarjetas y divisores |

## 3. Tipografía
- **Headings / Display / Labels:** `Outfit` (pesos `600`, `700`, `800`), alineada con la tipografía original del logotipo vectorial (`Outfit-ExtraBold`).
- **Body / UI:** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`).
- **Carga:** `next/font/google` con `display: 'swap'` y variables CSS `--font-outfit` y `--font-sans`.

## 4. Reglas Estrictas de Uso de Logotipo e Íconos
- **Navbar y Footer (fondos oscuros):** Usar **`LOGO_SHCA_FONDO_BLANCO`** (silueta circular blanca alrededor del logo con el resto del fondo transparente) para asegurar contraste y legibilidad total sobre `#0B2545`. **Prohibido** usar `LOGO_SHCA_SIN_FONDO` sobre fondos oscuros.
- **Favicon / Pestaña del navegador:** Usar **`ISOTIPO_SHCA_SIN_FONDO`**.
- **Íconos sociales:** Usar **Facebook, Instagram, WhatsApp y Correo** (`facebook-icon.svg`, `instagram-icon.svg`, `whatsapp-icon.svg`, `mail-icon.svg` o equivalentes optimizados). **No** incluir ícono de X.

## 5. Arquitectura de Secciones (Landing Page `/`)
1. **Top Utility Bar (`#071A33`)**: RIF `J-41260666-2`, ubicación en Coro, Falcón; correo, teléfono `+58 4124498926` y redes (Facebook, Instagram, WhatsApp, Correo).
2. **Navbar Principal (`#0B2545`)**: Logotipo circular blanco a la izquierda, enlaces de anclaje (`Inicio`, `Empresa`, `Servicios`, `Metales`, `Exportación`, `Contacto`), teléfono y botón CTA `Solicitar Cotización`. Menú drawer en móvil.
3. **Hero (`#0B2545` + cinta diagonal `#FF6B0F`)**: Badge `Desde 1995 · +30 Años de Trayectoria`, titular H1, propuesta dual (proveedores y exportación bajo contrato), doble CTA (`Solicitar Cotización` y `Contactar por WhatsApp`) e imagen portuaria nocturna (`BARCO CARGA NOCTURNA`) en composición derecha.
4. **Nuestras Actividades Principales (`#FFFFFF`)**: 4 tarjetas verticales con fotografía superior y tarjeta blanca superpuesta + badge naranja (`Compra de Materiales No Ferrosos`, `Almacenamiento Seguro`, `Preparación para Exportación`, `Exportación Bajo Contrato`).
5. **Quiénes Somos (`#FFFFFF` / `#F8FAFC`)**: Texto corporativo, 4 pilares de compromiso, tarjetas compactas de Misión, Visión y Valores, y fotografía del almacén con sello circular `+30 AÑOS · Desde 1995`.
6. **Métricas Verificables y Metales de Exportación (`#0B2545`)**: 3 indicadores reales (`1995` inicio de operaciones, `8+` países destino, `7+` metales no ferrosos) + galería de 4 tarjetas (`Cobre`, `Latón y Bronce`, `Aluminio y Acero Inoxidable`, `Plomo, Zinc y Logística Marítima`).
7. **Alcance Internacional (`#FFFFFF`)**: Grid de los 8 países destino (`China`, `México`, `Canadá`, `India`, `Estados Unidos`, `Italia`, `Turquía`, `Francia`) apoyado por `COMPRADORES.jpg`.
8. **Control Integral de Cada Operación (`#F8FAFC`)**: Flujo de 4 pasos desde recepción y pesaje hasta despacho marítimo bajo contrato.
9. **Contacto y Solicitud Comercial (Sección dividida)**: Tarjeta izquierda en naranja `#FF6B0F` con el formulario validado (`leads`); tarjeta derecha blanca con WhatsApp directo, correo, dirección fiscal en Coro y preguntas frecuentes reales.
10. **Footer (`#0B2545`)**: Logotipo circular blanco, resumen corporativo, RIF `J-41260666-2`, enlaces rápidos, datos de contacto, íconos sociales (sin X) y enlace a `/privacidad`.

*Nota: No se incluye sección de testimonios al no existir citas verificadas del cliente.*

## 6. Mapeo de Activos Fotográficos (Sin Videos en v1)
- Hero / Exportación nocturna: `BARCO CARGA NOCTURNA.jpg`
- Exportación bajo contrato / Países: `COMPRADORES.jpg`, `BARCO CONTENEDORES OTRA VISTA PERFIL.jpg`, `CARGA MARITIMA.jpg`
- Metales: `COBRE CHATARRA.jpg`, `LATON CHATARRA.jpg`
- Almacenamiento y Preparación / Pesaje: imágenes industriales generadas (`almacen-metales-clasificados`, `preparacion-compactacion-exportacion`, `compra-pesaje-metales`), todas convertidas a **WebP** optimizado en `public/images/`.
