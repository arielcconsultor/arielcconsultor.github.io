# Ariel Choque · Portafolio BIM

Sitio: **https://arielcconsultor.github.io**

Página estática (HTML, CSS y JS, sin compilar), en español e inglés.

## Cómo cambiar el contenido
- Textos de proyectos, experiencia, herramientas y modelos 3D: `assets/js/data.js`.
- Textos fijos de la página: el diccionario `T` al inicio de `assets/js/app.js`.
- Galerías: `assets/js/gallery.js` se genera desde el PDF del portafolio; no se edita a mano.
- CV: `assets/cv/Ariel_Choque_CV_ES.pdf` y `assets/cv/Ariel_Choque_CV_EN.pdf`.

## Añadir un modelo 3D
1. Copia el `.glb` a `assets/models/` (menos de 50 MB; mejor menos de 15 MB).
2. Agrega una línea en `MODELS` dentro de `assets/js/data.js`.

## Ver la página en el equipo
```
py -m http.server 8765
```
y abre http://localhost:8765
