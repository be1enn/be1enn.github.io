# Belén Rengifo

[Ver el portafolio](https://be1enn.github.io/)

Experiencia bilingüe de diseño, desarrollo y física. Construida con Astro, TypeScript, Three.js y GSAP.

## Desarrollo

Con Node.js 24, instala las dependencias con `npm ci` y arranca el proyecto con `npm run dev`. Comprueba los tipos con `npm run check`. Para probar la compilación local, usa `npm run build` y luego `npm run preview`. Las pruebas de Playwright usan Chrome en el puerto 4321.

## Contenido

La galería está en `src/content.ts`, las actividades en `src/academic.ts` y los sitios en `src/sites.ts`. Usa únicamente recursos autorizados en `public/media`. Ejecuta `node thumbs.mjs` al incorporar imágenes.

## Publicación

GitHub Pages sirve la carpeta `docs` de la rama `main`. Tras cada compilación, sincroniza la salida de `dist` con `docs`, conserva el archivo `.nojekyll` y revisa los cambios antes de subirlos.
