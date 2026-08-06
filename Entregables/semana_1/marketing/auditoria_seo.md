# Auditoría SEO y Técnica - NORTE (Sitio Legacy)

Este reporte detalla las carencias del sitio estático actual y establece los requerimientos agnósticos (sin atarse a un stack particular) que el equipo de desarrollo debe cumplir en la nueva versión.

## 🔴 Hallazgos Críticos

### 1. Ausencia de Enrutamiento Individual (URLs)
*   **Problema:** Actualmente, todo el catálogo vive y se renderiza vía JS dentro de `/index.html`. No existen páginas dedicadas por producto.
*   **Impacto SEO:** Imposibilidad de posicionar términos "Long-tail" (ej. "comprar campera rompevientos oversize"). Los usuarios no pueden compartir el link directo de una prenda en redes.
*   **Recomendación:** La nueva arquitectura debe generar **URLs semánticas e individuales** (ej. `/productos/campera-cerro` y `/categorias/camperas`).

### 2. Client-Side Rendering y Motores de Búsqueda
*   **Problema:** El grid de productos es inyectado por una función de JavaScript en el navegador del cliente. Rastreadores (crawlers) menos sofisticados solo leen un `div` vacío y no ven el inventario.
*   **Recomendación:** El nuevo framework a elegir DEBE soportar **Server-Side Rendering (SSR)** o **Static Site Generation (SSG)** para devolver el HTML con los productos ya incrustados en la primera carga.

## 🟠 Hallazgos de Nivel Medio

### 3. Metadatos y Social Sharing (Open Graph)
*   **Problema:** Solo existe un `<title>` global. No hay meta-descripciones ni etiquetas de Open Graph (`og:image`, `og:title`). Cuando se comparte el sitio actual por WhatsApp, no se genera una previsualización atractiva.
*   **Recomendación:** Implementar una gestión dinámica del `<head>`. Cada página de producto debe tener su propio título, descripción única e imagen configurada para Open Graph.

### 4. Jerarquía de Encabezados (Headings)
*   **Problema:** El sitio actual usa `<h3>` para los títulos de productos sin tener coherencia estructural.
*   **Recomendación:** Establecer una jerarquía semántica:
    *   Un único `<h1>` por página (El nombre de la marca en la Home, o el Nombre de la prenda en la página de detalle).
    *   Uso de `<h2>` para secciones principales (Catálogo, Productos Similares, etc).
