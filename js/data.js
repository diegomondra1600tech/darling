// data.js
// Fuente de verdad del catálogo base. NO se edita en tiempo de ejecución:
// los productos nuevos del panel admin se guardan aparte (ver catalogo.js)
// y se combinan con este arreglo al cargar cada página.

export const colecciones = [
  {
    id: "summer",
    nombre: "Summer",
    descripcion: "Piezas ligeras y luminosas inspiradas en los días largos de verano.",
    paleta: "linear-gradient(135deg,#f6d9a0,#e7a75e)",
    icono: "☀️",
    imagen: "imagenes/manoconanillos.png"
  },
  {
    id: "vintage",
    nombre: "Vintage",
    descripcion: "Diseños con alma de otra época: detalles ornamentados y oro envejecido.",
    paleta: "linear-gradient(135deg,#cbb08a,#8a6a44)",
    icono: "🕰️",
    imagen: "imagenes/collarcolores.png"
  },
  {
    id: "classic",
    nombre: "Classic Gold",
    descripcion: "Lo esencial en oro de 18k. Piezas atemporales para el día a día.",
    paleta: "linear-gradient(135deg,#f4e1b0,#c9a15a)",
    icono: "💫",
    imagen: "imagenes/modeloarete.png"
  },
  {
    id: "minimal",
    nombre: "Minimalist",
    descripcion: "Líneas limpias y formas simples para quienes prefieren lo sutil.",
    paleta: "linear-gradient(135deg,#e9e5da,#b9b2a0)",
    icono: "◻️",
    imagen: "imagenes/manoconanillocafe.png"
  },
  {
    id: "bridal",
    nombre: "Bridal",
    descripcion: "Anillos y piezas pensadas para el día más especial.",
    paleta: "linear-gradient(135deg,#ffffff,#d9c9a3)",
    icono: "💍",
    imagen: "imagenes/aretesv.png"
  },
  {
    id: "statement",
    nombre: "Statement",
    descripcion: "Piezas grandes y llamativas para quienes no le temen al brillo.",
    paleta: "linear-gradient(135deg,#0d3d34,#c9a15a)",
    icono: "✨",
    imagen: "imagenes/anillonaranja.png"
  }
];

export const productos = [
  {
    id: 1,
    imagen: "imagenes/anillodorado.png",
    nombre: "Lorraine Charm Ring",
    precio: 80.75,
    precioOferta: 65.0,
    enOferta: true,
    enStock: true,
    coleccion: "summer",
    icono: "💍",
    descripcion:
      "Anillo artesanal en oro de 18k con dijes colgantes. Una pieza delicada y luminosa, perfecta para combinar con otros anillos."
  },
  {
    id: 2,
    imagen: "imagenes/aretesramita.png",
    nombre: "Sunlit Drop Earrings",
    precio: 54.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "summer",
    icono: "👂",
    descripcion:
      "Aretes colgantes con acabado satinado que capturan la luz en cada movimiento."
  },
  {
    id: 3,
    imagen: "imagenes/collarcondije.png",
    nombre: "Heritage Cameo Brooch",
    precio: 120.0,
    precioOferta: 96.0,
    enOferta: true,
    enStock: true,
    coleccion: "vintage",
    icono: "📿",
    descripcion:
      "Broche inspirado en joyería de archivo, con relieve tallado a mano y borde en oro envejecido."
  },
  {
    id: 4,
    imagen: "imagenes/collardoradofino.png",
    nombre: "Antique Filigree Necklace",
    precio: 145.5,
    precioOferta: null,
    enOferta: false,
    enStock: false,
    coleccion: "vintage",
    icono: "📿",
    descripcion:
      "Collar de filigrana fina con textura martillada. Una pieza de colección con carácter histórico."
  },
  {
    id: 5,
    imagen: "imagenes/anillos.png",
    nombre: "Essential Gold Band",
    precio: 68.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "classic",
    icono: "💍",
    descripcion:
      "El anillo básico que nunca falla: banda lisa en oro de 18k, ideal para uso diario o para apilar."
  },
  {
    id: 6,
    imagen: "imagenes/cadenadorada.png",
    nombre: "Classic Chain Bracelet",
    precio: 92.0,
    precioOferta: 78.0,
    enOferta: true,
    enStock: true,
    coleccion: "classic",
    icono: "⛓️",
    descripcion:
      "Pulsera de cadena clásica con cierre de mosquetón reforzado, un básico atemporal."
  },
  {
    id: 7,
    imagen: "imagenes/anillorosa.png",
    nombre: "Thread Line Ring",
    precio: 45.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "minimal",
    icono: "💍",
    descripcion:
      "Anillo de línea fina, minimalista, pensado para usarse solo o combinado."
  },
  {
    id: 8,
    imagen: "imagenes/aretesplata.png",
    nombre: "Simple Stud Earrings",
    precio: 38.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "minimal",
    icono: "👂",
    descripcion:
      "Aretes tipo stud con forma geométrica sutil, para un brillo discreto todos los días."
  },
  {
    id: 9,
    imagen: "imagenes/anillodiamantes.png",
    nombre: "Eternal Solitaire Ring",
    precio: 320.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "bridal",
    icono: "💍",
    descripcion:
      "Anillo solitario clásico, montado en oro de 18k con piedra central de talla brillante."
  },
  {
    id: 10,
    imagen: "imagenes/anillogoldenrose.png",
    nombre: "Promise Twin Band",
    precio: 210.0,
    precioOferta: 189.0,
    enOferta: true,
    enStock: false,
    coleccion: "bridal",
    icono: "💍",
    descripcion:
      "Set de dos bandas entrelazadas, símbolo de una promesa. Diseño exclusivo de temporada."
  },
  {
    id: 11,
    imagen: "imagenes/anillos.dorados.con.azul.png",
    nombre: "Bold Statement Cuff",
    precio: 175.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "statement",
    icono: "🦾",
    descripcion:
      "Brazalete rígido de perfil ancho, pensado para ser el protagonista del look."
  },
  {
    id: 12,
    imagen: "imagenes/aretescorazonazul.png",
    nombre: "Grand Chandelier Earrings",
    precio: 98.0,
    precioOferta: 82.0,
    enOferta: true,
    enStock: true,
    coleccion: "statement",
    icono: "👂",
    descripcion:
      "Aretes largos tipo candelabro, con movimiento y brillo para ocasiones especiales."
  },
  {
    id: 13,
    imagen: "imagenes/collarplano.png",
    nombre: "Woven Gold Necklace",
    precio: 132.0,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "classic",
    icono: "📿",
    descripcion:
      "Collar de cadena tejida en oro macizo, con caída suave sobre el escote."
  },
  {
    id: 14,
    imagen: "imagenes/aretesenrama.png",
    nombre: "Featherlight Hoop Earrings",
    precio: 49.5,
    precioOferta: null,
    enOferta: false,
    enStock: true,
    coleccion: "summer",
    icono: "👂",
    descripcion:
      "Aros livianos de perfil delgado, cómodos para todo el día."
  }
];
