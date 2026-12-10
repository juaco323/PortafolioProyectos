# Portafolio — Joaquín Fuenzalida

Portafolio personal con mis proyectos, experiencia y habilidades.

**Stack:** React 18 · Vite 5 · Tailwind CSS 3 · desplegado en Netlify.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # compila a dist/
```

## Cómo actualizar el contenido

Todo el contenido está en `src/data/`, separado del diseño:

- `src/data/projects.js`: proyectos (ordenados del más reciente al más antiguo). `featured: true` los muestra en grande arriba.
- `src/data/profile.js`: datos de contacto, experiencia, formación y habilidades.
- Capturas de cada proyecto en `public/projects/<carpeta>/`.
- CV descargable en `public/CV_Joaquin_Fuenzalida.pdf`.
