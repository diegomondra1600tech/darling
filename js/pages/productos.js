// pages/productos.js — lógica exclusiva de productos.html (Product Listing)

import { iniciarLayout, actualizarBadgeCarrito } from "../layout.js";
import { obtenerProductos, obtenerColecciones } from "../catalogo.js";
import { agregarAlCarrito, precioEfectivo } from "../carrito.js";
import { crearTarjetaProducto, mostrarMensajeVacio } from "../ui.js";

iniciarLayout();

const grid = document.getElementById("grid-productos");
const barraFiltros = document.getElementById("barra-filtros");

let filtroActual = "todas";

function renderizarFiltros() {
  const colecciones = obtenerColecciones();
  const chips = [{ id: "todas", nombre: "Todas" }, ...colecciones];

  barraFiltros.innerHTML = "";
  chips.forEach((c) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip-filtro" + (c.id === filtroActual ? " activo" : "");
    chip.textContent = c.nombre;
    chip.addEventListener("click", () => {
      filtroActual = c.id;
      renderizarFiltros();
      renderizarProductos();
    });
    barraFiltros.appendChild(chip);
  });
}

function renderizarProductos() {
  const todos = obtenerProductos();
  const productos =
    filtroActual === "todas" ? todos : todos.filter((p) => p.coleccion === filtroActual);

  if (productos.length === 0) {
    mostrarMensajeVacio(grid, "No hay productos en esta colección todavía.");
    return;
  }

  grid.innerHTML = "";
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

// Permite llegar con ?coleccion=summer desde Collection Listing y quedar
// filtrado directamente.
const params = new URLSearchParams(window.location.search);
if (params.get("coleccion")) filtroActual = params.get("coleccion");

renderizarFiltros();
renderizarProductos();
