// pages/admin.js — lógica exclusiva de admin.html

import { iniciarLayout } from "../layout.js";
import {
  obtenerColecciones,
  agregarProducto,
  obtenerProductosAgregadosPorAdmin
} from "../catalogo.js";
import { formatearPrecio } from "../ui.js";

iniciarLayout();

const formulario = document.getElementById("form-admin");
const selectColeccion = document.getElementById("input-coleccion");
const inputPrecioOferta = document.getElementById("input-precio-oferta");
const checkOferta = document.getElementById("input-en-oferta");
const mensaje = document.getElementById("mensaje-admin");
const tablaBody = document.getElementById("tabla-admin-body");

function llenarSelectColecciones() {
  selectColeccion.innerHTML = obtenerColecciones()
    .map((coleccion) => `<option value="${coleccion.id}">${coleccion.nombre}</option>`)
    .join("");
}

function renderizarTablaAdmin() {
  const productos = obtenerProductosAgregadosPorAdmin();

  if (productos.length === 0) {
    tablaBody.innerHTML = `<tr><td colspan="5">Todavía no agregaste productos nuevos.</td></tr>`;
    return;
  }

  tablaBody.innerHTML = productos
    .map(
      (producto) => `
      <tr>
        <td>${producto.nombre}</td>
        <td>${producto.coleccion}</td>
        <td>${formatearPrecio(producto.precioOferta ?? producto.precio)}</td>
        <td>${producto.enStock ? "En stock" : "Agotado"}</td>
        <td>#${producto.id}</td>
      </tr>`
    )
    .join("");
}

checkOferta.addEventListener("change", () => {
  inputPrecioOferta.disabled = !checkOferta.checked;
  if (!checkOferta.checked) inputPrecioOferta.value = "";
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = new FormData(formulario);
  const nombre = datos.get("nombre").trim();
  const precio = datos.get("precio");
  const precioOferta = checkOferta.checked ? datos.get("precioOferta") : null;

  if (!nombre || !precio) {
    mostrarMensaje("Completá al menos el nombre y el precio.", "error");
    return;
  }

  agregarProducto({
    nombre,
    precio,
    precioOferta,
    coleccion: datos.get("coleccion"),
    enStock: datos.get("enStock") === "on",
    imagen: datos.get("imagen") ? datos.get("imagen").trim() : null,
    icono: datos.get("icono") || "💎",
    descripcion: datos.get("descripcion")
  });

  formulario.reset();
  inputPrecioOferta.disabled = true;
  mostrarMensaje("Producto agregado. Ya aparece en Productos y en el Home.", "exito");
  renderizarTablaAdmin();
});

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = tipo === "exito" ? "mensaje-exito" : "mensaje-error";
  mensaje.hidden = false;
}

llenarSelectColecciones();
renderizarTablaAdmin();
