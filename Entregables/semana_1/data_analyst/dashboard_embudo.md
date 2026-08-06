# Entregable E30 - Estructura del Dashboard (NORTE)

Este documento define la estructura analítica final que se visualiza de forma interactiva en los archivos `dashboard_real.html` y el mockup `dashboard_embudo.html`.

## 1. Menú de Vistas (Sidebar)

1. **Principal (Dashboard):** Visión macro del negocio. Contiene KPIs globales, gráficos de embudo y cruces de tráfico vs conversión.
2. **E-commerce:** Rendimiento financiero, rentabilidad por prenda, "Best Sellers" e ingresos brutos cruzados con el control de inventario.
3. **Conversiones:** Desglose del embudo a nivel granular, abandono por paso exacto y modelos de atribución de campañas (Marketing ROI).
4. **Audiencia:** Demografía, análisis de dispositivos (Mobile vs Desktop) y retención (clientes nuevos vs recurrentes).

## 2. KPIs Críticos (Vista Principal)

- **Ingresos Totales:** Facturación bruta con indicador de crecimiento vs semana anterior.
- **Tasa de Conversión Global:** Porcentaje de sesiones que culminan en venta exitosa.
- **Abandono de Carrito (Drop-off):** KPI de alerta (rojo si supera 65%). 
  - *Fórmula:* `[ 1 - ( Sesiones con begin_checkout / Sesiones con add_to_cart ) ] * 100`.
- **Sesiones Activas:** Tráfico general semanal.

## 3. Módulos Gráficos

- **Embudo de Conversión (Flujo de Checkout):** Visualización de las 4 etapas críticas (`view_item_list` -> `view_item` -> `add_to_cart` -> `begin_checkout`), midiendo la tasa de retención entre cada una.
- **Interés por Categoría:** Gráfico de dona (`Doughnut Chart`) que divide las visualizaciones de PDP entre las principales categorías (Remeras, Buzos, Pantalones).
- **Tráfico vs Añadidos al Carrito:** Gráfico de áreas y líneas superpuestas para evaluar si un aumento de tráfico se correlaciona con la intención real de compra durante la semana.

## 4. Insights de IA (Automatización Analítica)

El dashboard cuenta con un panel que cruzará dimensiones automáticamente para sugerir accionables. Ejemplo: Alertar si la fricción en Mobile sube excesivamente después de las 20:00hs.

## 5. Filtros Globales (Dimensiones)

Toda la vista permite filtrar dinámicamente por:
- **Dispositivo (Mobile vs Desktop)**
- **Categoría de Producto (`item_category`)**
- **Horario y Rango de Fechas**
