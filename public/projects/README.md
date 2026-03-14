# Guía de Imágenes de Proyectos

## Cómo añadir imágenes a tus proyectos

Las carpetas de cada proyecto se encuentran en: `public/projects/project-X/` donde X es el número del proyecto.

### Estructura actual:
```
public/
└── projects/
    ├── project-1/  (Filtro Clientes Custom TKinter)
    ├── project-2/  (QR Universidad React Native)
    ├── project-3/  (Sistema de reserva de salas)
    ├── project-4/  (UNAB Sporting Court)
    ├── project-5/  (Sporting Court App Móvil)
    ├── project-6/  (Ing. Software - V1)
    └── project-8/  (App Clima con API)
```

> Nota: El proyecto 7 (AppGato) no tiene carpeta porque aún no tiene imágenes.

## Pasos para añadir imágenes:

1. **Navega a la carpeta del proyecto** que deseas actualizar:
   ```
   public/projects/project-X/
   ```

2. **Elimina las imágenes de placeholder** (opcionales, los números de imagen seguirán siendo los mismos)

3. **Añade tus imágenes** con nombres numerados secuencialmente:
   - `1.png` (Primera captura de pantalla)
   - `2.png` (Segunda captura de pantalla)
   - `3.png` (Tercera captura de pantalla)
   - etc...

4. **Las imágenes se cargarán automáticamente** en la aplicación cuando hagas hover sobre el proyecto

## Formatos soportados:
- PNG ✓ (recomendado)
- JPG/JPEG
- WebP

## Características:
- ✨ Las imágenes cambian cada 2 segundos automáticamente
- 🖱️ Puedes hacer click en los puntos indicadores para saltar a una imagen específica
- 🎨 Animaciones suaves de entrada y salida
- 📊 Indicador de imagen actual (X de Y)

## Regenerar imágenes de placeholder:

Si quieres regenerar las imágenes de demostración, ejecuta:
```bash
npm run generate-images
```

O manualmente:
```bash
node generate-project-images.js
```

## Notas importantes:
- Las imágenes deben ser archivos individuales numerados secuencialmente
- Comienza la numeración desde 1 (no desde 0)
- Si una imagen falta en la secuencia, la rotación se detiene en esa imagen
- Para el proyecto 7 (AppGato), crea la carpeta `public/projects/project-7/` cuando tengas imágenes
