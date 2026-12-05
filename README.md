# ASCII Christmas Tree Story Studio

![Resolution](https://img.shields.io/badge/Instagram_Stories-1080x1920_(9%3A16)-F2A33A?style=for-the-badge)
![Frame Rate](https://img.shields.io/badge/Canvas-60_FPS-8FCB7A?style=for-the-badge)
![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20EN%20%7C%20PT%20%7C%20ZH%20%7C%20FR-5CC8D6?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-B5AA9B?style=for-the-badge)

Estudio web interactivo para generar y exportar un **árbol de Navidad 3D en arte ASCII** con estrella de cinco puntas, bolitas personalizables, regalitos 3D, nieve en dos capas y nombres o `@arrobas` girando en órbita 3D, optimizado a **1080 × 1920 px (9:16)** para **Instagram Stories**.

Interactive web studio to generate and export a **3D ASCII Christmas Tree** with a 5-pointed star, customizable baubles, 3D gift boxes, dual-layer snow, and 3D orbiting names or `@handles` at **1080 × 1920 px (9:16)** for **Instagram Stories**.

---

## Características / Features

- **Resolución exacta Instagram Stories (`1080 × 1920 px`):** Lienzo nativo 9:16 con guías opcionales de zona segura de Instagram (`Zona segura IG`) que no aparecen en el archivo exportado.
- **Motor 3D ASCII a 60 FPS:** Nube de puntos vectorizada con Z-buffer para oclusión realista, animación progresiva de crecimiento y rotación continua.
- **Estrella de 5 puntas y bolitas personalizables:** Elige entre 3 estilos predefinidos (*Clásico cálido*, *Noche dorada*, *Hielo ártico*) o define tus propios 3 colores de bolitas.
- **Nombres / `@arrobas` en órbita 3D:** Cualquier persona puede añadir, quitar o vaciar nombres en tiempo real para verlos girar alrededor del árbol.
- **Título `0` y `1` en arte ASCII:** Encabezado superior generado con fuente bitmap binaria que destella al ritmo de la escena.
- **Exportación directa:** Graba video (`8 s`, `12 s` o `15 s` a 60 fps mediante `MediaRecorder`) o descarga una captura PNG instantánea en `1080 × 1920`.
- **Multidioma (5 idiomas):** Español (`es`), English (`en`), Português (`pt`), 中文 (`zh`) y Français (`fr`).
- **Accesibilidad (WCAG 2.2 AA):** Contraste verificado >= 4.5:1, navegación completa por teclado, regiones `aria-live`, objetivos táctiles de >= 44 px y soporte para `prefers-reduced-motion`.

## Cómo usarlo / Quick Start

No requiere compilación ni dependencias externas.

1. Clona este repositorio o descárgalo:
   ```bash
   git clone https://github.com/SebastianISZ/ascii-christmas-tree-stories.git
   ```
2. Abre `index.html` directamente en Chrome, Edge o Firefox (o sírvelo con cualquier servidor estático local).
3. Selecciona tu idioma arriba a la derecha, añade los nombres o `@arrobas`, ajusta el estilo de bolitas y pulsa **Grabar video** o **Descargar PNG**.

## Estructura del proyecto

- `index.html`: Estructura semántica accesible del estudio.
- `styles.css`: Sistema visual *Estudio nocturno*, diseño responsive y controles táctiles.
- `i18n.js`: Diccionario multidioma (`es`, `en`, `pt`, `zh`, `fr`).
- `tree-engine.js`: Motor 3D ASCII en Canvas 2D (Z-buffer, estrella de 5 puntas, bolitas, regalos, nieve y órbita 3D).
- `app.js`: Controlador de estado, gestor de nombres, exportación PNG/Video y soporte `prefers-reduced-motion`.
- `favicon.svg`: Icono vectorial del proyecto.

## Licencia

Distribuido bajo licencia [MIT](LICENSE).
