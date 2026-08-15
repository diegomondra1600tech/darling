// catalogo.js
// Combina el catálogo base (data.js, fijo en el código) con los productos
// que el usuario agregó desde /admin.html (guardados en localStorage).
// Esta es la ÚNICA función que las páginas deben usar para leer productos;
// así ninguna página necesita saber que existen "dos fuentes" de datos.

import { productos as productosBase, colecciones } from "./data.js";
import { leer, guardar } from "./storage.js";

const LLAVE_PRODUCTOS_ADMIN = "darling_productos_admin";

export function obtenerProductos() {
  const productosAdmin = leer(LLAVE_PRODUCTOS_ADMIN, []);
  return [...productosBase, ...productosAdmin];
}

export function obtenerProductoPorId(id) {
  const idNum = Number(id);
  return obtenerProductos().find((producto) => producto.id === idNum) || null;
}

export function obtenerProductosPorColeccion(idColeccion) {
  return obtenerProductos().filter((producto) => producto.coleccion === idColeccion);
}

export function obtenerColecciones() {
  return colecciones;
}

export function obtenerColeccionPorId(idColeccion) {
  return colecciones.find((coleccion) => coleccion.id === idColeccion) || null;
}

// Agrega un producto nuevo (desde el panel admin) y lo persiste.
// Genera un id correlativo por encima del máximo id existente para
// evitar choques con el catálogo base.
export function agregarProducto(datosProducto) {
  const productosAdmin = leer(LLAVE_PRODUCTOS_ADMIN, []);
  const idsExistentes = obtenerProductos().map((p) => p.id);
  const siguienteId = idsExistentes.length ? Math.max(...idsExistentes) + 1 : 1;

  const nuevoProducto = {
    id: siguienteId,
    nombre: datosProducto.nombre,
    precio: Number(datosProducto.precio),
    precioOferta: datosProducto.precioOferta ? Number(datosProducto.precioOferta) : null,
    enOferta: Boolean(datosProducto.precioOferta),
    enStock: datosProducto.enStock,
    coleccion: datosProducto.coleccion,
    imagen: datosProducto.imagen || null,
    icono: datosProducto.icono || "💎",
    descripcion: datosProducto.descripcion || ""
  };

  productosAdmin.push(nuevoProducto);
  guardar(LLAVE_PRODUCTOS_ADMIN, productosAdmin);
  return nuevoProducto;
}

export function obtenerProductosAgregadosPorAdmin() {
  return leer(LLAVE_PRODUCTOS_ADMIN, []);
}
