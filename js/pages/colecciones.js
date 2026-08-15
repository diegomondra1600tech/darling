// pages/colecciones.js — lógica exclusiva de colecciones.html (Collection Listing)

import { iniciarLayout } from "../layout.js";
import { obtenerColecciones } from "../catalogo.js";
import { crearTarjetaColeccion } from "../ui.js";

iniciarLayout();

const grid = document.getElementById("grid-colecciones");

obtenerColecciones().forEach((coleccion) => {
  grid.appendChild(crearTarjetaColeccion(coleccion));
});
