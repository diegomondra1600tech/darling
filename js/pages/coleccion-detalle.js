// pages/coleccion-detalle.js — lógica exclusiva de coleccion-detalle.html
// (Bonus: Collection Details)

import { iniciarLayout, actualizarBadgeCarrito } from "../layout.js";
import { obtenerColeccionPorId, obtenerProductosPorColeccion } from "../catalogo.js";
import { agregarAlCarrito, precioEfectivo } from "../carrito.js";
import { crearTarjetaProducto, mostrarMensajeVacio } from "../ui.js";

iniciarLayout();

const heroTitulo = document.getElementById("coleccion-titulo");
const heroTexto = document.getElementById("coleccion-descripcion");
const heroVisual = document.getElementById("coleccion-visual");
const grid = document.getElementById("grid-coleccion");

const params = new URLSearchParams(window.location.search);
const idColeccion = params.get("id");
const coleccion = obtenerColeccionPorId(idColeccion);

if (!coleccion) {
  heroTitulo.textContent = "Colección no encontrada";
  heroTexto.textContent = "Volvé a Colecciones para ver las disponibles.";
  mostrarMensajeVacio(grid, "No encontramos esta colección.");
} else {
  document.title = `${coleccion.nombre} — Darling`;
  heroTitulo.textContent = coleccion.nombre;
  heroTexto.textContent = coleccion.descripcion;

  if (coleccion.imagen) {
    heroVisual.innerHTML = `<img src="${coleccion.imagen}" alt="${coleccion.nombre}" />`;
  } else {
    heroVisual.style.background = coleccion.paleta;
    heroVisual.textContent = coleccion.icono;
  }

  const productos = obtenerProductosPorColeccion(coleccion.id);
  if (productos.length === 0) {
    mostrarMensajeVacio(grid, "Todavía no hay productos en esta colección.");
  } else {
    productos.forEach((producto) => {
      const tarjeta = crearTarjetaProducto(producto, {
        precioEfectivo,
        onAgregar: (prod) => {
          agregarAlCarrito(prod.id);
          actualizarBadgeCarrito();
        }
      });
      grid.appendChild(tarjeta);
    });
  }
}
