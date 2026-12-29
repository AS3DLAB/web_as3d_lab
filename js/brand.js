/* =========================================================
   AS3D Lab — IMPRESIÓN 3D
   brand.js — Configuración central de marca
   Edita aquí colores, datos de contacto y parámetros del
   cotizador sin tocar el resto del código.
   ========================================================= */

window.AS3D = window.AS3D || {};

/* ---------- Identidad de marca ---------- */
window.AS3D.brand = {
  nombre: "AS3D Lab",
  descriptor: "IMPRESIÓN 3D",
  slogan: "De la idea digital a la pieza real",
  /* Ruta del logo oficial (imagen). Si el archivo no existe,
     se usa automáticamente el isotipo SVG de respaldo. */
  rutaLogo: "assets/logo/logo.png",
  rutaLogoFallback: "assets/logo/logo.svg",
};

/* ---------- Colores oficiales (referencia central) ---------- */
window.AS3D.colores = {
  negroCarbon: "#0D0D0D",
  azulCian: "#0088CC",
  blancoHumo: "#F2F2F2",
  grisGrafito: "#4A4A4A",
  naranjaFilamento: "#F27405",
};

/* ---------- Contacto (placeholders editables) ---------- */
window.AS3D.contacto = {
  correo: "3dlab.as@gmail.com",
  whatsapp: "+57 3192219886",
  /* Número solo con dígitos para enlace wa.me */
  whatsappNumero: "573192219886",
  instagram: "@as3d_lab",
  ubicacion: "Colombia",
};

/* ---------- Parámetros del cotizador (COP) ---------- */
window.AS3D.cotizador = {
  moneda: "COP",
  /* Costo por kilogramo de filamento */
  materiales: {
    PLA: { nombre: "PLA", costoKg: 84000, colorDefecto: true },
    PETG: { nombre: "PETG", costoKg: 96000, colorDefecto: false },
  },
  /* Eficiencia/pérdida por pieza (gramos adicionales) */
  factorEficiencia: 3,
  /* Consumo eléctrico */
  potenciaKw: 0.35,
  valorKw: 515.03,
  /* Depreciación del equipo */
  valorImpresora: 1000000,
  vidaUtilHoras: 12500,
  /* Mano de obra */
  sueldoBaseMensual: 800000,
  semanasMes: 4,
  horasSemanales: 42,
  /* Margen de imprevistos y ganancia */
  factorImprevistos: 0.2,
  factorGanancia: 0.2,
  /* Presets de piezas: peso estimado (g) y tiempo (h) */
  presets: [
    { id: "llavero", nombre: "Llavero / pieza pequeña", gramos: 7, horas: 1 },
    { id: "decoracion", nombre: "Decoración / portavelas", gramos: 8.5, horas: 1 },
    { id: "portallaves", nombre: "Portallaves / organizador", gramos: 32, horas: 5 },
    { id: "repuesto", nombre: "Repuesto / pieza funcional", gramos: 34, horas: 5 },
    { id: "prototipo", nombre: "Prototipo / pieza media", gramos: 85, horas: 8.5 },
    { id: "personalizado", nombre: "Proyecto personalizado", gramos: 0, horas: 0 },
  ],
};
