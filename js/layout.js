// layout.js
// Header y footer son idénticos en las 12 páginas del sitio. En vez de
// copiar y pegar el mismo HTML en cada archivo (y tener que editar 12
// archivos el día que cambie un link del menú), cada página solo trae:
//   <header id="site-header"></header> ... <footer id="site-footer"></footer>
// y este módulo los rellena e inicializa el contador del carrito.

import { contarItemsCarrito } from "./carrito.js";

const ENLACES_NAV = [
  { href: "index.html", texto: "Home" },
  { href: "productos.html", texto: "Productos" },
  { href: "colecciones.html", texto: "Colecciones" },
  { href: "about.html", texto: "About" },
  { href: "contacto.html", texto: "Contacto" }
];

function paginaActual() {
  const partes = window.location.pathname.split("/");
  return partes[partes.length - 1] || "index.html";
}

export function renderizarHeader() {
  const contenedor = document.getElementById("site-header");
  if (!contenedor) return;

  const actual = paginaActual();

  contenedor.innerHTML = `
    <div class="header__contenido">
      <a href="index.html" class="header__logo">Darling</a>
      <nav class="header__nav" aria-label="Navegación principal">
        ${ENLACES_NAV.map(
          (enlace) =>
            `<a href="${enlace.href}" class="${enlace.href === actual ? "activo" : ""}">${enlace.texto}</a>`
        ).join("")}
      </nav>
      <div class="header__acciones">
        <a href="admin.html" class="header__admin" title="Panel de administración">Admin</a>
        <a href="carrito.html" class="header__carrito">
          🛍️ <span id="contador-carrito">0</span>
        </a>
      </div>
    </div>
  `;

  actualizarBadgeCarrito();
}

export function actualizarBadgeCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (contador) contador.textContent = contarItemsCarrito();
}

export function renderizarFooter() {
  const contenedor = document.getElementById("site-footer");
  if (!contenedor) return;

  contenedor.innerHTML = `
    <div class="footer__contenido">
      <div class="footer__marca">
        <p class="footer__logo">Darling</p>
        <p>Joyería de lujo, hecha para durar.</p>
      </div>
      <nav class="footer__nav" aria-label="Navegación de pie de página">
        <a href="index.html">Home</a>
        <a href="productos.html">Productos</a>
        <a href="colecciones.html">Colecciones</a>
        <a href="about.html">About Us</a>
        <a href="contacto.html">Contact Us</a>
        <a href="admin.html">Admin</a>
      </nav>
      <p class="footer__copy">© ${new Date().getFullYear()} Darling Jewelry. Proyecto académico.</p>
    </div>
  `;
}

export function iniciarLayout() {
  renderizarHeader();
  renderizarFooter();
}
