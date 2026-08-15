# Darling — Joyería de lujo (Proyecto Final, Opción B)

Sitio funcional en HTML, CSS y JavaScript puro (sin frameworks), a partir del
diseño de referencia en Visily. El catálogo de productos y el carrito viven
en `localStorage`; no hay backend.

## Cómo abrir el proyecto

El proyecto usa **módulos ES** (`import`/`export`), así que **no funciona
abriendo el `index.html` con doble clic** (los navegadores bloquean módulos
sobre `file://`). Hay que servirlo con un servidor local:

- **VS Code**: extensión *Live Server* → clic derecho en `index.html` →
  "Open with Live Server".
- **Terminal** (con Python instalado):
  ```bash
  python3 -m http.server 8080
  ```
  y abrir `http://localhost:8080` en el navegador.

## Estructura del proyecto

```
darling/
├─ index.html                 → Homepage
├─ productos.html              → Product Listing
├─ colecciones.html            → Collection Listing
├─ coleccion-detalle.html      → Collection Details (bonus)
├─ producto.html                → Product Details
├─ carrito.html                 → Checkout - Cart
├─ metodo-pago.html            → Checkout - Payment Method (bonus, simulado)
├─ pago-exitoso.html           → Payment Success
├─ about.html                   → About Us
├─ contacto.html                → Contact Us
├─ admin.html                   → Panel de administración
├─ css/
│  └─ style.css                → Todos los estilos (variables de color, layout, responsive)
├─ img/                         → (no se usan imágenes reales; los productos
│                                  usan un ícono/emoji + gradiente como placeholder
│                                  visual, definido en cada producto)
└─ js/
   ├─ data.js                   → Catálogo base de productos y colecciones (arreglo de objetos)
   ├─ storage.js                → Wrapper genérico de localStorage (get/set/delete)
   ├─ catalogo.js                → Combina catálogo base + productos de admin
   ├─ carrito.js                 → Lógica del carrito (agregar, quitar, subtotal, etc.)
   ├─ ui.js                      → Funciones que crean tarjetas de producto/colección (DOM)
   ├─ layout.js                  → Inyecta el header y footer comunes + badge del carrito
   └─ pages/
      ├─ home.js
      ├─ productos.js
      ├─ colecciones.js
      ├─ coleccion-detalle.js
      ├─ producto.js
      ├─ carrito.js
      ├─ metodo-pago.js
      └─ admin.js
```

### Por qué está dividido así (arquitectura modular)

Cada archivo tiene una sola responsabilidad y no sabe nada de las demás capas:

- **`data.js`** es la única fuente de verdad del catálogo base. No se edita en
  tiempo de ejecución.
- **`storage.js`** no sabe qué es un "producto" o un "carrito": solo guarda y
  lee JSON en `localStorage`. Si el día de mañana se cambia de mecanismo de
  persistencia, es el único archivo que hay que tocar.
- **`catalogo.js`** combina `data.js` (fijo) con los productos agregados desde
  `admin.html` (guardados en `localStorage`). Todas las páginas leen productos
  a través de este archivo, nunca directamente de `data.js`.
- **`carrito.js`** contiene toda la lógica de negocio del carrito (agregar,
  quitar, cambiar cantidad, calcular subtotal). No toca el DOM.
- **`ui.js`** solo crea elementos HTML reutilizables (tarjeta de producto,
  tarjeta de colección) a partir de datos. No sabe en qué página está.
- **`layout.js`** inyecta el header/footer (idénticos en las 12 páginas) y
  actualiza el contador del carrito, para no repetir ese HTML en cada archivo.
- **`js/pages/*.js`** son los únicos archivos "sucios": cada uno conecta los
  módulos anteriores con el DOM específico de su página. Si algo se rompe en
  una página, el bug está en su archivo de `pages/`, no en la lógica compartida.

## Cómo agregar un producto nuevo

**Opción A — desde el panel admin (recomendada):**
1. Ir a `admin.html` (también hay un link "Admin" en el header de todas las páginas).
2. Completar el formulario: nombre, precio, colección, si está en oferta y si hay stock.
3. Al enviar, el producto se guarda en `localStorage` y aparece automáticamente
   en Home, Productos, Colecciones y Detalle de colección, sin tocar HTML.

**Opción B — agregarlo al catálogo base:**
Editar el arreglo `productos` en `js/data.js` y agregar un objeto con esta forma:

```js
{
  id: 15,
  nombre: "Nombre del producto",
  precio: 100.0,
  precioOferta: 80.0,       // null si no está en oferta
  enOferta: true,
  enStock: true,
  coleccion: "summer",       // debe coincidir con un id de `colecciones`
  icono: "💍",                // emoji usado como placeholder visual
  descripcion: "Descripción del producto..."
}
```

## Colecciones disponibles

`summer`, `vintage`, `classic`, `minimal`, `bridal`, `statement` (definidas en
`js/data.js`, dentro del arreglo `colecciones`).

## Notas de implementación

- El carrito persiste en `localStorage` bajo la llave `darling_carrito`.
- Los productos agregados por admin persisten bajo `darling_productos_admin`.
- No se puede agregar al carrito un producto sin stock (el botón queda deshabilitado).
- El precio en el carrito usa siempre el precio de oferta si el producto está en oferta.
- Al confirmar el pago (en `metodo-pago.html`, formulario simulado, no procesa
  nada real) el carrito se vacía y se redirige a `pago-exitoso.html`.
- Diseño responsive probado entre 375px y 1440px de ancho.

## Vistas bonus implementadas

- ✅ Collection Details (+7 pts)
- ✅ Payment Method (+5 pts)
- ✅ About Us **y** Contact Us, ambas (+3 pts)
