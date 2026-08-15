// carrito.js
// Toda la lógica del carrito vive acá. El carrito se guarda en localStorage
// como un arreglo de { productoId, cantidad }. Nunca duplicamos los datos
// del producto (precio, nombre, etc.) dentro del carrito: siempre se
// consultan en vivo desde catalogo.js, así si el precio de oferta cambia,
// el carrito refleja el precio correcto automáticamente.

import { leer, guardar } from "./storage.js";
import { obtenerProductoPorId } from "./catalogo.js";

const LLAVE_CARRITO = "darling_carrito";

function leerCarrito() {
  return leer(LLAVE_CARRITO, []);
}

function guardarCarrito(carrito) {
  guardar(LLAVE_CARRITO, carrito);
}

// Precio efectivo de un producto: el de oferta si aplica, si no el normal.
export function precioEfectivo(producto) {
  return producto.enOferta && producto.precioOferta != null
    ? producto.precioOferta
    : producto.precio;
}

export function agregarAlCarrito(idProducto, cantidad = 1) {
  const producto = obtenerProductoPorId(idProducto);
  if (!producto || !producto.enStock) return false;

  const carrito = leerCarrito();
  const item = carrito.find((i) => i.productoId === producto.id);

  if (item) {
    item.cantidad += cantidad;
  } else {
    carrito.push({ productoId: producto.id, cantidad });
  }

  guardarCarrito(carrito);
  return true;
}

export function quitarDelCarrito(idProducto) {
  const carrito = leerCarrito().filter((i) => i.productoId !== Number(idProducto));
  guardarCarrito(carrito);
}

export function cambiarCantidad(idProducto, cantidad) {
  const carrito = leerCarrito();
  const item = carrito.find((i) => i.productoId === Number(idProducto));
  if (!item) return;

  if (cantidad <= 0) {
    quitarDelCarrito(idProducto);
    return;
  }
  item.cantidad = cantidad;
  guardarCarrito(carrito);
}

export function vaciarCarrito() {
  guardarCarrito([]);
}

// Devuelve el carrito "expandido": cada línea con su producto completo,
// para que las páginas no tengan que ir a buscarlo aparte.
export function obtenerLineasCarrito() {
  return leerCarrito()
    .map((item) => {
      const producto = obtenerProductoPorId(item.productoId);
      if (!producto) return null;
      return {
        producto,
        cantidad: item.cantidad,
        precioUnitario: precioEfectivo(producto),
        subtotalLinea: precioEfectivo(producto) * item.cantidad
      };
    })
    .filter(Boolean);
}

export function contarItemsCarrito() {
  return leerCarrito().reduce((total, item) => total + item.cantidad, 0);
}

export function calcularSubtotal() {
  return obtenerLineasCarrito().reduce((total, linea) => total + linea.subtotalLinea, 0);
}
