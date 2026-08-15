// pages/carrito.js — lógica exclusiva de carrito.html

import { iniciarLayout, actualizarBadgeCarrito } from "../layout.js";
import {
  obtenerLineasCarrito,
  quitarDelCarrito,
  cambiarCantidad,
  calcularSubtotal
} from "../carrito.js";
import { formatearPrecio, mostrarMensajeVacio } from "../ui.js";

iniciarLayout();

const listaCarrito = document.getElementById("lista-carrito");
const subtotalEl = document.getElementById("subtotal-carrito");
const totalEl = document.getElementById("total-carrito");
const btnPagar = document.getElementById("btn-pagar");

function crearLineaCarrito(linea) {
  const fila = document.createElement("div");
  fila.className = "linea-carrito";
  fila.dataset.id = linea.producto.id;

  const mediaHtml = linea.producto.imagen
    ? `<img src="${linea.producto.imagen}" alt="${linea.producto.nombre}" />`
    : linea.producto.icono || "💎";

  fila.innerHTML = `
    <div class="linea-carrito__media">${mediaHtml}</div>
    <div>
      <p class="linea-carrito__nombre">${linea.producto.nombre}</p>
      <p class="linea-carrito__precio-unit">${formatearPrecio(linea.precioUnitario)} c/u</p>
    </div>
    <div class="linea-carrito__cantidad">
      <button type="button" data-accion="restar" aria-label="Quitar una unidad">−</button>
      <span>${linea.cantidad}</span>
      <button type="button" data-accion="sumar" aria-label="Agregar una unidad">+</button>
    </div>
    <button type="button" class="linea-carrito__eliminar" data-accion="eliminar">Eliminar</button>
  `;

  return fila;
}

function renderizarCarrito() {
  const lineas = obtenerLineasCarrito();

  if (lineas.length === 0) {
    mostrarMensajeVacio(listaCarrito, "Tu carrito está vacío. Explorá nuestros productos.");
    btnPagar.disabled = true;
  } else {
    listaCarrito.innerHTML = "";
    lineas.forEach((linea) => listaCarrito.appendChild(crearLineaCarrito(linea)));
    btnPagar.disabled = false;
  }

  const subtotal = calcularSubtotal();
  subtotalEl.textContent = formatearPrecio(subtotal);
  totalEl.textContent = formatearPrecio(subtotal);
  actualizarBadgeCarrito();
}

listaCarrito.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button");
  if (!boton) return;

  const fila = boton.closest(".linea-carrito");
  const id = Number(fila.dataset.id);
  const accion = boton.dataset.accion;
  const spanCantidad = fila.querySelector(".linea-carrito__cantidad span");
  const cantidadActual = Number(spanCantidad.textContent);

  if (accion === "eliminar") {
    quitarDelCarrito(id);
  } else if (accion === "sumar") {
    cambiarCantidad(id, cantidadActual + 1);
  } else if (accion === "restar") {
    cambiarCantidad(id, cantidadActual - 1);
  }

  renderizarCarrito();
});

btnPagar.addEventListener("click", () => {
  // El vaciado del carrito ocurre al confirmar el pago en metodo-pago.html,
  // no acá, para que el resumen siga visible mientras se completa el pago.
  window.location.href = "metodo-pago.html";
});

renderizarCarrito();
