# ATEPSA Converter — Editor de Comunicados

App de una sola página (`index.html`, ~3800 líneas, HTML/CSS/JS puro sin bundler) para redactar comunicados del
sindicato ATEPSA y exportarlos a WordPress con Elementor.

## Flujo de trabajo
1. En WordPress, crear un post vacío con Elementor y agregar un widget HTML.
2. En esta app, redactar el comunicado y exportar.
3. Pegar el HTML exportado en el widget de Elementor.

## Mapa del archivo
Paneles: `editor-n1` (contenido), `editor-n2` (portada en `<canvas>`), `#preview-container` (vista previa),
`editor-n3` (exportación). Exportes: `exportArticle()` (post), `exportMedidas()` (medidas gremiales, con línea de
tiempo), botón "Exportar Portada" (PNG del canvas), `openPostToMedidasModal()` (post → medidas).

## Despliegue
GitHub Pages desde `main`: https://danielcastronuevo.github.io/atepsa-converter/ — editar `index.html` y push a
`main`.

## Mobile
Diseñada para desktop (layout flex horizontal). Desde el celular la vista previa queda chica, pero exportar (copiar
al portapapeles) sigue funcionando.
