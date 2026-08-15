// pages/metodo-pago.js — lógica exclusiva de metodo-pago.html
// (Bonus: Payment Method — formulario de tarjeta SIMULADO, no procesa nada real)

import { iniciarLayout } from "../layout.js";
import { calcularSubtotal, obtenerLineasCarrito, vaciarCarrito } from "../carrito.js";
import { formatearPrecio } from "../ui.js";

iniciarLayout();

const totalEl = document.getElementById("pago-total");
const formulario = document.getElementById("form-pago");
const inputNumero = document.getElementById("input-numero-tarjeta");

if (obtenerLineasCarrito().length === 0) {
  window.location.href = "carrito.html";
}

totalEl.textContent = formatearPrecio(calcularSubtotal());

// Formatea el número de tarjeta en grupos de 4 mientras se escribe (solo UI).
inputNumero.addEventListener("input", () => {
  const soloDigitos = inputNumero.value.replace(/\D/g, "").slice(0, 16);
  inputNumero.value = soloDigitos.replace(/(.{4})/g, "$1 ").trim();
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  // Simulado: no se envía a ningún procesador real.
  vaciarCarrito();
  window.location.href = "pago-exitoso.html";
});
