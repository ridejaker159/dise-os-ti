# TECHNOLOGICAL IMPERIUS — Diseños y Sistemas
## Documentación Técnica del Sitio Web

---

## 1. Estructura del Proyecto

```
WEB DISEÑOS/
├── index.html              # Página principal HTML
├── css/
│   ├── styles.css          # Hoja de estilos principal (design tokens, componentes)
│   └── animations.css      # Keyframes y clases de animación
├── js/
│   ├── main.js             # Funcionalidad principal (App object)
│   └── animations.js       # Efectos visuales (Effects object)
├── img/                    # Carpeta para imágenes y recursos gráficos
│   └── .gitkeep
└── docs/
    └── DOCUMENTACION.md    # Este archivo
```

---

## 2. Tecnologías Utilizadas

| Tecnología | Uso | Versión/Fuente |
|---|---|---|
| **HTML5** | Estructura semántica del sitio | Estándar |
| **CSS3** | Estilos, layout, animaciones | Custom Properties + Flexbox + Grid |
| **JavaScript ES6+** | Interactividad y efectos | Vanilla JS (sin frameworks) |
| **Google Fonts** | Tipografías | Space Grotesk, Inter, Manrope |
| **Material Symbols** | Iconografía | Google Fonts CDN |

> **Nota:** No se utiliza ningún framework CSS (Bootstrap, Tailwind) ni JS (React, Vue). Todo es código vanilla para máximo rendimiento y control.

---

## 3. Sistema de Diseño (Design Tokens)

Los tokens de diseño están definidos como CSS Custom Properties en `:root` dentro de `css/styles.css`.

### 3.1 Paleta de Colores

| Token | Valor | Uso |
|---|---|---|
| `--color-primary` | `#4f7df9` | Azul principal, CTAs, links |
| `--color-secondary` | `#9b6dff` | Violeta, invitaciones, acentos |
| `--color-gold` | `#d4a017` | Dorado, promociones, sistemas |
| `--color-accent-green` | `#22c55e` | Verde, WhatsApp, badges gratis |
| `--color-bg` | `#06060b` | Fondo principal (negro profundo) |
| `--color-surface` | `#0c0c14` | Superficies elevadas |
| `--color-text` | `#f0eef8` | Texto principal |
| `--color-text-secondary` | `#9d9baa` | Texto secundario |

### 3.2 Tipografías

| Fuente | Variable | Uso |
|---|---|---|
| **Space Grotesk** | `--font-headline` | Títulos y encabezados |
| **Inter** | `--font-body` | Texto de cuerpo |
| **Manrope** | `--font-label` | Etiquetas y badges |

### 3.3 Espaciado y Radios

| Token | Valor |
|---|---|
| `--section-padding` | `clamp(4rem, 8vw, 8rem)` |
| `--container-max` | `1280px` |
| `--radius-sm` | `0.5rem` |
| `--radius-md` | `1rem` |
| `--radius-lg` | `1.5rem` |
| `--radius-xl` | `2rem` |
| `--radius-2xl` | `2.5rem` |

---

## 4. Arquitectura CSS

### 4.1 Archivo `css/styles.css`

Contiene todos los estilos del sitio organizados en secciones:

1. **Design Tokens** — Variables CSS globales
2. **Reset / Base** — Normalización y estilos base
3. **Layout** — `.container`, `.section`, grid systems
4. **Glassmorphism** — `.glass`, `.glass-light` con backdrop-filter
5. **Navbar** — Navegación fija con auto-hide en scroll
6. **Hero** — Sección principal con grid de tarjetas
7. **Service Cards** — Tarjetas de servicios con hover effects
8. **Pricing Cards** — Tarjetas de precios con plan destacado (`.featured`)
9. **System Cards** — Tarjetas de sistemas avanzados
10. **Featured Product** — Producto estrella (Video Invitación)
11. **Promos Grid** — Grid de promociones
12. **Steps** — Sección "Cómo Funciona"
13. **Testimonials** — Tarjetas de testimonios
14. **CTA Section** — Llamada a la acción final
15. **Footer** — Pie de página
16. **WhatsApp Float** — Botón flotante de WhatsApp
17. **Utilities** — Clases utilitarias de color, fondo, etc.

### 4.2 Archivo `css/animations.css`

Contiene todas las animaciones y keyframes:

- `@keyframes fadeInUp` — Aparición desde abajo
- `@keyframes float` — Efecto flotante suave
- `@keyframes pulseGlow` — Pulso de brillo
- `@keyframes gradientShift` — Movimiento de gradiente
- `@keyframes shimmer` — Efecto brillo deslizante
- `@keyframes rotate` — Rotación continua
- `@keyframes slideInLeft/Right` — Deslizamiento lateral
- `@keyframes scaleIn` — Escalado de entrada
- `@keyframes bounce` — Rebote
- `@keyframes typing` — Efecto máquina de escribir
- Clases de stagger (`.stagger-1` a `.stagger-6`)
- Cursor personalizado
- Page loader
- Soporte `prefers-reduced-motion`

---

## 5. Arquitectura JavaScript

### 5.1 Archivo `js/main.js` — Objeto `App`

```javascript
App = {
    init()                // Inicialización general
    navbar()              // Scroll effect + auto-hide
    mobileMenu()          // Toggle menú móvil
    smoothScroll()        // Scroll suave para links internos
    activeNavHighlight()  // Resaltado de sección activa en nav
    magneticButtons()     // Efecto magnético en botones
    counterAnimation()    // Animación de números (data-count)
    lazyImages()          // Lazy loading de imágenes
}
```

### 5.2 Archivo `js/animations.js` — Objeto `Effects`

```javascript
Effects = {
    init()                // Inicialización de efectos
    revealOnScroll()      // IntersectionObserver para .reveal-up
    particles()           // Sistema de partículas animadas
    customCursor()        // Cursor personalizado (dot + ring)
    pageLoader()          // Animación del loader
    tiltCards()           // Efecto 3D tilt en tarjetas
}
```

---

## 6. Componentes HTML

### 6.1 Clases Principales

| Clase | Descripción |
|---|---|
| `.glass` | Panel con glassmorphism (blur + borde semitransparente) |
| `.service-card` | Tarjeta de servicio con hover effect |
| `.pricing-card` | Tarjeta de precio con variante `.featured` |
| `.system-card` | Tarjeta de sistema con grid de características |
| `.testimonial-card` | Tarjeta de testimonio con estrellas |
| `.promo-card` | Tarjeta de promoción |
| `.btn` | Botón base |
| `.btn-primary` | Botón azul principal |
| `.btn-secondary` | Botón violeta secundario |
| `.btn-outline` | Botón con borde |
| `.btn-whatsapp` | Botón verde de WhatsApp |
| `.reveal-up` | Animación de revelación al hacer scroll |
| `.tilt-card` | Efecto 3D tilt al pasar el mouse |
| `.magnetic-button` | Efecto magnético en hover |

### 6.2 Atributos Data

| Atributo | Uso |
|---|---|
| `data-count` | Número objetivo para animación de contador |
| `data-suffix` | Sufijo del contador (ej: "+") |

---

## 7. Secciones del Sitio

1. **Hero** (`#inicio`) — Presentación principal con CTA
2. **Marketing Digital** (`#marketing`) — Pack Emprendedor, Branding, Página Web
3. **Invitaciones** (`#invitaciones`) — Planes Básico/Standard/Premium + Video Invitación
4. **Sistemas** (`#sistemas`) — Sistema de Pedidos + Carta Virtual
5. **Promociones** (`#promos`) — Ofertas de lanzamiento
6. **Cómo Funciona** — 3 pasos
7. **Testimonios** — Reseñas de clientes
8. **CTA Final** (`#contacto`) — Llamada a la acción con WhatsApp
9. **Footer** — Información de la empresa y enlaces

---

## 8. Personalización

### 8.1 Cambiar Colores

Editar las variables CSS en `css/styles.css` dentro de `:root`:

```css
:root {
    --color-primary: #TU_COLOR;
    --color-primary-rgb: R, G, B;  /* Importante: valores RGB separados */
}
```

### 8.2 Cambiar Número de WhatsApp

Buscar y reemplazar `51999999999` en `index.html` por el número real con código de país (sin +, sin espacios).

### 8.3 Agregar Nuevas Secciones

1. Crear la estructura HTML en `index.html` dentro de un `<section class="section">`
2. Agregar `reveal-up` a los elementos que quieres animar
3. Los estilos se heredan automáticamente del sistema de diseño

### 8.4 Cambiar Fuentes

Actualizar el link de Google Fonts en `index.html` y las variables en `css/styles.css`:

```css
--font-headline: 'Nueva Fuente', sans-serif;
```

---

## 9. Rendimiento

### Optimizaciones Implementadas

- **Sin frameworks pesados** — Todo vanilla CSS/JS
- **Backdrop-filter** con fallback
- **IntersectionObserver** para animaciones (no scroll events)
- **RequestAnimationFrame** para partículas y scroll handling
- **Lazy loading** de imágenes
- **Reduced motion** — Respeta `prefers-reduced-motion`
- **CSS Custom Properties** — Cambios centralizados sin duplicación

---

## 10. Compatibilidad de Navegadores

| Navegador | Soporte |
|---|---|
| Chrome 80+ | Completo |
| Firefox 80+ | Completo |
| Safari 14+ | Completo |
| Edge 80+ | Completo |
| iOS Safari 14+ | Completo |
| Android Chrome | Completo |

> **Nota:** `backdrop-filter` puede no funcionar en Firefox versiones antiguas. Se incluye fallback con fondo sólido.

---

## 11. Despliegue

### Opción 1: Hosting Estático (Recomendado)
- Subir todos los archivos a cualquier hosting (Netlify, Vercel, GitHub Pages)
- No requiere servidor backend ni base de datos

### Opción 2: Servidor Tradicional
- Subir por FTP a hosting compartido (Apache/Nginx)
- Configurar HTTPS para seguridad

### Archivos Necesarios
```
index.html
css/styles.css
css/animations.css
js/main.js
js/animations.js
img/ (con imágenes si las hay)
```

---

## 12. Mantenimiento

### Agregar Nuevos Servicios
1. Copiar un bloque `.service-card` existente en `index.html`
2. Modificar el icono, título, descripción y lista de características
3. Agregar clase `reveal-up` para animación

### Modificar Precios
- Buscar los planes en la sección `#invitaciones`
- Editar los valores `S/XX` en las clases `.old-price` y `.current-price`

### Agregar Testimonios
- Copiar un bloque `.testimonial-card` existente
- Modificar texto, nombre, rol e iniciales del avatar

---

**Última actualización:** 2025  
**Autor:** Technological Imperius — Diseños y Sistemas
