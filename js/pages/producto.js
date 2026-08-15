// pages/producto.js — lógica exclusiva de producto.html (Product Details)

import { iniciarLayout, actualizarBadgeCarrito } from "../layout.js";
import { obtenerProductoPorId, obtenerColeccionPorId, obtenerProductos } from "../catalogo.js";
import { agregarAlCarrito, precioEfectivo } from "../carrito.js";
import { crearTarjetaProducto, formatearPrecio, mostrarMensajeVacio } from "../ui.js";

iniciarLayout();

const contenedor = document.getElementById("detalle-producto");
const relacionadosGrid = document.getElementById("productos-relacionados");
const seccionRelacionados = document.getElementById("seccion-relacionados");

const params = new URLSearchParams(window.location.search);
const idProducto = params.get("id");
const producto = obtenerProductoPorId(idProducto);

function renderizarProducto() {
  if (!producto) {
    contenedor.innerHTML = `<p class="mensaje-vacio">No encontramos este producto. <a href="productos.html">Volver a Productos</a></p>`;
    seccionRelacionados.hidden = true;
    return;
  }

  document.title = `${producto.nombre} — Darling`;
  const coleccion = obtenerColeccionPorId(producto.coleccion);
  const precioFinal = precioEfectivo(producto);

  const mediaHtml = producto.imagen
    ? `<img src="${producto.imagen}" alt="${producto.nombre}" />`
    : producto.icono || "💎";

  contenedor.innerHTML = `
    <div class="detalle-producto__media">${mediaHtml}</div>
    <div>
      <p class="detalle-producto__coleccion">${coleccion ? coleccion.nombre : producto.coleccion}</p>
      <h1 class="detalle-producto__nombre">${producto.nombre}</h1>
      <p class="detalle-producto__precio">
        ${
          producto.enOferta
            ? `<span class="precio-tachado">${formatearPrecio(producto.precio)}</span> <span class="precio-oferta">${formatearPrecio(precioFinal)}</span>`
            : formatearPrecio(precioFinal)
        }
      </p>
      <p class="detalle-producto__descripcion">${producto.descripcion}</p>
      <button id="btn-agregar-detalle" class="boton boton--dorado" ${producto.enStock ? "" : "disabled"}>
        ${producto.enStock ? "Agregar al carrito" : "Agotado"}
      </button>
      <p class="detalle-producto__estado">${producto.enStock ? "✔ En stock" : "✖ Sin stock por ahora"}</p>
    </div>
  `;

  document.getElementById("btn-agregar-detalle").addEventListener("click", () => {
    agregarAlCarrito(producto.id);
    actualizarBadgeCarrito();
  });

  renderizarRelacionados(coleccion);
}

function renderizarRelacionados(coleccion) {
  const relacionados = obtenerProductos()
    .filter((p) => p.id !== producto.id && p.coleccion === producto.coleccion)
    .slice(0, 4);

  if (relacionados.length === 0) {
    mostrarMensajeVacio(relacionadosGrid, "No hay más productos en esta colección por ahora.");
    return;
  }

  relacionadosGrid.innerHTML = "";
  relacionados.forEach((p) => {
    const tarjeta = crearTarjetaProducto(p, {
      precioEfectivo,
      onAgregar: (prod) => {
        agregarAlCarrito(prod.id);
        actualizarBadgeCarrito();
      }
    });
    relacionadosGrid.appendChild(tarjeta);
  });
}

renderizarProducto();
