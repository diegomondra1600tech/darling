// storage.js
// Capa fina sobre localStorage. No sabe nada de "productos" ni "carrito":
// solo guarda y lee JSON bajo una llave. Así el resto del código nunca
// llama a localStorage directamente, y si un día cambiamos de mecanismo
// de persistencia, este es el único archivo que se toca.

export function leer(clave, valorPorDefecto) {
  try {
    const crudo = localStorage.getItem(clave);
    if (crudo === null) return valorPorDefecto;
    return JSON.parse(crudo);
  } catch (error) {
    console.error(`No se pudo leer la llave "${clave}" de localStorage:`, error);
    return valorPorDefecto;
  }
}

export function guardar(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch (error) {
    console.error(`No se pudo guardar la llave "${clave}" en localStorage:`, error);
    return false;
  }
}

export function eliminar(clave) {
  localStorage.removeItem(clave);
}
