# DESIGN.md — Estudio de Historia Navideña ASCII (1080x1920)

## 1. Brief
- **Sujeto:** Estudio web para generar y exportar una animación 3D en arte ASCII de un árbol de Navidad con bolitas, regalitos y nombres personalizados en formato exacto de Historia de Instagram (`1080 x 1920 px`, relación `9:16`).
- **Persona usuaria:** Creador que quiere personalizar los nombres y detalles visuales del árbol en el navegador y exportar el video o imagen lista para subir a Instagram Stories.
- **Tarea principal:** Personalizar la lista de nombres, ajustar densidad de bolitas/regalitos, previsualizar en `9:16` y exportar la Historia en `1080 x 1920 px` (video o PNG).
- **Dispositivo principal:** Escritorio y móvil (responsive mobile-first; vista previa proporcional `9:16` sin desbordes en `375 px`, `768 px` y `1280 px`).
- **Modo de trabajo (`direccion-visual-propia`):** **Vivir una experiencia** (el lienzo `1080 x 1920` del árbol ASCII 3D es el foco protagonista; los controles laterales operan como mesa de edición discreta).
- **Tono (3 adjetivos):** Nocturno, artesanal, preciso.
- **Antitono (3 adjetivos):** Recargado, corporativo, genérico.
- **Restricciones:** Cero emojis en interfaz o código; contraste WCAG 2.2 AA (>= 4,5:1); sin dependencias externas ni CDN; soporte para `prefers-reduced-motion`; manejo explícito de lista vacía y nombres largos (hasta 40 caracteres).

## 2. Dirección visual elegida y descartadas
- **Elegida:** **9. Estudio nocturno** (de `Biblioteca de Direcciones Visuales con Tokens`). Fondo marrón casi negro (`#14110F`), superficie de edición (`#1E1A17`), acento ámbar cálido (`#F2A33A`), tinta crema (`#F3EDE4`) y datos luminosos (`#5CC8D6`, `#F07A62`, `#A99BE0`, `#8FCB7A`). Encaja con un estudio creativo nocturno donde el árbol luminoso sobre negro profundo necesita máximo protagonismo sin deslumbrar.
- **Descartadas:**
  1. **1. Libro mayor:** Pensada para tablas financieras diurnas en papel verdoso; incompatible con una experiencia visual navideña nocturna.
  2. **8. Cuaderno de color:** Fondo crema claro que compite con el lienzo oscuro del árbol ASCII y rompe la atmósfera de estudio nocturno.

## 3. Palancas de riqueza visual aplicadas (5+)
1. **Paleta de datos propia:** Bolitas, guirnaldas y regalitos usan colores luminosos calibrados sobre `#0A0908` y `#14110F`.
2. **Movimiento con función:** Crecimiento progresivo del árbol (`grow_time`), rotación continua en 3D con oclusión por cono interior, caída de nieve y parpadeo de luces; desactivable con `prefers-reduced-motion`.
3. **Iconos con función:** Familia única SVG de trazo `1.75` para acciones de exportar, grabar, reiniciar, añadir y eliminar nombres.
4. **Estados con personalidad:** Indicador de grabación con temporizador `tabular-nums`, estado vacío claro cuando no hay nombres, confirmación de descarga y aviso si el navegador no soporta grabación de video.
5. **Profundidad suave:** Dos niveles de superficie (`#14110F` y `#1E1A17`) separados por tono, más marco sutil alrededor del lienzo `9:16` simulando la proporción real de Instagram Stories.

## 4. Tokens
| Rol | Valor | Contraste verificado |
| :--- | :--- | :--- |
| Fondo (`--bg`) | `#14110F` | base |
| Superficie (`--surface`) | `#1E1A17` | base |
| Superficie elevada (`--surface-2`) | `#28231F` | base |
| Tinta principal (`--ink`) | `#F3EDE4` | `16.16:1` sobre fondo / `14.85:1` sobre superficie |
| Tinta suave (`--ink-muted`) | `#B5AA9B` | `8.23:1` sobre fondo / `7.56:1` sobre superficie |
| Acento ámbar (`--accent`) | `#F2A33A` | `8.29:1` sobre superficie / tinta `#14110F` sobre acento `9.02:1` |
| Error (`--error`) | `#FF8A80` | `7.57:1` sobre superficie |
| Éxito (`--success`) | `#8FCB7A` | `9.04:1` sobre superficie |
| Borde de control (`--border-ctl`) | `#8A7F72` | `4.41:1` sobre superficie |
| Tipografía UI | `system-ui, -apple-system, 'Segoe UI', sans-serif` | Local del sistema (sin CDN) |
| Tipografía ASCII Canvas | `'Cascadia Mono', 'Consolas', 'Courier New', monospace` | Local del sistema (sin CDN) |
| Radios | `14px` contenedores, `8px` controles, `999px` pastillas | — |

## 5. Composición
- **Escritorio (>= 960 px):** Dos columnas: a la izquierda el escenario con el lienzo `1080 x 1920` escalado proporcionalmente (`9:16`) y su barra de estado (`1080 x 1920 · 30 fps`); a la derecha el panel de edición (nombres, dedicatoria, ajustes del árbol, exportación).
- **Móvil (< 960 px):** Una columna: arriba la vista previa `9:16` centrada (`max-height: 68svh`) con acceso rápido a grabar/descargar, y debajo los controles apilados con objetivos táctiles de al menos `44 px`.
