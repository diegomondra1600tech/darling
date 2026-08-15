// ui.js
// Funciones "de vista" reutilizables entre páginas. No leen ni escriben
// localStorage, no saben qué página las está usando: reciben datos y
// devuelven elementos del DOM ya armados. Esto evita repetir el mismo
// innerHTML de tarjeta en cada página (el "copiar y pegar" que pide
// evitar la consigna).

export function formatearPrecio(valor) {
  return `$${valor.toFixed(2)}`;
}

// Tarjeta de producto usada en Homepage, Product Listing, Collection Details
// y "You may also like". onAgregar es un callback opcional (se usa cuando
// la tarjeta debe poder agregar al carrito directamente).
export function crearTarjetaProducto(producto, { precioEfectivo, onAgregar } = {}) {
  const precioFinal = precioEfectivo ? precioEfectivo(producto) : producto.precio;

  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-producto";
  tarjeta.dataset.id = producto.id;

  const media = document.createElement("div");
  media.className = "tarjeta-producto__media";

  if (producto.imagen) {
    const img = document.createElement("img");
    img.src = producto.imagen;
    img.alt = producto.nombre;
    img.loading = "lazy";
    media.appendChild(img);
  } else {
    media.style.background = "linear-gradient(135deg,#f4e9d8,#d9c9a3)";
    media.textContent = producto.icono || "💎";
  }

  if (producto.enOferta) {
    const etiquetaOferta = document.createElement("span");
    etiquetaOferta.className = "etiqueta etiqueta--oferta";
    etiquetaOferta.textContent = "Oferta";
    media.appendChild(etiquetaOferta);
  }
  if (!producto.enStock) {
    const etiquetaAgotado = document.createElement("span");
    etiquetaAgotado.className = "etiqueta etiqueta--agotado";
    etiquetaAgotado.textContent = "Agotado";
    media.appendChild(etiquetaAgotado);
  }

  const enlace = document.createElement("a");
  enlace.href = `producto.html?id=${producto.id}`;
  enlace.className = "tarjeta-producto__enlace";
  enlace.appendChild(media);

  const cuerpo = document.createElement("div");
  cuerpo.className = "tarjeta-producto__cuerpo";

  const nombre = document.createElement("h3");
  nombre.className = "tarjeta-producto__nombre";
  nombre.textContent = producto.nombre;

  const precios = document.createElement("p");
  precios.className = "tarjeta-producto__precio";
  if (producto.enOferta) {
    const original = document.createElement("span");
    original.className = "precio-tachado";
    original.textContent = formatearPrecio(producto.precio);
    const oferta = document.createElement("span");
    oferta.className = "precio-oferta";
    oferta.textContent = formatearPrecio(precioFinal);
    precios.append(original, " ", oferta);
  } else {
    precios.textContent = formatearPrecio(precioFinal);
  }

  cuerpo.append(nombre, precios);
  enlace.appendChild(cuerpo);
  tarjeta.appendChild(enlace);

  if (onAgregar) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton boton--pequeno";
    boton.textContent = producto.enStock ? "Agregar al carrito" : "Agotado";
    boton.disabled = !producto.enStock;
    boton.addEventListener("click", () => onAgregar(producto, boton));
    tarjeta.appendChild(boton);
  }

  return tarjeta;
}

// Tarjeta de colección usada en Homepage y Collection Listing.
export function crearTarjetaColeccion(coleccion) {
  const tarjeta = document.createElement("a");
  tarjeta.className = "tarjeta-coleccion";
  tarjeta.href = `coleccion-detalle.html?id=${coleccion.id}`;

  if (coleccion.imagen) {
    tarjeta.style.backgroundImage = `linear-gradient(180deg, rgba(13,61,52,0.05), rgba(13,61,52,0.65)), url("${coleccion.imagen}")`;
    tarjeta.style.backgroundSize = "cover";
    tarjeta.style.backgroundPosition = "center";
    tarjeta.style.color = "#f7f4ef";
  } else {
    tarjeta.style.background = coleccion.paleta;
  }

  const icono = document.createElement("span");
  icono.className = "tarjeta-coleccion__icono";
  icono.textContent = coleccion.icono;

  const nombre = document.createElement("span");
  nombre.className = "tarjeta-coleccion__nombre";
  nombre.textContent = coleccion.nombre;

  tarjeta.append(icono, nombre);
  return tarjeta;
}

export function mostrarMensajeVacio(contenedor, texto) {
  contenedor.innerHTML = "";
  const mensaje = document.createElement("p");
  mensaje.className = "mensaje-vacio";
  mensaje.textContent = texto;
  contenedor.appendChild(mensaje);
}
