# Portafolio de Proyectos - Joaquín Fuenzalida

Portafolio profesional moderno y minimalista desarrollado con Stimulus.js y Tailwind CSS.

## Características

- ✨ Diseño minimalista y atractivo
- 📱 Totalmente responsive
- ⚡ Framework Stimulus.js ligero y eficiente
- 🎨 Tema oscuro moderno
- 💻 Lenguajes de programación con iconos
- 🤝 Habilidades blandas bien organizadas
- 🔗 Links a todos los proyectos y redes sociales
- 📌 Navegación suave y fluida

## Tecnologías Utilizadas

- **Stimulus.js** - Framework JavaScript minimalista
- **Vite** - Build tool rápido y moderno
- **Tailwind CSS** - Framework de utility-first CSS
- **HTML5** - Estructura semántica
- **JavaScript** - Lógica de interactividad

## Instalación

### Requisitos previos
- Node.js (v14 o superior)
- npm o yarn

### Pasos de instalación

1. Clona o descarga el proyecto
```bash
cd portafolioProyectos
```

2. Instala las dependencias
```bash
npm install
```

3. Inicia el servidor de desarrollo
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Visualiza la construcción de producción

## Estructura del Proyecto

```
src/
├── controllers/
│   └── navigation_controller.js  - Controlador Stimulus para navegación
├── main.js                       - Punto de entrada de Stimulus
└── style.css                     - Estilos globales con Tailwind
```

## Secciones

### Hero
Presentación principal con botones de acción (Contáctame, Ver GitHub)

### About
Información personal y descripción profesional

### Projects
Galería de 8 proyectos con descripción y links a repositorios

### Skills
- **Lenguajes de Programación**: Python, Java, JavaScript, C, C++ (con iconos)
- **Habilidades Blandas**: 6 habilidades clave bien organizadas en tarjetas

### Contact
Información de contacto con logos de LinkedIn y GitHub

## Personalización

### Agregar capturas de pantalla a los proyectos:

1. Copiar imágenes al directorio `public/`
2. Editar el HTML `index.html` en la sección de proyectos
3. Reemplazar emojis con etiquetas `<img>`

Ejemplo:
```html
<img src="/screenshot-proyecto.png" alt="Proyecto" class="w-full h-40 object-cover">
```

## Contacto

- **LinkedIn**: https://www.linkedin.com/in/joaquín-fuenzalida-cornejo-178360224/
- **GitHub**: https://github.com/juaco323?tab=repositories

## Licencia

Este proyecto está disponible para uso personal.

---

Creado con ❤️ por Joaquín Fuenzalida
Utilizando Stimulus.js + Tailwind CSS
