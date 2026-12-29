# AS3D Lab — IMPRESIÓN 3D

Sitio web de la marca de servicios de impresión 3D **AS3D Lab**, construido
según el manual de identidad visual (`AS3D-LAB_manual_marca.pptx`).

## Ejecutar en local

No requiere dependencias ni compilación. Basta con abrir `index.html` en el
navegador:

```bash
# Opción 1: abrir directamente
start index.html

# Opción 2: servir con un servidor estático (recomendado)
python -m http.server 8000
# y abrir http://localhost:8000
```

## Estructura

```
index.html          # Página única con todas las secciones
css/
  base.css          # Reset + tokens de marca (colores, tipografía)
  components.css    # Navbar, botones, BrandLogo, listas técnicas, tabla, FAQ, footer
  sections.css      # Hero, trabajos, materiales, cotizador
js/
  brand.js          # Config central: marca, contacto y parámetros del cotizador
  main.js           # Navbar, menú móvil y BrandLogo dinámico
  cotizador.js      # Calculadora de costo real
assets/logo/
  logo.svg          # Isotipo SVG de respaldo
  README.txt        # Instrucciones para el logo oficial
```

## Dónde colocar el logo oficial

Coloca la imagen oficial del logo en `assets/logo/` con el nombre
`logo.png` (o `logo.svg`). Si el archivo existe, la web lo usa
automáticamente en lugar del isotipo de respaldo.

## Personalización

Edita `js/brand.js` para cambiar:

- Datos de contacto (correo, WhatsApp, ubicación).
- Parámetros del cotizador (costo por kg, energía, mano de obra, márgenes).

## Paleta y tipografía (reglas de marca)

| Color            | HEX       |
|------------------|-----------|
| Negro Carbón     | `#0D0D0D` |
| Azul Cian Técnico| `#0088CC` |
| Blanco Humo      | `#F2F2F2` |
| Gris Grafito     | `#4A4A4A` |
| Naranja Filamento| `#F27405` |

- Títulos: **Montserrat** 600/700
- Textos: **Roboto** 400/500
- Descriptor: siempre **IMPRESIÓN 3D** (nunca "& Diseño").
