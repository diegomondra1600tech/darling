// pages/home.js — lógica exclusiva de index.html

import { iniciarLayout } from "../layout.js";
import { obtenerProductos, obtenerColecciones } from "../catalogo.js";
import { agregarAlCarrito, precioEfectivo } from "../carrito.js";
import { actualizarBadgeCarrito } from "../layout.js";
import { crearTarjetaProducto, crearTarjetaColeccion } from "../ui.js";

iniciarLayout();

const contenedorDestacados = document.getElementById("productos-destacados");
const contenedorColecciones = document.getElementById("colecciones-home");

function renderizarDestacados() {
  const destacados = obtenerProductos().slice(0, 4);
  contenedorDestacados.innerHTML = "";
  destacados.forEach((producto) => {
    const tarjeta = crearTarjetaProducto(producto, {
      precioEfectivo,
      onAgregar: (prod) => {
        agregarAlCarrito(prod.id);
        actualizarBadgeCarrito();
      }
    });
    contenedorDestacados.appendChild(tarjeta);
  });
}

function renderizarColecciones() {
  const colecciones = obtenerColecciones().slice(0, 4);
  contenedorColecciones.innerHTML = "";
  colecciones.forEach((coleccion) => {
    contenedorColecciones.appendChild(crearTarjetaColeccion(coleccion));
  });
}

renderizarDestacados();
renderizarColecciones();
