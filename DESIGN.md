---
version: alpha
name: OG Card Studio
description: Generador visual de portadas Open Graph (1200x630 PNG), previsualizador para Discord/WhatsApp/X/LinkedIn y generador de meta tags HTML.
colors:
  primary: "#F2A33A"
  ink: "#F3EDE4"
  ink-soft: "#B5AA9B"
  paper: "#14110F"
  surface: "#1E1A17"
  line: "#332C26"
  control-border: "#8A7F72"
  success: "#8FCB7A"
  warning: "#F2A33A"
  danger: "#FF8A80"
typography:
  body:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.15vw, 1.0625rem)"
    fontWeight: 400
    lineHeight: 1.5
  heading:
    fontFamily: "'Outfit', system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 1.15rem + 0.7vw, 1.85rem)"
    fontWeight: 700
    lineHeight: 1.2
  figure:
    fontFamily: "'Figtree', system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1rem + 0.4vw, 1.35rem)"
    fontWeight: 600
    fontFeature: "'tnum', 'lnum'"
rounded:
  control: 8px
  container: 14px
  pill: 999px
spacing:
  base: 8px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    height: 44px
---

## Overview
**Brief**
- Sujeto y persona usuaria: Desarrolladores, creadores y emprendedores que publican paginas web o repositorios en GitHub y necesitan una portada social `1200x630` profesional y sus etiquetas `<meta>` sin abrir herramientas pesadas.
- Tarea principal: Editar titulo, subtitulo, etiqueta y plantilla de portada; descargar el `og-image.png` a `1200x630` reales; comprobar como se vera el enlace en Discord, WhatsApp, X y LinkedIn; y copiar el bloque HTML `<meta>`.
- Dispositivo principal: Escritorio (1280 px) y movil (375 px).
- Modo de trabajo: Operar (estudio de edicion visual con lienzo protagonista y controles en vivo).
- Tono (3 adjetivos): Calido, cinematografico, preciso.
- Antitono (3 adjetivos): Generico, neon-frio, saturado.
- Restricciones: Cero emojis, cero dependencias o servidores externos, WCAG 2.2 AA (>= 4.5:1 texto, >= 3:1 bordes), `prefers-reduced-motion`, fuentes locales SIL OFL 1.1.

**Direccion visual elegida:** 9. Estudio nocturno, porque un estudio de edicion de portadas necesita un fondo oscuro calido (`#14110F`) con superficies tonales (`#1E1A17`) y acento ambar (`#F2A33A`) para que el lienzo `1200x630` sea el protagonista indiscutible sin competir con el entorno.
**Descartadas:**
1. 7. Mesa de trabajo calida: descartada para no repetir la direccion de `css-token-studio`.
2. 3. Cartografia: descartada para no repetir la direccion de `micro-ui-kit`.

**Palancas de riqueza visual aplicadas:**
1. P1 Contexto en cada cifra: contadores de caracteres en vivo (`Titulo 38/60`, `Descripcion 110/155`) con aviso visual al superar el recorte recomendado.
2. P2 Variedad de visualizacion: lienzo Canvas `1200x630` en vivo + 4 simuladores realistas de redes sociales (Discord, WhatsApp, X, LinkedIn) + bloque de codigo `<meta>`.
3. P3 Ritmo de modulos: lienzo dominante a todo el ancho de la columna derecha, seguido de dos modulos distintos debajo (simulador social + exportador HTML).
4. P5 Iconos SVG uniformes (`stroke-width="1.5"`).
5. P7 Profundidad tonal: dos niveles (`#14110F` y `#1E1A17`) sin brillos ni sombras pesadas.
6. P9/P10 Voz propia bilingue (`ES / EN`) con acciones especificas ("Descargar PNG 1200x630", "Copiar etiquetas").

## Colors
- Fondo `#14110F`, Superficie `#1E1A17`, Tinta `#F3EDE4` (16.16:1 sobre fondo), Tinta suave `#B5AA9B` (7.56:1 sobre superficie), Acento ambar `#F2A33A` (8.29:1 sobre superficie; tinta `#14110F` sobre ambar 9.02:1), Borde de control `#8A7F72` (4.41:1), Error `#FF8A80` (7.57:1).

## Typography
- Titulos: `Outfit` (600, 700, SIL OFL 1.1, local en `fonts/`).
- Interfaz: `Figtree` (400, 600, SIL OFL 1.1, local en `fonts/`).
- Codigo: `JetBrains Mono` (400, 600, SIL OFL 1.1, local en `fonts/`).
- Nota: `auditar_diseno_ui.py` permite maximo 2 familias en CSS; usamos `Outfit` + `Figtree` (y `monospace` del sistema o solo `Outfit` + `JetBrains Mono`? Usaremos `Outfit` para titulos y `Figtree` para interfaz/codigo tabular, o `Outfit` + `JetBrains Mono` — revisemos: 2 familias exactas: `Outfit` y `Figtree`, y para el bloque `<pre>` usamos `Figtree` o `JetBrains Mono` -> mejor `Figtree` + `JetBrains Mono` o `Outfit` + `Figtree`! Con `Outfit` + `Figtree` tenemos exactamente 2 familias para cumplir S15 al 100%).

## Layout
- Ancho maximo 1220 px, panel de edicion izquierdo (360 px) y area protagonista derecha con el lienzo `1200x630` en relacion 1.91:1.

## Elevation & Depth
- Separacion por tono de superficie (`#14110F` vs `#1E1A17`) y lineas finas `#332C26`.

## Shapes
- Radio `14px` en modulos, `8px` en controles y `999px` en pastillas.

## Components
- Lienzo Canvas HD (`1200x630`), 5 plantillas de portada, 4 patrones geometricos, selector de red social (`Discord`, `WhatsApp`, `X`, `LinkedIn`), exportador `<meta>` HTML.

## Do's and Don'ts
- Hacer: exportar PNG real a resolucion nativa `1200x630`.
- No hacer: usar emojis ni enviar datos a servidores externos.
