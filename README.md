# GESTIONNA – Creative Lab | Landing Page

## 🎨 Información del Proyecto

| Propiedad | Valor |
|-----------|-------|
| **Marca** | GESTIONNA – Creative Lab |
| **Tagline** | Más de 12 años transformando procesos, marcas y estrategias digitales en resultados reales. |
| **Sector** | Consultoría Estratégica · Marketing Digital · Transformación Digital |
| **Color Principal** | `#C8A79A` (Beige/Terracota) |
| **Tipo** | Corporativa |

---

## 📁 Estructura de Archivos

```
GESTIONNA/
├── index.html          # Estructura HTML completa (9 secciones)
├── styles.css          # Sistema de diseño + animaciones + responsive
├── script.js           # Interacciones JS: partículas, flip cards, contadores
├── README.md           # Este archivo
└── images/
    ├── logo.png        # Logo generado con IA ✅
    ├── hero_visual.png # 
    ├── service_1.png   # 
    ├── service_2.png   # 
    ├── service_3.png   # 
    ├── service_4.png   # 
    ├── service_5.png   # 
    └── service_6.png   # 
```

---

## 🎨 Paleta de Colores

| Variable | Valor | Uso |
|----------|-------|-----|
| `--primary-500` | `#C8A79A` | Color base principal |
| `--primary-400` | `#D4AD9E` | Hover states, textos destacados |
| `--primary-300` | `#D8B8A8` | Títulos de tarjetas |
| `--primary-700` | `#A07A6A` | Gradientes profundos |
| `--bg-primary` | `#000000` | Fondo base |
| `--bg-secondary` | `#09090B` | Fondo secciones alternas |
| `--bg-tertiary` | `#18181B` | Fondo de cards |

---

## ✅ Secciones Incluidas

1. **Navbar** – Sticky con blur al scroll + menú hamburguesa mobile
2. **Hero** – Título, subtítulo, stats animados, esfera 3D CSS con anillos giratorios
3. **Social Proof** – Logostrip de clientes
4. **Servicios** – 6 flip cards interactivas (hover = flip, tap en mobile)
5. **Resultados** – Grid de métricas + caso de éxito destacado
6. **Nosotros** – Descripción, pilares, esfera con logo
7. **Proceso** – 4 pasos con números grandes
8. **Testimonios** – 3 cards con glassmorphism
9. **CTA Final** – Con glow effect + footer completo

---

## 🖼️ Agregar Imágenes de Servicios

Los fondos de las flip cards son actualmente **gradientes CSS premium** con la paleta terracota. Para agregar imágenes reales:

1. Coloca las imágenes en `images/service_1.png` ... `service_6.png`
2. En `styles.css`, reemplaza los estilos `.sv-1` ... `.sv-6`:

```css
/* Reemplazar .sv-1 por: */
.sv-1 {
    background: url('../images/service_1.png') center/cover;
}
```

---

## ⚡ Características Técnicas

- **Sin dependencias externas** (0 librerías JS)
- **Fuentes:** Plus Jakarta Sans + Inter (Google Fonts)
- **Animaciones:** CSS puro + Intersection Observer API
- **Flip cards:** CSS 3D transform + JS para mobile tap
- **Contadores:** requestAnimationFrame con ease-out-cubic
- **Responsive:** 4 breakpoints (1440px, 1100px, 900px, 768px, 480px)
- **Accesibilidad:** `aria-label`, `tabindex`, `prefers-reduced-motion`

---

## 📞 Personalización Rápida

Para cambiar el color principal, reemplaza en `styles.css`:
```css
--primary-500: #C8A79A;   /* Tu nuevo color base */
--primary-rgb: 200, 167, 154;  /* RGB del nuevo color */
```

Para cambiar métricas del hero, edita en `index.html`:
```html
<span class="stat-number" data-target="12">0</span>
<span class="stat-number" data-target="200">0</span>
<span class="stat-number" data-target="8">0</span>
```

---
