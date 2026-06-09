# Handoff: ATEPSA — Editor de Portadas (Cover Generator)

> Herramienta interna de ATEPSA para generar **portadas 1280×720** de las noticias/comunicados de la app del afiliado.
> El usuario ya tiene un editor funcionando; este handoff define el **nuevo diseño de portada** (familia "07") y **todos los controles de edición** que debe exponer.

---

## 1. Overview

El usuario sube un PDF (un comunicado, convocatoria, etc.). El editor toma la **primera página del PDF como imagen** y la coloca a la derecha de la portada; a la izquierda van el logo, una etiqueta (eyebrow), el título, un dato opcional de "Páginas N" y un pie "ATEPSA · FECHA". Salida final: **imagen 1280×720**.

Este documento cubre dos cosas:
1. **El diseño de portada** (medidas, colores, tipografía exactas) — fidelidad **alta (hifi)**, recrear pixel-perfect.
2. **Los controles del editor** — qué se puede personalizar y cómo se comporta el estado.

---

## 2. Sobre los archivos de diseño

Los archivos en `design-source/` son **referencias de diseño hechas en HTML + React (vía CDN) + Babel**. **NO son código de producción para copiar tal cual.** Son prototipos de alta fidelidad que muestran el aspecto y comportamiento buscados.

La tarea es **recrear estos diseños en el entorno del codebase existente** del editor (React/Vue/lo que sea), usando sus patrones y librerías. Si no hay entorno todavía, elegir el framework más apropiado (recomendado: **React + TypeScript**, con `pdf.js` para leer PDFs y `html-to-image`/canvas para exportar el PNG).

Cómo abrir la referencia: abrir `design-source/Portadas ATEPSA.html` en un navegador. Es un canvas con todas las variantes; clic en el título de cualquier tarjeta la abre en pantalla completa (←/→/Esc para navegar). La plantilla relevante vive en `design-source/covers.jsx` → función **`Seven`** (full-color) y **`SevenSplit`** (split).

---

## 3. Fidelidad

**Alta (hifi).** Colores, tipografía, espaciados y medidas están decididos. Recrear pixel-perfect a 1280×720. Las medidas de abajo están dadas a esa escala canónica, en px.

---

## 4. Sistema visual

### 4.1 Paleta (oficial ATEPSA)

| Token | Hex | Uso |
|---|---|---|
| `navy` | `#2E3863` | Fondo modo oscuro, título en modo claro, zona izquierda del split |
| `navyDeep` | `#232b4d` | Variante de fondo oscuro más profundo (opcional) |
| `text` / `ink` | `#1A2138` | (variante de tinta más oscura) |
| `blue` | `#4B73AC` | Eyebrow + pie en modo **claro**, radar en modo claro |
| `blueLight` | `#6F9BC4` | Acentos sutiles |
| `cyan` | `#6CC4C7` | **Acento principal**: banda lateral, barra del eyebrow, divisor del split, radar en modo oscuro |
| `cyanSoft` | `#9ED6D8` | Pie en modo **oscuro** |
| `bg` | `#F5F7FA` | Fondo modo claro |
| `panel` | `#E9EDF3` | Panel claro del lado derecho del split |
| `border` | `#E5E9F0` | Hairlines |
| `white` | `#FFFFFF` | Papel del documento, título en modo oscuro |

### 4.2 Tipografía

- **Source Sans 3** (Google Fonts) — títulos y eyebrow. Título: weight **800**.
- **JetBrains Mono** (Google Fonts) — eyebrow, "PÁGINAS · N" y pie. Da el aire técnico/aeronáutico de la marca.

Import usado en el prototipo:
```html
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,300..900;1,600..800&family=JetBrains+Mono:wght@400..800&display=swap" rel="stylesheet" />
```

### 4.3 Escala de tipos (a 1280×720)

| Rol | Familia | Tamaño | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|---|
| Título | Source Sans 3 | **52** (50 en split) | 800 | -1.1 | 1.07 |
| Eyebrow (ACTUALIDAD) | JetBrains Mono | 15 | 600 | 3.5 | 1 |
| Páginas · N | JetBrains Mono | 13 | 600 | 1.6 | 1 |
| Pie (ATEPSA · fecha) | JetBrains Mono | 13.5 | 600 | 1.5 | 1 |

---

## 5. Anatomía de la portada (plantilla "07")

Canvas: **1280 × 720**, `overflow: hidden`. Origen (0,0) arriba-izquierda.

Hay **dos layouts**: `full` (full-color) y `split`. Comparten los mismos elementos de texto y logo; cambian el fondo.

### 5.1 Elementos comunes (mismas coordenadas en full y split)

| Elemento | Posición | Detalle |
|---|---|---|
| **Banda cian** | `left:0 top:0`, `width:14 height:720` | `background: cyan`. (Solo en `full`. En `split` se reemplaza por el **divisor**, ver 5.3.) |
| **Logo (arriba)** | `left:86 top:84` (full) · `left:64 top:74` (split) | imagen `58×58`, ver §7 para qué logo. |
| **Bloque de texto** | `left:86 top:208 width:600` (full) · `left:64 top:212 width:540` (split) | contiene eyebrow + título + (páginas). |
| ↳ Eyebrow | primer hijo | fila flex `gap:14`: barra `38×4` radius 2 + label mono. Barra y texto en color de acento (ver tema). |
| ↳ Título `<h1>` | `margin: 24px 0 0` | 52/800/-1.1/1.07, `text-wrap: pretty`. Color = tinta del tema. |
| ↳ Páginas (opcional) | `margin-top:20` | fila flex `gap:11`: barra `22×2` + `PÁGINAS · {n}` en mono 13/600. Color = acento del pie. |
| **Pie** | `left:86 bottom:56` (full) · `left:64 bottom:56` (split) | mono 13.5/600, p.ej. `ATEPSA · 21 MAY 2026`. |
| **Documento** | ver 5.4 | imagen de la 1ª página del PDF, grande, casi todo el alto. |

### 5.2 Layout FULL-COLOR

- Fondo = un color sólido (según tema o custom) que cubre todo el canvas.
- Encima, una **textura de fondo** opcional (none / radar / sello / logo — ver §6).
- Documento a la derecha (5.4), centrado verticalmente.

### 5.3 Layout SPLIT

- **Zona izquierda** (`left:0 top:0 width:668 height:720`): color sólido propio + textura propia. Contiene logo + texto + pie.
- **Divisor**: `left:668 top:0 width:3 height:720`, color `cyan`.
- **Zona derecha** (`left:668 → 1280`): color sólido propio (típicamente claro `panel`) + textura propia. Contiene el documento centrado dentro de la zona.
- Cada zona tiene **su propio color de fondo y su propia textura**, configurables por separado (ese es el "extra" del split).

### 5.4 El documento (imagen del PDF)

La imagen es la **1ª página del PDF** (ratio A4 ≈ `788×1118`, portrait). Se renderiza como "papel" con sombra.

**Card simple (1 página):**
- `full`: `right:72`, centrado vertical → `width:458`, `height:650` (= 458×1118/788). `border-radius:4`.
- `split`: centrado en la zona derecha → `width:426`, `height:604`. `left = 668 + (1280-668-426)/2 ≈ 761`, `top = (720-604)/2 ≈ 58`.
- Sombra (claro): `0 2px 6px rgba(15,28,69,.10), 0 28px 56px rgba(15,28,69,.20)`
- Sombra (oscuro): `0 2px 6px rgba(0,0,0,.28), 0 30px 64px rgba(0,0,0,.42)`

**Pila de hojas (2 o 3 páginas) — "PDF largo":**
- 3 capas apiladas en serie, prolijas. `width:420`, `height:595`.
- Capa trasera: `translate(28px,26px)`; capa media: `translate(14px,13px)`; capa frontal: `translate(0,0)`.
- Las capas traseras son **hojas blancas planas** (sin contenido): `background:#fff`, `border:1px solid rgba(15,28,69,.06)`, sombra de card. Solo asoman sus bordes abajo-derecha → da sensación de grosor.
- La capa frontal muestra la imagen del documento (`object-fit:cover; object-position:top center`).
- Para "2 páginas": mostrar 2 capas (frontal + 1 trasera). Para "1": card simple.

> **Regla del gráfico vs. número real:** el gráfico muestra **hasta 3** hojas como máximo. El número en "PÁGINAS · N" refleja el **conteo real** del PDF (puede ser 10). Ej: PDF de 10 páginas → texto "PÁGINAS · 10", gráfico = 3 hojas apiladas.

---

## 6. Texturas de fondo

Aplicables al canvas completo (full) o a cada zona (split). Van **detrás** del contenido.

### 6.1 `none`
Sin textura. Solo el color sólido.

### 6.2 `radar` (los círculos sutiles — el favorito del cliente)
```
/* círculo grande que emana de abajo-izquierda */
position:absolute; left:-300; bottom:-300; width:1000; height:1000; border-radius:50%;
background: repeating-radial-gradient(circle, <COLOR> 0 1px, transparent 1px 72px);
```
- `<COLOR>` en modo **claro**: `rgba(75,115,172,0.09)` (azul tenue).
- `<COLOR>` en modo **oscuro**: `rgba(108,196,199,0.12)` (cian tenue).
- Punto de origen (opcional, lindo): `left:54 bottom:54 width:5 height:5 border-radius:50% background:cyan; box-shadow:0 0 0 6px rgba(108,196,199,.20)`.

### 6.3 `sello` (marca de agua)
```
<img src="sello-color.png"> a left:-180 top:150 width:540 height:540
opacity: 0.06 (claro) | 0.09 (oscuro)
```

### 6.4 `logo` (opción extra)
Igual que `sello` pero el usuario elige **cuál** de los logos de ATEPSA usar como marca de agua (mismo selector que el logo de arriba, §7). Misma posición/opacidad que `sello`.

---

## 7. Logos de ATEPSA

Cargar **todos** los logos en la app y exponerlos en un `<select>` (tanto para el logo de arriba como para la textura `logo`).

Incluidos en `brand-source/logos/`:

| Archivo | Qué es | Recomendado para |
|---|---|---|
| `atepsa-sello-color.png` | Sello redondo a color (azul) | Fondos **claros** (y default del logo de arriba) |
| `atepsa-imagotipo-blanco.png` | Sello + texto, en blanco | Fondos **oscuros** |
| `atepsa-logotipo-blanco.png` | Solo el wordmark "ATEPSA", en blanco | Fondos **oscuros**, usos compactos |

> Para más variantes/usos, consultar `brand-source/IDENTIDAD-ATEPSA.pdf` (manual oficial). Si se necesita un imagotipo a color para fondos claros, pedirlo a marca o exportarlo del manual.

El logo de arriba se dibuja a `58×58` con `object-fit: contain` (los lockups horizontales se escalan a su ancho, manteniendo proporción — no recortar).

---

## 8. Temas (base claro / oscuro)

Dos bases predefinidas. Son el punto de partida; los colores se pueden sobrescribir a mano (§9.5).

| | Modo claro | Modo oscuro |
|---|---|---|
| Fondo (full) | `#F5F7FA` | `#2E3863` |
| Tinta del título | `#2E3863` (navy) | `#FFFFFF` |
| Acento eyebrow (barra + texto) | `#4B73AC` (blue) | `#6CC4C7` (cyan) |
| Acento pie / páginas | `#4B73AC` (blue) | `#9ED6D8` (cyanSoft) |
| Color del radar | `rgba(75,115,172,.09)` | `rgba(108,196,199,.12)` |
| Opacidad del sello | `0.06` | `0.09` |
| Banda lateral / divisor | `#6CC4C7` (cyan, fijo) | `#6CC4C7` (cyan, fijo) |
| Sombra del documento | suave azul | profunda negra |

En **split**, cada zona puede tener su propio modo/colores. Default lindo: izquierda **oscura** (navy + radar), derecha **clara** (`panel`, sin textura).

---

## 9. Controles del editor (requerimientos)

Todo lo siguiente debe ser editable en el panel del editor:

### 9.1 Layout
- **Full-color** vs **Split** (toggle/segmented).
- **Modo base**: Claro / Oscuro (en split: por zona).

### 9.2 Fondo / textura
- Opciones: **Ninguno**, **Radar**, **Sello**, **Logo** (con selector de cuál logo, §7).
- En **full**: una sola textura para todo el canvas.
- En **split**: textura **independiente por zona** (izquierda y derecha), + color de fondo independiente por zona.

### 9.3 Textos editables
- **Eyebrow** (ej. `ACTUALIDAD`) — texto libre, se muestra en mayúsculas/mono.
- **Título** — texto libre, multilínea, `text-wrap: pretty`.
- **Páginas**: toggle mostrar/ocultar + número editable (autocompletado desde el PDF, §9.4). Label fijo `PÁGINAS · {n}`.
- **Pie** — texto libre (ej. `ATEPSA · 21 MAY 2026`). El usuario arma fecha/mes/año.

### 9.4 Páginas y detección desde el PDF
- Selector del **gráfico**: mostrar **1 / 2 / 3** hojas (§5.4).
- Al **cargar el PDF**, detectar el **número real de páginas** y:
  - autocompletar el campo numérico de "PÁGINAS · N" con el conteo real,
  - setear el gráfico a `min(realCount, 3)` hojas (cap en 3),
  - dejar ambos **editables** por si el usuario quiere otra cosa.
- Implementación sugerida (pdf.js):
  ```js
  const pdf = await pdfjsLib.getDocument(fileData).promise;
  const realCount = pdf.numPages;                 // → "PÁGINAS · N"
  const sheets = Math.min(realCount, 3);          // → gráfico (1..3)
  // imagen del documento = render de la página 1 a canvas → dataURL
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2 });
  // ...render a <canvas> y usar canvas.toDataURL() como src del "papel".
  ```

### 9.5 Logo de arriba
- `<select>` entre todos los logos (§7). Cambia la imagen del logo superior. (Default: sello color en claro, imagotipo/logotipo blanco en oscuro.)

### 9.6 Colores custom (por sesión)
- Partiendo de una base (claro u oscuro), permitir **editar a mano** cualquier color: fondo(s), tinta del título, acentos, etc. Ej.: "quiero una variante roja pero sobre la base oscura" → se parte del oscuro y se cambia lo que haga falta.
- **No se guardan.** Los custom viven **solo durante la sesión**, hasta que se **limpia la nota/portada actual** (reset). Al limpiar, vuelve a la base.
- **Verificar el funcionamiento** del flujo: base → custom → render correcto → reset → vuelve a base sin residuos.

---

## 10. Modelo de estado sugerido

```ts
type Texture =
  | { kind: 'none' }
  | { kind: 'radar' }
  | { kind: 'seal' }
  | { kind: 'logo'; logoId: LogoId };

type ZoneStyle = {
  base: 'light' | 'dark';      // tema base
  bg: string;                  // color de fondo (override del base si custom)
  texture: Texture;
};

type LogoId = 'sello-color' | 'imagotipo-blanco' | 'logotipo-blanco' /* | … */;

type CoverState = {
  layout: 'full' | 'split';

  // colores efectivos (parten del base, se pueden sobrescribir a mano)
  ink: string;                 // color del título
  accent: string;              // eyebrow (barra + texto)
  footAccent: string;          // pie + páginas

  // zonas: en 'full' se usa solo `left` para el canvas; en 'split' ambas
  left: ZoneStyle;             // canvas (full) / zona izquierda (split)
  right: ZoneStyle;            // zona derecha (split)

  topLogo: LogoId;

  // textos
  eyebrow: string;             // "ACTUALIDAD"
  title: string;
  footer: string;              // "ATEPSA · 21 MAY 2026"

  // documento / páginas
  docImage: string;            // dataURL de la página 1 del PDF
  pagesRealCount: number;      // N real (para el texto)
  pagesShow: boolean;          // mostrar/ocultar el dato
  sheetsGraphic: 1 | 2 | 3;    // hojas dibujadas = min(real, 3)

  isCustom: boolean;           // si hubo overrides manuales (no persistir)
};
```

**Persistencia:** la portada/nota se puede guardar (textos, layout, logo, etc.) **excepto los colores custom**, que son efímeros de sesión y se descartan al limpiar la nota actual.

---

## 11. Exportación

Salida: **PNG 1280×720**. En el prototipo el render es DOM; en producción exportar el nodo de la portada (p.ej. `html-to-image` `toPng` con `pixelRatio` para nitidez, o pintar a un `<canvas>` 1280×720). Asegurar que las fuentes estén cargadas (`document.fonts.ready`) antes de exportar.

---

## 12. Archivos del bundle

```
design_handoff_creador_portadas/
├── README.md                      ← este archivo
├── brand-source/
│   ├── IDENTIDAD-ATEPSA.pdf        ← manual de marca oficial
│   └── logos/
│       ├── atepsa-sello-color.png
│       ├── atepsa-imagotipo-blanco.png
│       └── atepsa-logotipo-blanco.png
└── design-source/
    ├── Portadas ATEPSA.html        ← abrir en navegador (canvas con todas las variantes)
    ├── covers.jsx                  ← plantillas: `Seven` (full) y `SevenSplit` (split)
    ├── design-canvas.jsx           ← wrapper del canvas (solo preview, NO es parte del producto)
    └── assets/
        ├── documento.png           ← ejemplo de página de PDF (placeholder del "papel")
        ├── sello.png               ← sello color
        ├── imagotipo-blanco.png
        └── wordmark-blanco.png
```

### Dónde mirar en el código de referencia
- `covers.jsx → Seven({ theme, bg, pages, stacked })` — plantilla full-color. Mapea 1:1 con §5.2, §6, §8.
- `covers.jsx → SevenSplit()` — plantilla split (§5.3). Generalizar para que cada zona tome color+textura del estado.
- `covers.jsx → StackDoc({ w })` — la pila de 3 hojas (§5.4).
- `covers.jsx → Kicker / Seal / DocCard` — átomos reutilizables.
- Las variantes visibles en el canvas: `Claro·Radar`, `Claro·Sello`, `Oscuro·Radar`, `Oscuro·Sello`, `Extra·3 hojas apiladas`, `Split·navy+claro`.

---

## 13. Notas / pendientes a confirmar con el cliente

1. ¿El "papel" del documento debe ser siempre la **página 1**, o permitir elegir qué página se muestra?
2. ¿Hace falta un **imagotipo a color** (no blanco) para fondos claros? Hoy solo hay blancos + sello color.
3. ¿La fecha del pie se arma a mano o se autocompleta (p.ej. fecha de publicación de la nota)?
4. Formato/calidad exacta del PNG de salida (¿1× o 2×?).

— fin del handoff —
