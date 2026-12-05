# ASCII Christmas Tree Story Studio

[![Live Demo](https://img.shields.io/badge/Demo_Online-GitHub_Pages-F2A33A?style=for-the-badge)](https://sebastianisz.github.io/ascii-christmas-tree-stories/)
![Resolution](https://img.shields.io/badge/Instagram_Stories-1080x1920_(9%3A16)-8FCB7A?style=for-the-badge)
![Frame Rate](https://img.shields.io/badge/Canvas-60_FPS-8FCB7A?style=for-the-badge)
![Languages](https://img.shields.io/badge/i18n-ES%20%7C%20EN%20%7C%20PT%20%7C%20ZH%20%7C%20FR-5CC8D6?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/WCAG_2.2-AA-F3EDE4?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-B5AA9B?style=for-the-badge)

**Abrir ahora / Live App:** https://sebastianisz.github.io/ascii-christmas-tree-stories/

**Idiomas / Languages:** [Español](#español) | [English](#english) | [Português](#português) | [中文](#中文) | [Français](#français)

---

## Español

### Concepto y propósito

**ASCII Christmas Tree Story Studio** es una aplicación web interactiva diseñada para crear y exportar animaciones navideñas en **arte ASCII 3D** con las dimensiones exactas de **Instagram Stories (`1080 × 1920 px`, relación `9:16`)**.

La idea central es combinar la estética de programación creativa en terminal (árboles 3D generados por código con caracteres ASCII y título binario de `0` y `1`) con una mesa de edición accesible en el navegador para que cualquier persona —sin instalar Python ni editar código— pueda escribir sus propios nombres o `@arrobas`, personalizar los colores de las bolitas de Navidad y exportar el video o imagen listo para compartir.

### Cómo funciona por dentro

1. **Motor 3D ASCII en Canvas 2D (`tree-engine.js`):**
   - Genera una nube de puntos 3D (cono interior oscuro para oclusión, tronco, follaje por niveles, guirnalda en espiral, bolitas con casquillo y brillo especular, regalitos 3D con lazo y suelo nevado en perspectiva).
   - Proyecta los puntos en perspectiva sobre una grilla monoespaciada usando un **Z-buffer** para que las ramas y adornos traseros queden correctamente ocultos detrás del árbol.
   - Renderiza en dos pasadas (elementos sin brillo y elementos luminosos) para sostener **60 FPS** fluidos.
2. **Estrella de 5 puntas y título binario `0`/`1`:**
   - La cima del árbol dibuja una estrella geométrica de cinco puntas rellena con caracteres ASCII (`*`, `+`, `@`) y un halo circular suave con entrada *ease-out*.
   - El título superior (por ejemplo, `FELIZ NAVIDAD`) se construye con una fuente bitmap de `5 × 7` formada por unos y ceros que alternan suavemente.
3. **Nombres y `@arrobas` en órbita 3D:**
   - Cada nombre añadido gira en órbita alrededor del árbol: se atenúa y pasa detrás cuando está en la cara posterior, y recupera brillo, borde y escala al pasar por el frente.
4. **Exportación directa (`app.js`):**
   - **Video (`60 fps`):** Captura el lienzo limpio `1080 × 1920` mediante `canvas.captureStream(60)` y `MediaRecorder` (`8 s`, `12 s` o `15 s`).
   - **Imagen (`PNG`):** Descarga instantánea en `1080 × 1920` con opción de **Pausar / Reanudar** para elegir el cuadro exacto.
   - **Guías de zona segura IG:** Superposición opcional en la vista previa para comprobar que ni el título ni el árbol queden tapados por la interfaz de Instagram (no se incluye en el archivo exportado).

### Cómo usarlo

1. Clona el repositorio o descarga los archivos:
   ```bash
   git clone https://github.com/SebastianISZ/ascii-christmas-tree-stories.git
   ```
2. Abre `index.html` en Chrome, Edge o Firefox (no requiere servidor ni instalación de paquetes).
3. Elige tu idioma en el selector superior, añade los nombres o `@arrobas`, selecciona un estilo (*Clásico cálido*, *Noche dorada*, *Hielo ártico* o *Personalizar colores de bolitas*) y pulsa **Grabar video** o **Descargar PNG**.

---

## English

### Concept and Purpose

**ASCII Christmas Tree Story Studio** is an interactive web application built to design and export **3D ASCII-art Christmas animations** sized natively for **Instagram Stories (`1080 × 1920 px`, `9:16` aspect ratio)**.

The core concept blends creative-coding terminal aesthetics (3D code-rendered ASCII trees and a binary `0`/`1` header) with an accessible browser studio so anyone—without installing Python or touching code—can type custom names or `@handles`, customize bauble colors, and export a ready-to-post video or PNG.

### How It Works

1. **60 FPS 3D ASCII Engine (`tree-engine.js`):**
   - Builds a 3D point cloud (dark inner occlusion cone, trunk, layered pine branches, spiral garland, baubles with golden caps and specular glints, 3D gift boxes with ribbons, and a perspective snowy ground).
   - Projects 3D points onto a monospace character grid using a **Z-buffer** so rear branches stay properly occluded.
   - Uses a two-pass Canvas 2D renderer (non-glowing vs. glowing points) to maintain smooth **60 FPS** playback and recording.
2. **5-Pointed ASCII Star & Binary `0`/`1` Title:**
   - Renders a 5-pointed star silhouette filled with ASCII glyphs (`*`, `+`, `@`) and a circular ease-out glow halo at the apex.
   - Draws the upper title using a `5 × 7` binary bitmap font made of shimmering `0`s and `1`s.
3. **3D Orbiting Names & `@handles`:**
   - Names added by the user orbit around the tree in 3D space—dimming smoothly behind the branches and glowing in the foreground.
4. **Direct Export & Accessibility (`app.js`, `i18n.js`):**
   - Export `8 s`, `12 s`, or `15 s` videos at `1080 × 1920` (60 fps via `MediaRecorder`) or instant `1080 × 1920` PNG frames.
   - Includes optional Instagram UI safe-zone guides, 5 languages, WCAG 2.2 AA contrast (>= 4.5:1), full keyboard navigation, and `prefers-reduced-motion` support.

### Quick Start

1. Clone or download the repository:
   ```bash
   git clone https://github.com/SebastianISZ/ascii-christmas-tree-stories.git
   ```
2. Open `index.html` in Chrome, Edge, or Firefox (zero build steps or dependencies).
3. Select your language, add names or `@handles`, choose a preset or custom bauble colors, and click **Record video** or **Download PNG**.

---

## Português

### Conceito e propósito

**ASCII Christmas Tree Story Studio** é uma aplicação web interativa para criar e exportar animações natalinas em **arte ASCII 3D** nas medidas exatas do **Instagram Stories (`1080 × 1920 px`, proporção `9:16`)**.

O objetivo é unir a estética de programação criativa em terminal (árvore 3D em ASCII e título binário com `0` e `1`) a um estúdio visual acessível no navegador, permitindo que qualquer pessoa adicione nomes ou `@arrobas`, personalize as cores das bolas de Natal e exporte o vídeo ou imagem pronto para publicar.

### Como funciona

1. **Motor 3D ASCII a 60 FPS (`tree-engine.js`):** Gera nuvem de pontos 3D com cone interno escuro para oclusão (Z-buffer), galhos em camadas, guirlanda em espiral, bolas com brilho, presentes 3D na base e neve em duas camadas de profundidade.
2. **Estrela de 5 pontas e título `0`/`1`:** Estrela geométrica preenchida com caracteres ASCII (`*`, `+`, `@`) e halo circular suave; título superior em fonte bitmap binária.
3. **Nomes em órbita 3D:** Os nomes adicionados giram ao redor da árvore, passando atrás com menor opacidade e destacando-se na frente.
4. **Exportação direta:** Gravação de vídeo (`8 s`, `12 s` ou `15 s` em `1080 × 1920` a 60 fps) ou download instantâneo em PNG, com guias opcionais de zona segura do Instagram e acessibilidade WCAG 2.2 AA.

### Como usar

1. Clone o repositório e abra `index.html` no Chrome, Edge ou Firefox (sem dependências).
2. Escolha o idioma no topo, adicione os nomes ou `@arrobas`, personalize as cores das bolas e clique em **Gravar vídeo** ou **Baixar PNG**.

---

## 中文

### 概念与用途

**ASCII Christmas Tree Story Studio** 是一个交互式网页工作室，用于生成并导出适配 **Instagram 快拍尺寸 (`1080 × 1920 px`, `9:16`)** 的 **3D ASCII 字符圣诞树** 动画。

它将终端创意编程美学（代码生成的 3D 字符圣诞树与 `0`/`1` 二进制点阵标题）带入浏览器界面，无需安装 Python 或修改代码，任何人都可以自由添加名字或 `@账号`、自定义彩球颜色，并一键导出高清视频或 PNG 图片。

### 工作原理

1. **60 FPS 3D ASCII 引擎 (`tree-engine.js`)：** 构建包含暗色内部遮挡圆锥（Z-buffer 深度消隐）、多层松枝、螺旋彩带、高光彩球、3D 礼盒和双层雪花的 3D 点云，并通过双通道渲染保持 60 FPS 流畅运行。
2. **五角星与 `0`/`1` 二进制标题：** 树顶渲染由 `*`、`+`、`@` 组成的五角星及柔和圆形光晕；顶部标题采用 `5 × 7` 二进制点阵字体动态闪烁。
3. **3D 环绕名字：** 用户添加的名字或 `@账号` 会围绕圣诞树进行 3D 轨道旋转，经过树后时自动变暗，经过树前时高亮显示。
4. **直接导出与无障碍支持：** 支持 `1080 × 1920`（60 fps）视频录制（8 秒 / 12 秒 / 15 秒）与 PNG 导出，内置 Instagram 安全区参考线、5 种语言切换及 `prefers-reduced-motion` 支持。

### 快速开始

1. 克隆仓库后直接在 Chrome、Edge 或 Firefox 中打开 `index.html`（无需构建或安装依赖）。
2. 在右上角选择语言，添加名字或 `@账号`，挑选预设主题或自定义彩球颜色，点击 **录制视频** 或 **下载 PNG** 即可。

---

## Français

### Concept et objectif

**ASCII Christmas Tree Story Studio** est une application web interactive conçue pour créer et exporter des animations de Noël en **art ASCII 3D** au format exact des **Instagram Stories (`1080 × 1920 px`, ratio `9:16`)**.

Le projet associe l’esthétique du *creative coding* en terminal (sapin 3D en ASCII et titre binaire `0`/`1`) à un studio web accessible permettant à chacun d’ajouter des noms ou `@pseudos`, de personnaliser les couleurs des boules et d’exporter directement en vidéo ou PNG.

### Fonctionnement

1. **Moteur 3D ASCII à 60 FPS (`tree-engine.js`) :** Nuage de points 3D avec cône d’occlusion interne (Z-buffer), branches superposées, guirlande en spirale, boules lumineuses, cadeaux 3D et neige sur deux plans de profondeur.
2. **Étoile à 5 branches et titre `0`/`1` :** Étoile géométrique remplie de glyphes ASCII (`*`, `+`, `@`) avec halo circulaire progressif ; titre supérieur en police bitmap binaire.
3. **Noms en orbite 3D :** Les noms saisis orbitent autour du sapin en profondeur 3D.
4. **Exportation directe et accessibilité :** Enregistrement vidéo `1080 × 1920` à 60 fps (`8 s`, `12 s`, `15 s`) ou capture PNG, guides de zone sûre Instagram, 5 langues et conformité WCAG 2.2 AA.

### Démarrage rapide

1. Clonez le dépôt et ouvrez `index.html` dans Chrome, Edge ou Firefox (aucune dépendance requise).
2. Choisissez votre langue, ajoutez des noms ou `@pseudos`, personnalisez les boules et cliquez sur **Enregistrer vidéo** ou **Télécharger PNG**.

---

## Estructura del repositorio / Repository Structure

- `index.html`: Estructura HTML semántica y accesible / Semantic accessible HTML.
- `styles.css`: Sistema visual *Estudio nocturno*, diseño responsive y controles táctiles / Night-studio UI tokens and responsive layout.
- `i18n.js`: Diccionario multidioma (`es`, `en`, `pt`, `zh`, `fr`) / 5-language dictionary.
- `tree-engine.js`: Motor 3D ASCII en Canvas 2D a 60 FPS / 60 FPS Canvas 2D ASCII engine.
- `app.js`: Gestor de nombres, temas, exportación PNG/Video y accesibilidad / State controller and export logic.
- `favicon.svg`: Icono vectorial / Vector icon.
- `DESIGN.md`: Especificación de diseño y tokens / Design specification and tokens.

## Licencia / License

[MIT](LICENSE)
