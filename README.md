# Portafolio · Catalina Rodríguez

Web hecha con [Astro](https://astro.build). Se edita en VS Code como cualquier código.

## Trabajar en la web

Abre esta carpeta en VS Code y, en la terminal:

```
npm install      # solo la primera vez
npm run dev      # abre http://localhost:4321 y se actualiza al guardar
npm run build    # genera la carpeta dist/ lista para publicar
```

Instala la extensión **Astro** en VS Code para tener colores y autocompletado.

## Dónde está cada cosa

| Quiero cambiar… | Archivo |
|---|---|
| Colores, tipografía, espacios | `src/styles/global.css` (variables al inicio) |
| Nombre, email, redes, servicios | `src/data/sitio.ts` |
| Textos del home (hero, sobre mí) | `src/pages/index.astro` |
| Piezas del carrusel "Archivo" | `src/data/archivo.ts` + imágenes en `src/assets/archivo/` |
| Texto y datos de un caso | `src/content/proyectos/<proyecto>.md` |
| Diseño de la página de caso | `src/pages/proyectos/[slug].astro` |
| Menú y footer | `src/components/Nav.astro`, `src/components/Footer.astro` |
| Cursor personalizado | `src/components/Cursor.astro` |

## Agregar un caso nuevo

1. Copia un archivo de `src/content/proyectos/` y cámbiale el nombre (ese nombre será la URL).
2. Pon sus imágenes en `src/assets/<proyecto>/`.
3. Cambia los datos de arriba (entre las líneas `---`) y escribe el texto debajo.
4. `orden` define su posición en el home.

En la galería, `tipo` puede ser `imagen`, `web` (marco de navegador que se recorre al pasar el mouse) o `movil` (marco de celular), y `ancho` puede ser `completo`, `mitad` o `tercio`.

Los comentarios `<!-- Completa: … -->` en los `.md` marcan texto que falta.
